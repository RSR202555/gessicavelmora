import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { banners, bestSellers } from "@/data/catalog";
import { buildGeneralCtaMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { ProductCard } from "@/components/catalog/ProductCard";

export default function Home() {
  const waHref = buildWhatsAppLink(buildGeneralCtaMessage());

  return (
    <div className="container-app">
      <section className="relative overflow-hidden rounded-4xl border border-white/10 bg-black/30 px-6 py-12 md:px-10 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs font-semibold text-white/80">
              Catálogo premium • Pagamento e entrega no WhatsApp
            </div>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Suplementos e estética com atendimento direto no WhatsApp.
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/65 md:text-lg">
              Escolha seus produtos, monte um carrinho rápido e finalize em minutos com a
              <span className="text-white"> Gessica Velmora</span>.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                variant="primary"
              >
                Comprar no WhatsApp
              </ButtonLink>
              <ButtonLink href="/catalogo" size="lg" variant="secondary">
                Ver catálogo
              </ButtonLink>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="surface px-4 py-3">
                <div className="text-sm font-semibold text-white">Curadoria</div>
                <div className="text-sm text-white/60">Seleção focada em resultado</div>
              </div>
              <div className="surface px-4 py-3">
                <div className="text-sm font-semibold text-white">Atendimento</div>
                <div className="text-sm text-white/60">Tira dúvidas e recomenda</div>
              </div>
              <div className="surface px-4 py-3">
                <div className="text-sm font-semibold text-white">Compra rápida</div>
                <div className="text-sm text-white/60">Finalize no WhatsApp</div>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            {banners.map((b) => (
              <Link
                key={b.id}
                href={b.href}
                className="surface focus-ring group block overflow-hidden px-6 py-5 transition hover:border-white/20"
              >
                <div className="flex items-center justify-between gap-6">
                  <div>
                    <div className="text-base font-semibold tracking-tight text-white">
                      {b.title}
                    </div>
                    <div className="mt-1 text-sm text-white/60">{b.subtitle}</div>
                    <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-(--green)">
                      {b.ctaText}
                      <span className="transition group-hover:translate-x-0.5">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-white">Mais vendidos</h2>
            <p className="mt-1 text-sm text-white/60">Os queridinhos para resultado e rotina.</p>
          </div>
          <Link
            className="text-sm font-semibold text-white/70 hover:text-white"
            href="/catalogo?ordem=mais-vendidos"
          >
            Ver no catálogo
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-black/25">
        <div className="grid gap-6 p-6 md:grid-cols-[1.2fr_1fr] md:items-center md:p-10">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
              Quer ajuda pra montar sua rotina?
            </h2>
            <p className="mt-2 text-sm text-white/65 md:text-base">
              Me chama no WhatsApp e eu te ajudo a escolher os melhores produtos para seu objetivo.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <ButtonLink
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="primary"
            >
              Falar no WhatsApp
            </ButtonLink>
            <ButtonLink href="/catalogo" size="lg" variant="secondary">
              Abrir catálogo
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-4 md:grid-cols-3">
        <div className="surface px-6 py-6 md:col-span-2">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Por que comprar com a Gessica Velmora?
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/4 px-5 py-4">
              <div className="text-sm font-semibold text-white">Atendimento humanizado</div>
              <div className="mt-1 text-sm text-white/60">Você conversa direto, sem enrolação.</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/4 px-5 py-4">
              <div className="text-sm font-semibold text-white">Recomendação segura</div>
              <div className="mt-1 text-sm text-white/60">Sugestões alinhadas à sua rotina.</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/4 px-5 py-4">
              <div className="text-sm font-semibold text-white">Produtos desejados</div>
              <div className="mt-1 text-sm text-white/60">Mix de suplementos e estética premium.</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/4 px-5 py-4">
              <div className="text-sm font-semibold text-white">Finalização rápida</div>
              <div className="mt-1 text-sm text-white/60">Carrinho rápido + resumo no WhatsApp.</div>
            </div>
          </div>
        </div>
        <div className="surface px-6 py-6">
          <div className="text-sm font-semibold text-white">Depoimentos</div>
          <div className="mt-4 grid gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/4 px-5 py-4">
              <div className="text-sm text-white/80">“Atendimento impecável e entrega rápida.”</div>
              <div className="mt-2 text-xs text-white/50">— Cliente</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/4 px-5 py-4">
              <div className="text-sm text-white/80">“Os mais vendidos realmente valem a pena.”</div>
              <div className="mt-2 text-xs text-white/50">— Cliente</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/4 px-5 py-4">
              <div className="text-sm text-white/80">“Comprei pelo WhatsApp em minutos!”</div>
              <div className="mt-2 text-xs text-white/50">— Cliente</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
