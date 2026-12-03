// Conteúdo do enquadramento escrito pela Casiane no Módulo 1 (docs/enquadramento.md).
export default function HipotesePage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Hipótese de Valor</h1>
      <p className="mt-1 text-sm text-zinc-500">A aposta do Paris Group Copilot e como vamos saber se ela deu certo.</p>

      <section className="mt-8 grid gap-3">
        <h2 className="font-medium">O problema</h2>
        <p className="text-sm leading-6">
          A cada novo MVP, o desenvolvedor reconstrói do zero partes que já existem em projetos anteriores, porque não
          há uma base reaproveitável à mão. Hoje um MVP leva cerca de <strong>200 horas técnicas</strong>, e parte desse
          tempo vai para trabalho repetido.
        </p>
      </section>

      <section className="mt-6 grid gap-3 rounded-lg border border-zinc-200 p-5 text-sm leading-6 dark:border-zinc-800">
        <h2 className="font-medium">A hipótese</h2>
        <p>
          <strong>Se</strong> o app oferecer o que já existe de MVPs anteriores,
        </p>
        <p>
          <strong>então</strong> os desenvolvedores do time conseguirão reduzir as horas técnicas de cada MVP em{" "}
          <strong>30% (de ~200 para ~140 horas)</strong>,
        </p>
        <p>
          <strong>porque</strong> deixarão de reconstruir do zero o que já foi feito e vão se dedicar apenas ao que é
          particular daquele MVP.
        </p>
      </section>

      <section className="mt-6 grid gap-3">
        <h2 className="font-medium">Como vamos medir</h2>
        <p className="text-sm leading-6">
          Testar o app em <strong>5 MVPs</strong> de porte parecido. A hipótese é confirmada se{" "}
          <strong>pelo menos 4 dos 5</strong> forem entregues em <strong>até 140 horas técnicas</strong>.
        </p>
      </section>

      <section className="mt-6 grid gap-3">
        <h2 className="font-medium">Fora de escopo nesta fase</h2>
        <ul className="list-disc pl-5 text-sm leading-6">
          <li>Cobrança de clientes (nenhum pagamento ou faturamento).</li>
          <li>Outros tipos de usuário: atende apenas os desenvolvedores do time.</li>
        </ul>
      </section>
    </main>
  );
}
