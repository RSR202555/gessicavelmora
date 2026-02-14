import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-app">
      <section className="surface p-8">
        <h1 className="text-3xl font-semibold tracking-tight text-white">Página não encontrada</h1>
        <p className="mt-3 text-sm text-white/70">
          O link pode estar incorreto ou a página foi movida.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/catalogo" variant="primary" size="lg">
            Ir para o catálogo
          </ButtonLink>
          <Link className="text-sm font-semibold text-white/70 hover:text-white" href="/">
            Voltar para Home
          </Link>
        </div>
      </section>
    </div>
  );
}
