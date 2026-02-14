import type { Metadata } from "next";
import { CartPageClient } from "@/components/cart/CartPageClient";

export const metadata: Metadata = {
  title: "Carrinho rápido",
  description:
    "Monte seu carrinho e finalize pelo WhatsApp com a Gessica Velmora. Pagamento e entrega combinados no WhatsApp.",
};

export default function CartPage() {
  return (
    <div className="container-app">
      <CartPageClient />
    </div>
  );
}
