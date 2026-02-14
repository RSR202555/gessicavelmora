"use client";

import { ButtonLink } from "@/components/ui/Button";
import { buildGeneralCtaMessage, buildWhatsAppLink } from "@/lib/whatsapp";

export function MobileCtaBar() {
  const waHref = buildWhatsAppLink(buildGeneralCtaMessage());

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/70 backdrop-blur-md md:hidden">
      <div className="container-app grid grid-cols-2 gap-3 py-3">
        <ButtonLink
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          size="md"
          variant="primary"
        >
          WhatsApp
        </ButtonLink>
        <ButtonLink href="/catalogo" size="md" variant="secondary">
          Catálogo
        </ButtonLink>
      </div>
    </div>
  );
}
