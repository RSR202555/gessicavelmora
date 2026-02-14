import { siteConfig } from "@/config/site";

function normalizeWhatsAppNumber(raw: string) {
  return raw.replace(/[^\d]/g, "");
}

export function buildWhatsAppLink(message: string, customNumber?: string) {
  const number = normalizeWhatsAppNumber(customNumber ?? siteConfig.whatsappNumber);
  const text = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${text}`;
}

export function buildGeneralCtaMessage() {
  return "Olá, quero comprar com você no WhatsApp.";
}

export function buildProductCtaMessage(params: {
  productName: string;
  priceLabel: string;
  productUrl: string;
  quantity?: number;
}) {
  const qty = params.quantity && params.quantity > 1 ? `Quantidade: ${params.quantity}\n` : "";
  return [
    "Olá, quero comprar este produto com você.",
    "",
    `Produto: ${params.productName}`,
    `Preço: ${params.priceLabel}`,
    qty ? qty.trimEnd() : "",
    `Link: ${params.productUrl}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildCartCtaMessage(params: {
  itemsText: string;
  totalLabel: string;
  siteUrl: string;
}) {
  return [
    "Olá, quero finalizar meu pedido com você.",
    "",
    "Itens:",
    params.itemsText,
    "",
    `Total estimado: ${params.totalLabel}`,
    "",
    `Link do site: ${params.siteUrl}`,
    "",
    "Pagamento e entrega combinados no WhatsApp.",
  ].join("\n");
}
