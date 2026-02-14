import type { Metadata } from "next";
import { CatalogClient } from "@/components/catalog/CatalogClient";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Catálogo de suplementos e estética para comprar no WhatsApp com a Gessica Velmora.",
};

export default function CatalogPage() {
  return (
    <div className="container-app">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight text-white">Catálogo</h1>
        <p className="text-sm text-white/60">
          Filtre por categoria, preço e encontre rápido o que você procura.
        </p>
      </div>

      <div className="mt-6">
        <Suspense
          fallback={
            <div className="surface p-6 text-sm text-white/70">Carregando catálogo...</div>
          }
        >
          <CatalogClient />
        </Suspense>
      </div>
    </div>
  );
}
