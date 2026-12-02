"""API do Paris Group Copilot.

Entidades do produto:
- Projeto: um MVP que o studio está construindo para um cliente.
- Hipotese: a hipótese de valor (Se / então / porque + métrica) de um projeto.
- Mvp: um MVP já existente na empresa, cadastrado no catálogo para ser reaproveitado.
- Decisao: uma decisão técnica do projeto, com status alterável (Não iniciada → Revisada).

O contrato OpenAPI é gerado automaticamente pelo FastAPI em /docs e /openapi.json.
"""

import os
import re
from datetime import datetime, timezone
from typing import Literal

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, Field, field_validator
from sqlalchemy import DateTime, ForeignKey, String, Text, create_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, sessionmaker

DATABASE_URL = os.environ.get(
    "DATABASE_URL", "postgresql+psycopg://copilot:copilot@localhost:5432/copilot"
)

engine = create_engine(DATABASE_URL, pool_pre_ping=True)
SessionLocal = sessionmaker(bind=engine, expire_on_commit=False)


def agora() -> datetime:
    return datetime.now(timezone.utc)


# ---------- Tabelas do banco (PostgreSQL) ----------


class Base(DeclarativeBase):
    pass


class ProjetoDB(Base):
    __tablename__ = "projetos"

    id: Mapped[int] = mapped_column(primary_key=True)
    nome: Mapped[str] = mapped_column(String(120))
    responsavel: Mapped[str] = mapped_column(String(120))
    status: Mapped[str] = mapped_column(String(20))
    criado_em: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=agora)


class HipoteseDB(Base):
    __tablename__ = "hipoteses"

    id: Mapped[int] = mapped_column(primary_key=True)
    projeto_id: Mapped[int] = mapped_column(ForeignKey("projetos.id", ondelete="CASCADE"))
    se: Mapped[str] = mapped_column(Text)
    entao: Mapped[str] = mapped_column(Text)
    porque: Mapped[str] = mapped_column(Text)
    metrica: Mapped[str] = mapped_column(Text)
    status: Mapped[str] = mapped_column(String(20), default="em_teste")
    criado_em: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=agora)


class MvpDB(Base):
    __tablename__ = "mvps"

    id: Mapped[int] = mapped_column(primary_key=True)
    nome: Mapped[str] = mapped_column(String(120))
    o_que_resolve: Mapped[str] = mapped_column(Text)
    link_codigo: Mapped[str] = mapped_column(String(500))
    responsavel: Mapped[str] = mapped_column(String(120))
    status: Mapped[str] = mapped_column(String(40))
    stack: Mapped[str] = mapped_column(String(60))
    criado_em: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=agora)


class DecisaoDB(Base):
    __tablename__ = "decisoes"

    id: Mapped[int] = mapped_column(primary_key=True)
    titulo: Mapped[str] = mapped_column(String(200))
    responsavel: Mapped[str] = mapped_column(String(120))
    status: Mapped[str] = mapped_column(String(20), default="Não iniciada")
    criado_em: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=agora)
    atualizado_em: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=agora)


# ---------- Contrato (schemas de request/response) ----------


def exigir_letra_ou_numero(valor: str, mensagem: str) -> str:
    valor = valor.strip()
    if not re.search(r"[^\W_]", valor):
        raise ValueError(mensagem)
    return valor


StatusProjeto = Literal["Descoberta", "MVP", "Em teste", "Concluído"]


class ProjetoBase(BaseModel):
    """Os 4 campos do pedido (DOC-001): a data de criação é preenchida automaticamente."""

    nome: str = Field(..., min_length=1, max_length=120, examples=["Copilot — Cliente Acme"])
    responsavel: str = Field(..., min_length=1, max_length=120, examples=["Casiane"])
    status: StatusProjeto = Field(..., examples=["Descoberta"])


class ProjetoEntrada(ProjetoBase):
    """Regras de cadastro: valem só para projetos novos, não para a listagem."""

    @field_validator("nome")
    @classmethod
    def nome_com_letra_ou_numero(cls, valor: str) -> str:
        # Revisão da Casiane (CHORE-001): nome só com caracteres especiais (ex.: ".") não é válido.
        return exigir_letra_ou_numero(valor, "O nome do projeto precisa ter pelo menos uma letra ou número.")


class ProjetoSaida(ProjetoBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    criado_em: datetime


StatusHipotese = Literal["em_teste", "confirmada", "refutada"]


class HipoteseEntrada(BaseModel):
    se: str = Field(..., min_length=1, examples=["o app oferecer o que já existe de MVPs anteriores"])
    entao: str = Field(..., min_length=1, examples=["os desenvolvedores reduzirão as horas técnicas em 30%"])
    porque: str = Field(..., min_length=1, examples=["deixarão de reconstruir do zero o que já foi feito"])
    metrica: str = Field(..., min_length=1, examples=["4 de 5 MVPs de porte parecido em até 140 horas"])
    status: StatusHipotese = "em_teste"


class HipoteseSaida(HipoteseEntrada):
    model_config = ConfigDict(from_attributes=True)

    id: int
    projeto_id: int
    criado_em: datetime


StatusMvp = Literal["Em uso", "Pausado", "Descontinuado", "Precisa de ajustes", "Pronto para reaproveitar"]
StackMvp = Literal[
    "Next.js + tRPC (chassi Full-TS)",
    "Next.js + FastAPI (Python)",
    "Remix",
    "React Native / Expo",
    "Outra",
]


class MvpBase(BaseModel):
    """Campos do catálogo (DOC-002): todos obrigatórios; a data de cadastro é automática."""

    nome: str = Field(..., min_length=1, max_length=120, examples=["Agenda Fênix"])
    o_que_resolve: str = Field(..., min_length=1, max_length=2000, examples=["Confirma consultas pelo WhatsApp"])
    link_codigo: str = Field(..., max_length=500, examples=["https://github.com/parisgroup-ai/agenda-fenix"])
    responsavel: str = Field(..., min_length=1, max_length=120, examples=["Casiane"])
    status: StatusMvp = Field(..., examples=["Pronto para reaproveitar"])
    stack: StackMvp = Field(..., examples=["Next.js + tRPC (chassi Full-TS)"])


class MvpEntrada(MvpBase):
    @field_validator("nome")
    @classmethod
    def nome_com_letra_ou_numero(cls, valor: str) -> str:
        return exigir_letra_ou_numero(valor, "O nome do MVP precisa ter pelo menos uma letra ou número.")

    @field_validator("o_que_resolve", "responsavel")
    @classmethod
    def sem_texto_vazio(cls, valor: str) -> str:
        valor = valor.strip()
        if not valor:
            raise ValueError("Campo obrigatório.")
        return valor

    @field_validator("link_codigo")
    @classmethod
    def link_valido(cls, valor: str) -> str:
        valor = valor.strip()
        if not re.fullmatch(r"https?://[^\s/$.?#][^\s]*\.[^\s]+", valor):
            raise ValueError("Onde o código está salvo precisa ser um link começando com http:// ou https://.")
        return valor


class MvpSaida(MvpBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    criado_em: datetime


StatusDecisao = Literal["Não iniciada", "Pendente", "Decidida", "Revisada"]


class DecisaoEntrada(BaseModel):
    """Cadastro (DOC-003): só título e responsável; o status começa sempre em "Não iniciada"."""

    titulo: str = Field(..., min_length=1, max_length=200, examples=["API em Python × padrão TypeScript da Paris"])
    responsavel: str = Field(..., min_length=1, max_length=120, examples=["Casiane"])

    @field_validator("titulo")
    @classmethod
    def titulo_com_letra_ou_numero(cls, valor: str) -> str:
        return exigir_letra_ou_numero(valor, "O título da decisão precisa ter pelo menos uma letra ou número.")

    @field_validator("responsavel")
    @classmethod
    def responsavel_preenchido(cls, valor: str) -> str:
        valor = valor.strip()
        if not valor:
            raise ValueError("Campo obrigatório.")
        return valor


class DecisaoMudancaStatus(BaseModel):
    """Qualquer status pode ir para qualquer outro, inclusive voltar atrás (DOC-003)."""

    status: StatusDecisao


class DecisaoSaida(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    titulo: str
    responsavel: str
    status: StatusDecisao
    criado_em: datetime
    atualizado_em: datetime


# ---------- App ----------

app = FastAPI(
    title="Paris Group Copilot API",
    version="0.1.0",
    description="Backend do Paris Group Copilot: projetos, hipóteses de valor, catálogo de MVPs e decisões técnicas.",
)

# As telas (Next.js) rodam em outra porta e chamam a API pelo navegador.
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.environ.get("CORS_ORIGINS", "http://localhost:3000").split(","),
    allow_methods=["GET", "POST", "PATCH"],
    allow_headers=["Content-Type"],
)


@app.on_event("startup")
def criar_tabelas() -> None:
    Base.metadata.create_all(engine)


def get_db():
    with SessionLocal() as db:
        yield db


def buscar_projeto(db: Session, projeto_id: int) -> ProjetoDB:
    projeto = db.get(ProjetoDB, projeto_id)
    if projeto is None:
        raise HTTPException(status_code=404, detail="Projeto não encontrado")
    return projeto


@app.get("/health", tags=["infra"])
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/projetos", response_model=ProjetoSaida, status_code=201, tags=["projetos"])
def criar_projeto(dados: ProjetoEntrada, db: Session = Depends(get_db)):
    projeto = ProjetoDB(**dados.model_dump())
    db.add(projeto)
    db.commit()
    return projeto


@app.get("/projetos", response_model=list[ProjetoSaida], tags=["projetos"])
def listar_projetos(db: Session = Depends(get_db)):
    return db.query(ProjetoDB).order_by(ProjetoDB.criado_em.desc(), ProjetoDB.id.desc()).all()


@app.get("/projetos/{projeto_id}", response_model=ProjetoSaida, tags=["projetos"])
def obter_projeto(projeto_id: int, db: Session = Depends(get_db)):
    return buscar_projeto(db, projeto_id)


@app.post(
    "/projetos/{projeto_id}/hipoteses",
    response_model=HipoteseSaida,
    status_code=201,
    tags=["hipoteses"],
)
def criar_hipotese(projeto_id: int, dados: HipoteseEntrada, db: Session = Depends(get_db)):
    buscar_projeto(db, projeto_id)
    hipotese = HipoteseDB(projeto_id=projeto_id, **dados.model_dump())
    db.add(hipotese)
    db.commit()
    return hipotese


@app.get("/projetos/{projeto_id}/hipoteses", response_model=list[HipoteseSaida], tags=["hipoteses"])
def listar_hipoteses(projeto_id: int, db: Session = Depends(get_db)):
    buscar_projeto(db, projeto_id)
    return (
        db.query(HipoteseDB).filter(HipoteseDB.projeto_id == projeto_id).order_by(HipoteseDB.id).all()
    )


@app.post("/mvps", response_model=MvpSaida, status_code=201, tags=["catalogo"])
def criar_mvp(dados: MvpEntrada, db: Session = Depends(get_db)):
    mvp = MvpDB(**dados.model_dump())
    db.add(mvp)
    db.commit()
    return mvp


@app.get("/mvps", response_model=list[MvpSaida], tags=["catalogo"])
def listar_mvps(db: Session = Depends(get_db)):
    # Filtro e busca acontecem na tela: o catálogo é pequeno e a resposta fica instantânea.
    return db.query(MvpDB).order_by(MvpDB.criado_em.desc(), MvpDB.id.desc()).all()


@app.post("/decisoes", response_model=DecisaoSaida, status_code=201, tags=["decisoes"])
def criar_decisao(dados: DecisaoEntrada, db: Session = Depends(get_db)):
    decisao = DecisaoDB(**dados.model_dump())
    db.add(decisao)
    db.commit()
    return decisao


@app.get("/decisoes", response_model=list[DecisaoSaida], tags=["decisoes"])
def listar_decisoes(db: Session = Depends(get_db)):
    # Revisão da Casiane (CHORE-004): as decisões ajustadas por último aparecem primeiro.
    return db.query(DecisaoDB).order_by(DecisaoDB.atualizado_em.desc(), DecisaoDB.id.desc()).all()


@app.patch("/decisoes/{decisao_id}", response_model=DecisaoSaida, tags=["decisoes"])
def mudar_status_decisao(decisao_id: int, dados: DecisaoMudancaStatus, db: Session = Depends(get_db)):
    decisao = db.get(DecisaoDB, decisao_id)
    if decisao is None:
        raise HTTPException(status_code=404, detail="Decisão não encontrada")
    if decisao.status != dados.status:
        decisao.status = dados.status
        decisao.atualizado_em = agora()  # data da última mudança (DOC-003)
        db.commit()
    return decisao
