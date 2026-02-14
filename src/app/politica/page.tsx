import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política",
  description: "Política simples do catálogo da Gessica Velmora.",
};

export default function PolicyPage() {
  return (
    <div className="container-app">
      <section className="surface p-6">
        <h1 className="text-3xl font-semibold tracking-tight text-white">Política</h1>
        <div className="mt-4 grid gap-4 text-sm text-white/70">
          <p>
            Este site funciona como um catálogo (sem checkout). As compras são finalizadas via
            WhatsApp.
          </p>
          <p>
            Preços, disponibilidade e condições podem mudar sem aviso. Confirme tudo no WhatsApp
            antes de finalizar.
          </p>
          <p>
            Informações como parcelamento são apenas informativas. Pagamento e entrega são
            combinados diretamente com a Gessica Velmora.
          </p>
          <p>
            Para dúvidas sobre privacidade e dados, fale no WhatsApp. Não armazenamos dados
            sensíveis em servidor.
          </p>
        </div>
      </section>
    </div>
  );
}
