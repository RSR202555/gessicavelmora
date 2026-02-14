import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategoryBySlug, getProductBySlug, products } from "@/data/catalog";
import { ProductActions } from "@/components/product/ProductActions";
import { formatBRL } from "@/lib/format";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Produto" };

  return {
    title: product.name,
    description: `${product.name} - comprar no WhatsApp com Gessica Velmora.`,
    keywords: ["suplementos", "estética", "comprar no WhatsApp", product.name],
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images.length ? [{ url: product.images[0] }] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const related = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container-app">
      <div className="flex flex-wrap items-center gap-2 text-xs text-white/55">
        <Link className="hover:text-white" href="/catalogo">
          Catálogo
        </Link>
        <span>/</span>
        <Link
          className="hover:text-white"
          href={`/catalogo?categoria=${product.categorySlug}`}
        >
          {category?.name ?? "Categoria"}
        </Link>
        <span>/</span>
        <span className="text-white/80">{product.name}</span>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-2 lg:items-start">
        <div className="overflow-hidden rounded-3xl bg-black/20 ring-1 ring-white/10">
          <div className="grid gap-3 p-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black/20">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            {product.images.length > 1 ? (
              <div className="grid grid-cols-2 gap-3">
                {product.images.slice(1, 3).map((img) => (
                  <div
                    key={img}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black/20"
                  >
                    <Image
                      src={img}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="surface p-6">
            <h1 className="text-3xl font-semibold tracking-tight text-white">{product.name}</h1>
            <div className="mt-3 flex items-end justify-between gap-4">
              <div>
                {product.oldPrice ? (
                  <div className="text-sm text-white/45 line-through">
                    {formatBRL(product.oldPrice)}
                  </div>
                ) : null}
                <div className="text-2xl font-bold text-white">{formatBRL(product.price)}</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/4 px-4 py-3 text-xs text-white/60">
                {category?.name ?? ""}
              </div>
            </div>

            <p className="mt-4 text-sm text-white/70">{product.description}</p>

            <div className="mt-5">
              <div className="text-sm font-semibold text-white">Benefícios</div>
              <ul className="mt-2 list-disc pl-5 text-sm text-white/65">
                {product.benefits.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>

            {product.usage ? (
              <div className="mt-5">
                <div className="text-sm font-semibold text-white">Modo de uso</div>
                <div className="mt-2 text-sm text-white/65">{product.usage}</div>
              </div>
            ) : null}

            {product.warnings ? (
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/4 px-4 py-3">
                <div className="text-sm font-semibold text-white">Cuidados/avisos</div>
                <div className="mt-1 text-sm text-white/65">{product.warnings}</div>
              </div>
            ) : null}
          </div>

          <ProductActions
            productId={product.id}
            productName={product.name}
            productSlug={product.slug}
            price={product.price}
          />

          <div className="surface p-6">
            <div className="text-sm font-semibold text-white">Tags</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-semibold text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {related.length ? (
        <section className="mt-10">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                Produtos relacionados
              </h2>
              <p className="mt-1 text-sm text-white/60">Mesma categoria, mais opções.</p>
            </div>
            <Link
              className="text-sm font-semibold text-white/70 hover:text-white"
              href={`/catalogo?categoria=${product.categorySlug}`}
            >
              Ver categoria
            </Link>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <Link
                key={p.id}
                href={`/produto/${p.slug}`}
                className="surface focus-ring block overflow-hidden p-4 transition hover:border-white/20"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={p.images[0]}
                    alt={p.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="mt-3 text-sm font-semibold text-white line-clamp-2">
                  {p.name}
                </div>
                <div className="mt-1 text-sm text-white/70">{formatBRL(p.price)}</div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-10 surface p-6">
        <div className="text-sm font-semibold text-white">Categorias</div>
        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/catalogo?categoria=${c.slug}`}
              className="focus-ring rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-semibold text-white/70 hover:text-white"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
