// Configuração do Copilot lida das variáveis de ambiente, validada ANTES do primeiro render
// (este módulo é importado pelo layout raiz, então roda quando o servidor carrega a aplicação).
//
// "server-only": se algum componente do navegador tentar importar este arquivo, o build falha.
// Assim DATABASE_URL e REDIS_URL nunca vão parar no código que o usuário baixa.
//
// Por que parar em produção? Nas palavras da Casiane: se o app seguisse em produção com um
// endereço padrão (ex.: localhost), "tudo que fosse feito seria perdido, já que estava em um
// endereço incorreto. Neste caso, é melhor parar para evitar esse tipo de situação."
//
// Em desenvolvimento: usa valores padrão e só avisa no terminal.
// NODE_ENV indefinido conta como "fora de produção" (só avisa, não para).

import "server-only";

const VALORES_PADRAO_DESENVOLVIMENTO = {
  NEXT_PUBLIC_API_URL: "http://localhost:8000",
  DATABASE_URL: "postgresql://copilot:copilot@localhost:5432/copilot",
  REDIS_URL: "redis://localhost:6379", // ainda não usado: reservado para o login (FEAT-003)
} as const;

type NomeVariavel = keyof typeof VALORES_PADRAO_DESENVOLVIMENTO;

export interface Config {
  apiUrl: string;
  databaseUrl: string;
  redisUrl: string;
}

export function lerConfig(ambiente: NodeJS.ProcessEnv = process.env): Config {
  const emProducao = ambiente.NODE_ENV === "production";
  const faltando: NomeVariavel[] = [];

  const ler = (nome: NomeVariavel): string => {
    const valor = ambiente[nome]?.trim();
    if (valor) return valor;
    faltando.push(nome);
    return VALORES_PADRAO_DESENVOLVIMENTO[nome];
  };

  const config: Config = {
    apiUrl: ler("NEXT_PUBLIC_API_URL"),
    databaseUrl: ler("DATABASE_URL"),
    redisUrl: ler("REDIS_URL"),
  };

  if (faltando.length > 0) {
    if (emProducao) {
      throw new Error(
        `Configuração incompleta para produção. Variáveis obrigatórias ausentes: ${faltando.join(", ")}. ` +
          "Defina-as no ambiente do servidor (veja .env.production.example).",
      );
    }
    console.warn(
      `[config] Variáveis ausentes em desenvolvimento: ${faltando.join(", ")}. ` +
        "Usando valores padrão locais (veja .env.local.example).",
    );
  }

  return config;
}

// Executa a validação assim que o módulo é carregado (síncrono).
export const config: Config = lerConfig();
