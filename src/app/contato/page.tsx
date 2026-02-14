import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { buildGeneralCtaMessage, buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Gessica Velmora no WhatsApp e compre suplementos e estética com atendimento rápido.",
};

export default function ContactPage() {
  const waHref = buildWhatsAppLink(buildGeneralCtaMessage());

  return (
    <div className="container-app">
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <section className="surface p-6">
          <h1 className="text-3xl font-semibold tracking-tight text-white">Contato</h1>
          <p className="mt-3 text-sm text-white/70">
            Clique no botão abaixo para conversar e finalizar sua compra.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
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

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/4 p-5">
            <div className="text-sm font-semibold text-white">Instagram</div>
            <div className="mt-2">
              <a
                className="text-sm font-semibold text-[var(--green)] hover:underline"
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {siteConfig.instagramUrl}
              </a>
            </div>
          </div>

          {siteConfig.addressText ? (
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/4 p-5">
              <div className="text-sm font-semibold text-white">Localização</div>
              <div className="mt-2 text-sm text-white/65">{siteConfig.addressText}</div>
            </div>
          ) : null}
        </section>

        <aside className="surface p-6">
          <div className="text-sm font-semibold text-white">Dica rápida</div>
          <p className="mt-3 text-sm text-white/70">
            Para agilizar, envie a mensagem já com o nome do produto e a quantidade.
          </p>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/4 p-5">
            <div className="text-sm font-semibold text-white">Links úteis</div>
            <div className="mt-3 grid gap-2 text-sm">
              <Link className="text-white/70 hover:text-white" href="/carrinho">
                Carrinho rápido
              </Link>
              <Link className="text-white/70 hover:text-white" href="/politica">
                Política
              </Link>
              <Link className="text-white/70 hover:text-white" href="/termos">
                Termos
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
