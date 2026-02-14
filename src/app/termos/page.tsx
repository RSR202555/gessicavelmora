import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termos",
  description: "Termos simples do catálogo da Gessica Velmora.",
};

export default function TermsPage() {
  return (
    <div className="container-app">
      <section className="surface p-6">
        <h1 className="text-3xl font-semibold tracking-tight text-white">Termos</h1>
        <div className="mt-4 grid gap-4 text-sm text-white/70">
          <p>
            Ao usar este site, você entende que ele é apenas um catálogo de produtos.
          </p>
          <p>
            Não há checkout e nenhuma cobrança é realizada pelo site. O pedido é finalizado via
            WhatsApp.
          </p>
          <p>
            As descrições dos produtos são informativas. Para orientações específicas, consulte
            um profissional.
          </p>
          <p>
            Em caso de dúvidas, entre em contato pelo WhatsApp.
          </p>
        </div>
      </section>
    </div>
  );
}
