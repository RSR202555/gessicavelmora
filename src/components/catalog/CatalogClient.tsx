"use client";

import { useMemo, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { categories, products } from "@/data/catalog";
import { ProductCard } from "@/components/catalog/ProductCard";

type Order = "mais-vendidos" | "menor-preco" | "maior-preco";

function clampNumber(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function parseNumber(raw: string | null, fallback: number) {
  if (!raw) return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n)) return fallback;
  return n;
}

function buildQuery(params: Record<string, string | null | undefined>) {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (!v) return;
    sp.set(k, v);
  });
  const s = sp.toString();
  return s ? `?${s}` : "";
}

export function CatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const q = searchParams.get("q") ?? "";
  const categoria = searchParams.get("categoria") ?? "";
  const ordem = (searchParams.get("ordem") as Order | null) ?? "mais-vendidos";

  const minDefault = 0;
  const maxDefault = 300;
  const min = clampNumber(parseNumber(searchParams.get("min"), minDefault), 0, 99999);
  const max = clampNumber(parseNumber(searchParams.get("max"), maxDefault), 0, 99999);

  const [localQ, setLocalQ] = useState(q);

  const filtered = useMemo(() => {
    const normalizedQ = q.trim().toLowerCase();

    const base = products.filter((p) => {
      if (categoria && p.categorySlug !== categoria) return false;
      if (p.price < min) return false;
      if (p.price > max) return false;
      if (!normalizedQ) return true;
      return p.name.toLowerCase().includes(normalizedQ);
    });

    const sorted = [...base];
    if (ordem === "menor-preco") sorted.sort((a, b) => a.price - b.price);
    if (ordem === "maior-preco") sorted.sort((a, b) => b.price - a.price);
    if (ordem === "mais-vendidos") {
      sorted.sort((a, b) => Number(Boolean(b.bestSeller)) - Number(Boolean(a.bestSeller)));
    }

    return sorted;
  }, [categoria, max, min, ordem, q]);

  const update = (patch: Record<string, string | null>) => {
    const next = {
      q,
      categoria,
      ordem,
      min: String(min),
      max: String(max),
      ...patch,
    };

    const url = `${pathname}${buildQuery(next)}`;
    router.replace(url);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="surface h-fit p-5">
        <div className="text-sm font-semibold text-white">Filtros</div>

        <div className="mt-4 grid gap-4">
          <div>
            <label className="text-xs font-semibold text-white/70" htmlFor="q">
              Busca por nome
            </label>
            <input
              id="q"
              value={localQ}
              onChange={(e) => setLocalQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") update({ q: localQ || null });
              }}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/35 focus-ring"
              placeholder="Ex: creatina, sérum..."
            />
            <button
              className="mt-2 w-full rounded-full bg-white/8 px-4 py-2 text-sm font-semibold text-white hover:bg-white/12 focus-ring"
              onClick={() => update({ q: localQ || null })}
              type="button"
            >
              Buscar
            </button>
          </div>

          <div>
            <label className="text-xs font-semibold text-white/70" htmlFor="categoria">
              Categoria
            </label>
            <select
              id="categoria"
              value={categoria}
              onChange={(e) => update({ categoria: e.target.value || null })}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus-ring"
            >
              <option value="">Todas</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-white/70" htmlFor="min">
                Preço mín.
              </label>
              <input
                id="min"
                inputMode="numeric"
                defaultValue={String(min)}
                onBlur={(e) => update({ min: e.target.value || null })}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus-ring"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-white/70" htmlFor="max">
                Preço máx.
              </label>
              <input
                id="max"
                inputMode="numeric"
                defaultValue={String(max)}
                onBlur={(e) => update({ max: e.target.value || null })}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus-ring"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-white/70" htmlFor="ordem">
              Ordenação
            </label>
            <select
              id="ordem"
              value={ordem}
              onChange={(e) => update({ ordem: e.target.value as Order })}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus-ring"
            >
              <option value="mais-vendidos">Mais vendidos</option>
              <option value="menor-preco">Menor preço</option>
              <option value="maior-preco">Maior preço</option>
            </select>
          </div>

          <button
            className="rounded-full border border-white/10 bg-transparent px-4 py-2 text-sm font-semibold text-white/75 hover:bg-white/6 hover:text-white focus-ring"
            onClick={() => {
              setLocalQ("");
              router.replace(pathname);
            }}
            type="button"
          >
            Limpar filtros
          </button>
        </div>
      </aside>

      <section>
        <div className="flex items-center justify-between gap-4">
          <div className="text-sm text-white/60">
            {filtered.length} produto(s) encontrados
          </div>
        </div>

        <div className="mt-4 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="surface mt-6 p-6 text-sm text-white/70">
            Nenhum produto encontrado. Tente ajustar os filtros.
          </div>
        ) : null}
      </section>
    </div>
  );
}
