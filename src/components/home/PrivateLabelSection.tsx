import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const benefits = [
  "Sua logomarca no rótulo, com a pureza e a qualidade da nossa fonte.",
  "Garrafas PET de 510 ml e 1 L, com e sem gás, no volume que o seu negócio precisa.",
  "Apoio do nosso time comercial do primeiro pedido ao pós-venda.",
];

export function PrivateLabelSection() {
  const wa = buildWhatsAppLink(
    "sales",
    "Olá! Tenho interesse em produzir água mineral com a minha marca (marca própria) com a Lindóya Mineral.",
  );

  return (
    <section className="bg-navy-texture text-white">
      <div className="container grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
        <Reveal direction="left" className="relative order-2 flex justify-center lg:order-1">
          <div className="relative aspect-[5/4] w-full max-w-lg overflow-hidden rounded-card bg-white shadow-raised ring-1 ring-gold/20">
            <Image
              src="/images/linha-pet-lindoya-mineral.png"
              alt="Garrafas Lindóya Mineral para projetos de marca própria"
              fill
              sizes="(max-width: 768px) 90vw, 512px"
              className="object-contain"
            />
          </div>
        </Reveal>

        <Reveal direction="right" className="order-1 flex flex-col gap-6 lg:order-2">
          <SectionHeading
            eyebrow="Marca própria"
            title="Sua marca. Nossa água. A mesma tradição."
            align="left"
            invert
            description="A pureza da nossa fonte com a sua logomarca no rótulo. Envasamos para a sua marca com a qualidade e a tradição Lindóya Mineral."
          />

          <ul className="flex flex-col gap-3">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check className="h-4 w-4" />
                </span>
                <span className="font-sans text-sm leading-relaxed text-silver/85">{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Button href={wa ?? "/contato"} external={!!wa} variant="gold" size="md">
              Quero minha marca <ArrowRight className="h-4 w-4" />
            </Button>
            <Link
              href="/contato"
              className="font-sans text-sm font-semibold text-silver/90 underline-offset-4 transition-colors hover:text-gold hover:underline"
            >
              Falar com o comercial
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
