import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="container-app py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="text-lg font-semibold tracking-tight text-white">
              {siteConfig.name}
            </div>
            <p className="mt-2 max-w-xl text-sm text-white/65">
              Catálogo de suplementos e estética. Pagamento e entrega combinados diretamente no WhatsApp.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Links</div>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <Link className="text-white/65 hover:text-white" href="/catalogo">Catálogo</Link>
              <Link className="text-white/65 hover:text-white" href="/sobre">Sobre</Link>
              <Link className="text-white/65 hover:text-white" href="/contato">Contato</Link>
              <Link className="text-white/65 hover:text-white" href="/carrinho">Carrinho rápido</Link>
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Políticas</div>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <Link className="text-white/65 hover:text-white" href="/politica">Política</Link>
              <Link className="text-white/65 hover:text-white" href="/termos">Termos</Link>
            </div>
            <div className="mt-4 text-xs text-white/50">
              *Informações de parcelamento são apenas textuais e podem variar.
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row">
          <div>© {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.</div>
          <div>Este site é um catálogo. Não possui checkout.</div>
        </div>
      </div>
    </footer>
  );
}
