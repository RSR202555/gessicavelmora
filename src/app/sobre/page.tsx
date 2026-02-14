import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { buildGeneralCtaMessage, buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a Gessica Velmora e compre suplementos e estética com atendimento no WhatsApp.",
};

export default function AboutPage() {
  const waHref = buildWhatsAppLink(buildGeneralCtaMessage());

  return (
    <div className="container-app">
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <section className="surface p-6">
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Sobre a Gessica Velmora
          </h1>
          <p className="mt-4 text-sm text-white/70">
            Aqui você encontra um catálogo selecionado de suplementos e itens de estética.
            O objetivo é simples: facilitar sua compra e te atender com atenção pelo WhatsApp.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/4 p-5">
              <div className="text-sm font-semibold text-white">Curadoria</div>
              <div className="mt-1 text-sm text-white/60">
                Produtos escolhidos para rotina e resultado.
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/4 p-5">
              <div className="text-sm font-semibold text-white">Atendimento</div>
              <div className="mt-1 text-sm text-white/60">
                Dúvidas, recomendações e finalização rápida.
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/4 p-5">
              <div className="text-sm font-semibold text-white">Compra sem checkout</div>
              <div className="mt-1 text-sm text-white/60">
                Você escolhe aqui e combina pagamento/entrega no WhatsApp.
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/4 p-5">
              <div className="text-sm font-semibold text-white">Confiança</div>
              <div className="mt-1 text-sm text-white/60">
                Comunicação transparente do início ao fim.
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="primary"
            >
              Chamar no WhatsApp
            </ButtonLink>
            <ButtonLink href="/catalogo" size="lg" variant="secondary">
              Ver catálogo
            </ButtonLink>
          </div>
        </section>

        <aside className="surface p-6">
          <div className="text-sm font-semibold text-white">Atalhos</div>
          <div className="mt-4 grid gap-2 text-sm">
            <Link className="text-white/70 hover:text-white" href="/catalogo">
              Ir para Catálogo
            </Link>
            <Link className="text-white/70 hover:text-white" href="/carrinho">
              Abrir Carrinho rápido
            </Link>
            <Link className="text-white/70 hover:text-white" href="/contato">
              Página de Contato
            </Link>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/4 p-5 text-xs text-white/65">
            Este site é um catálogo sem checkout. Pagamento e entrega são combinados diretamente
            no WhatsApp.
          </div>
        </aside>
      </div>
    </div>
  );
}
