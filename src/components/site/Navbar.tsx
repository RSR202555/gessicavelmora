"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { useCart } from "@/components/cart/CartProvider";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M17.5 6.5h.01"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      className={cx(
        "focus-ring rounded-full px-3 py-2 text-sm font-semibold transition",
        active ? "bg-white/10 text-white" : "text-white/70 hover:text-white hover:bg-white/6"
      )}
    >
      {label}
    </Link>
  );
}

export function Navbar() {
  const cart = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/85 backdrop-blur-md">
      <div className="container-app flex h-16 items-center justify-between">
        <Link href="/" className="focus-ring rounded-xl">
          <div className="flex items-center gap-2">
            <div className="relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-[var(--green)]/30 glow-soft">
              <img
                src="/gessica.jpeg"
                alt={siteConfig.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight text-white">{siteConfig.name}</div>
              <div className="text-xs text-white/60">Comprar no WhatsApp</div>
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink href="/catalogo" label="Catálogo" />
          <NavLink href="/sobre" label="Sobre" />
          <NavLink href="/contato" label="Contato" />
        </nav>

        <div className="inline-flex items-center gap-2">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2 text-sm font-semibold text-white/85 hover:bg-white/10 hover:text-white"
            aria-label="Abrir Instagram"
          >
            <InstagramIcon className="h-5 w-5" />
            <span className="hidden sm:inline">gessica_velmora</span>
          </a>
          <Link
            href="/carrinho"
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
            aria-label="Abrir carrinho"
          >
            <span>Carrinho</span>
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[var(--green)]/15 px-2 text-xs font-bold text-[var(--green)] ring-1 ring-[var(--green)]/30">
              {cart.totalItems}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
