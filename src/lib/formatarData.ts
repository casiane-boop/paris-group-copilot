// Data e hora no padrão do Copilot (ex.: 02/12/2026 20:22), no fuso de São Paulo.
export const formatarData = (iso: string) =>
  new Date(iso).toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: "short",
  });
