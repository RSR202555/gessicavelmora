"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { Button, ButtonLink } from "@/components/ui/Button";
import { products } from "@/data/catalog";
import { formatBRL } from "@/lib/format";
import { buildCartCtaMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";

export function CartPageClient() {
  const cart = useCart();

  const itemsDetailed = useMemo(() => {
    return cart.items
      .map((it) => {
        const p = products.find((p) => p.id === it.productId);
        if (!p) return null;
        return { product: p, quantity: it.quantity };
      })
      .filter(Boolean) as Array<{ product: (typeof products)[number]; quantity: number }>;
  }, [cart.items]);

  const subtotal = useMemo(() => {
    return itemsDetailed.reduce((acc, it) => acc + it.product.price * it.quantity, 0);
  }, [itemsDetailed]);

  const waHref = useMemo(() => {
    const itemsText = itemsDetailed
      .map((it) => `- ${it.product.name} x${it.quantity} — ${formatBRL(it.product.price)}`)
      .join("\n");

    const message = buildCartCtaMessage({
      itemsText: itemsText || "(sem itens)",
      totalLabel: formatBRL(subtotal),
      siteUrl: siteConfig.siteUrl,
    });
    return buildWhatsAppLink(message);
  }, [itemsDetailed, subtotal]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <section className="surface p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-white">Carrinho rápido</h1>
            <p className="mt-1 text-sm text-white/60">
              Pagamento e entrega combinados no WhatsApp.
            </p>
          </div>
          <Link className="text-sm font-semibold text-white/70 hover:text-white" href="/catalogo">
            Continuar comprando
          </Link>
        </div>

        {itemsDetailed.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/4 p-6 text-sm text-white/70">
            Seu carrinho está vazio.
          </div>
        ) : (
          <div className="mt-6 grid gap-4">
            {itemsDetailed.map((it) => (
              <div
                key={it.product.id}
                className="rounded-2xl border border-white/10 bg-white/4 p-4"
              >
                <div className="grid gap-4 sm:grid-cols-[96px_1fr] sm:items-center">
                  <div className="relative aspect-square overflow-hidden rounded-2xl">
                    <Image
                      src={it.product.images[0]}
                      alt={it.product.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          href={`/produto/${it.product.slug}`}
                          className="focus-ring rounded-md text-sm font-semibold text-white hover:underline"
                        >
                          {it.product.name}
                        </Link>
                        <div className="mt-1 text-sm text-white/70">
                          {formatBRL(it.product.price)}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => cart.removeItem(it.product.id)}
                      >
                        Remover
                      </Button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 p-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => cart.setQuantity(it.product.id, Math.max(1, it.quantity - 1))}
                          aria-label="Diminuir quantidade"
                        >
                          -
                        </Button>
                        <div className="min-w-10 text-center text-sm font-semibold text-white">
                          {it.quantity}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => cart.setQuantity(it.product.id, it.quantity + 1)}
                          aria-label="Aumentar quantidade"
                        >
                          +
                        </Button>
                      </div>

                      <div className="text-sm font-semibold text-white">
                        {formatBRL(it.product.price * it.quantity)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <aside className="surface h-fit p-6">
        <div className="text-sm font-semibold text-white">Resumo</div>
        <div className="mt-4 grid gap-3 text-sm">
          <div className="flex items-center justify-between text-white/70">
            <span>Itens</span>
            <span className="font-semibold text-white">{cart.totalItems}</span>
          </div>
          <div className="flex items-center justify-between text-white/70">
            <span>Subtotal</span>
            <span className="font-semibold text-white">{formatBRL(subtotal)}</span>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-white/10 bg-white/4 p-4 text-xs text-white/65">
          Pagamento e entrega combinados no WhatsApp.
        </div>

        <div className="mt-4 grid gap-2">
          <ButtonLink
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
          >
            Finalizar no WhatsApp
          </ButtonLink>

          <Button
            variant="secondary"
            size="md"
            onClick={() => cart.clear()}
            disabled={itemsDetailed.length === 0}
          >
            Limpar carrinho
          </Button>
        </div>

        <div className="mt-4 text-xs text-white/45">
          Total estimado: pode variar conforme disponibilidade e condições.
        </div>
      </aside>
    </div>
  );
}
