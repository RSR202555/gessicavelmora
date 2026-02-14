"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import type { Product } from "@/data/catalog";
import { formatBRL } from "@/lib/format";
import { absoluteUrl } from "@/lib/url";
import { buildProductCtaMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useCart } from "@/components/cart/CartProvider";
import { useToast } from "@/components/ui/ToastProvider";

export function ProductCard({ product }: { product: Product }) {
  const cart = useCart();
  const { toast } = useToast();

  const priceLabel = useMemo(() => formatBRL(product.price), [product.price]);
  const productUrl = useMemo(() => absoluteUrl(`/produto/${product.slug}`), [product.slug]);

  const waHref = useMemo(() => {
    const message = buildProductCtaMessage({
      productName: product.name,
      priceLabel,
      productUrl,
      quantity: 1,
    });
    return buildWhatsAppLink(message);
  }, [priceLabel, product.name, productUrl]);

  return (
    <div className="surface overflow-hidden">
      <Link href={`/produto/${product.slug}`} className="block focus-ring">
        <div className="relative aspect-[4/3] bg-black/20">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-contain p-4"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
          {product.badge ? (
            <div className="absolute left-3 top-3">
              <Badge label={product.badge} />
            </div>
          ) : null}
        </div>
      </Link>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              href={`/produto/${product.slug}`}
              className="focus-ring line-clamp-2 rounded-md text-sm font-semibold tracking-tight text-white hover:underline"
            >
              {product.name}
            </Link>
          </div>
          <div className="text-right">
            {product.oldPrice ? (
              <div className="text-xs text-white/40 line-through">
                {formatBRL(product.oldPrice)}
              </div>
            ) : null}
            <div className="text-sm font-bold text-white">{priceLabel}</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              cart.addItem(product.id, 1);
              toast({ title: "Adicionado ao carrinho", description: product.name });
            }}
          >
            Adicionar
          </Button>
          <ButtonLink
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="sm"
          >
            WhatsApp
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
