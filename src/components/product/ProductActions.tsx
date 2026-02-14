"use client";

import { useMemo, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { useCart } from "@/components/cart/CartProvider";
import { useToast } from "@/components/ui/ToastProvider";
import { formatBRL } from "@/lib/format";
import { absoluteUrl } from "@/lib/url";
import { buildProductCtaMessage, buildWhatsAppLink } from "@/lib/whatsapp";

export function ProductActions(props: {
  productId: string;
  productName: string;
  productSlug: string;
  price: number;
}) {
  const cart = useCart();
  const { toast } = useToast();
  const [qty, setQty] = useState(1);

  const priceLabel = useMemo(() => formatBRL(props.price), [props.price]);
  const productUrl = useMemo(
    () => absoluteUrl(`/produto/${props.productSlug}`),
    [props.productSlug]
  );

  const waHref = useMemo(() => {
    const message = buildProductCtaMessage({
      productName: props.productName,
      priceLabel,
      productUrl,
      quantity: qty,
    });
    return buildWhatsAppLink(message);
  }, [priceLabel, productUrl, props.productName, qty]);

  return (
    <div className="surface p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-white/60">Quantidade</div>
          <div className="mt-2">
            <QuantitySelector value={qty} onChange={setQty} />
          </div>
        </div>

        <div className="text-right">
          <div className="text-xs font-semibold text-white/60">Total estimado</div>
          <div className="mt-1 text-xl font-bold text-white">
            {formatBRL(props.price * qty)}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <Button
          variant="secondary"
          size="md"
          onClick={() => {
            cart.addItem(props.productId, qty);
            toast({
              title: "Adicionado ao carrinho",
              description: `${props.productName} (x${qty})`,
            });
          }}
        >
          Adicionar ao carrinho
        </Button>

        <ButtonLink
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          size="md"
        >
          Quero no WhatsApp
        </ButtonLink>
      </div>

      <div className="mt-3 text-xs text-white/55">
        Pagamento e entrega combinados no WhatsApp.
      </div>
    </div>
  );
}
