import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Droplet } from "lucide-react";
import type { Product } from "@/data/products";
import { ProductBadge } from "@/components/ui/ProductBadge";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function ProductCard({ product }: { product: Product }) {
  const wa = buildWhatsAppLink(
    "business",
    `Olá! Gostaria de informações sobre o produto ${product.name}.`,
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-silver bg-white shadow-card transition-all duration-300 ease-smooth hover:-translate-y-1 hover:shadow-raised">
      <Link
        href={`/produtos/${product.slug}`}
        className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#fefeff]"
      >
        {product.image ? (
          // Fotos normalizadas (tela 4:5, mesma linha de base, altura proporcional
          // ao volume real) — não adicionar padding aqui para manter a escala.
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 380px"
            className="object-contain transition-transform duration-500 ease-smooth group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex flex-col items-center gap-3 text-center text-muted">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-gold shadow-card">
              <Droplet className="h-7 w-7" />
            </span>
            <span className="font-sans text-xs uppercase tracking-wideish">
              Imagem em atualização
            </span>
          </div>
        )}
        <span className="absolute left-2.5 top-2.5 origin-top-left scale-90 sm:left-4 sm:top-4 sm:scale-100">
          <ProductBadge sparkling={product.sparkling} />
        </span>
        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-navy px-2.5 py-1 font-sans text-[11px] font-semibold tracking-wide text-white sm:bottom-4 sm:right-4 sm:px-3 sm:text-xs">
          {product.volume}
        </span>
        {!product.available && (
          <span className="absolute right-4 top-4 rounded-full bg-navy/80 px-3 py-1 font-sans text-[11px] uppercase tracking-wideish text-white">
            Em breve
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-3.5 sm:gap-3 sm:p-5">
        <span className="brand-eyebrow text-[10px] sm:text-xs">{product.categoryLabel}</span>
        <h3 className="font-serif text-base font-medium leading-snug text-navy sm:text-xl">
          <Link href={`/produtos/${product.slug}`} className="transition-colors hover:text-gold">
            {product.name}
          </Link>
        </h3>
        <p className="hidden flex-1 font-sans text-sm leading-relaxed text-muted sm:block">
          {product.shortDescription}
        </p>
        <div className="mt-auto flex flex-col gap-2 pt-1 sm:pt-2">
          <Button
            href={`/produtos/${product.slug}`}
            variant="secondary"
            size="sm"
            className="w-full px-2 sm:px-4"
          >
            Ver detalhes <ArrowRight className="hidden h-4 w-4 sm:block" />
          </Button>
          {wa && (
            <Button href={wa} external variant="ghost" size="sm" className="hidden w-full sm:inline-flex">
              Solicitar informações
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
