import type { ProductBadge } from "@/data/catalog";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Badge({ label, className }: { label: ProductBadge; className?: string }) {
  const styles: Record<ProductBadge, string> = {
    Novidade: "bg-white/10 text-white border-white/10",
    "Mais vendido": "bg-[var(--green)]/15 text-[var(--green)] border-[var(--green)]/30",
    Promo: "bg-emerald-400/10 text-emerald-200 border-emerald-400/30",
  };

  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
        styles[label],
        className
      )}
    >
      {label}
    </span>
  );
}
