"""API do Paris Group Copilot.

Duas entidades do produto:
- Projeto: um MVP que o studio está construindo para um cliente.
- Hipotese: a hipótese de valor (Se / então / porque + métrica) de um projeto.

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


# ---------- Contrato (schemas de request/response) ----------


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
        valor = valor.strip()
        if not re.search(r"[^\W_]", valor):
            raise ValueError("O nome do projeto precisa ter pelo menos uma letra ou número.")
        return valor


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


# ---------- App ----------

app = FastAPI(
    title="Paris Group Copilot API",
    version="0.1.0",
    description="Backend do Paris Group Copilot: projetos (MVPs) e suas hipóteses de valor.",
)

# As telas (Next.js) rodam em outra porta e chamam a API pelo navegador.
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.environ.get("CORS_ORIGINS", "http://localhost:3000").split(","),
    allow_methods=["GET", "POST"],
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
