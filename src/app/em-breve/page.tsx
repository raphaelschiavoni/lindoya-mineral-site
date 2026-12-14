import type { Metadata } from "next";
import Image from "next/image";
import {
  Leaf,
  Gem,
  Droplet,
  Crown,
  Instagram,
  Globe,
  MapPin,
  MessageCircle,
  Mail,
  Phone,
  CalendarDays,
  Clock,
} from "lucide-react";
import { companyInfo } from "@/config/company";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { LockBodyScroll } from "@/components/util/LockBodyScroll";

export const metadata: Metadata = {
  title: "Inauguração — Lindóya Mineral",
  description:
    "Inauguração da nova Fonte Lindóya Mineral — 23 de janeiro, a partir das 12h, em Lindóia-SP. Venha viver essa nova fase conosco.",
  robots: { index: false, follow: false },
};

const pillars = [
  { icon: Leaf, title: "Pureza natural", text: "Direto da fonte, sem adição de substâncias." },
  { icon: Gem, title: "Equilíbrio que faz bem", text: "Água mineral natural, leve e equilibrada." },
  { icon: Droplet, title: "Qualidade que se sente", text: "Rica em minerais essenciais para o seu bem-estar." },
  { icon: Crown, title: "Tradição de Lindóia", text: "Respeito à história, ao meio ambiente e ao que é essencial." },
];

export default function EmBrevePage() {
  const wa = buildWhatsAppLink(
    "consumer",
    "Olá! Vim pela página da Lindóya Mineral e gostaria de mais informações sobre a inauguração.",
  );
  const site = companyInfo.website.replace(/^https?:\/\//, "");

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-offwhite text-ink">
      <LockBodyScroll />
      {/* Foto da fonte, sangrando no topo à direita */}
      <div aria-hidden className="pointer-events-none absolute right-0 top-0 h-[45vh] w-[55%] max-w-[560px]">
        <Image
          src="/images/fonte-serra-lindoya-mineral.png"
          alt=""
          fill
          priority
          className="object-cover object-left"
          style={{
            WebkitMaskImage:
              "radial-gradient(120% 100% at 100% 0%, #000 35%, transparent 75%)",
            maskImage:
              "radial-gradient(120% 100% at 100% 0%, #000 35%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative mx-auto min-h-full max-w-3xl px-5 py-6 sm:px-8 sm:py-8">
        {/* Moldura dourada dupla */}
        <div className="pointer-events-none absolute inset-3 rounded-sm border border-gold/50 sm:inset-4" />
        <div className="pointer-events-none absolute inset-[14px] rounded-sm border border-gold/25 sm:inset-[19px]" />

        <div className="relative flex flex-col items-center gap-7 px-3 py-10 text-center sm:px-8 sm:py-14">
          {/* Logo (sem a Índia) */}
          <Image
            src="/images/logo-lindoya-cristal.png"
            alt="Lindóya Mineral — Fonte de Pureza e Tradição"
            width={320}
            height={320}
            priority
            className="h-auto w-[200px] sm:w-[240px]"
          />

          {/* Título */}
          <h1 className="font-serif text-5xl font-bold uppercase leading-none tracking-tight text-navy sm:text-6xl">
            Inauguração
          </h1>

          {/* Data e hora */}
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8">
            <span className="inline-flex items-center gap-2 font-serif text-xl font-semibold text-navy sm:text-2xl">
              <CalendarDays className="h-6 w-6 text-gold" /> 23 de Janeiro
            </span>
            <span className="hidden h-6 w-px bg-gold/40 sm:block" />
            <span className="inline-flex items-center gap-2 font-serif text-xl font-semibold text-navy sm:text-2xl">
              <Clock className="h-6 w-6 text-gold" /> A partir das 12h
            </span>
          </div>

          <p className="max-w-lg font-serif text-lg leading-relaxed text-navy/85 sm:text-xl">
            Venha conhecer de perto a nova fonte da{" "}
            <strong className="font-semibold">Lindóya Mineral</strong> e{" "}
            <span className="text-gold">viver essa nova fase conosco!</span>
          </p>

          {/* Pilares */}
          <div className="mt-1 grid w-full grid-cols-2 gap-x-4 gap-y-8 rounded-sm border border-gold/30 bg-white/40 p-6 sm:grid-cols-4 sm:gap-x-2 sm:p-8">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex flex-col items-center gap-2 px-1">
                <Icon className="h-8 w-8 text-gold" strokeWidth={1.5} />
                <h2 className="font-serif text-sm font-semibold uppercase leading-tight tracking-wide text-navy">
                  {title}
                </h2>
                <p className="font-sans text-xs leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>

          {/* CTA WhatsApp */}
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 rounded-card bg-navy px-8 py-4 font-sans text-base font-semibold text-white transition-colors hover:bg-blue-nascente"
            >
              <MessageCircle className="h-5 w-5" /> Fale conosco no WhatsApp
            </a>
          )}

          {/* Contatos diretos */}
          <div className="flex flex-col items-center justify-center gap-3 font-serif text-lg text-navy sm:flex-row sm:gap-10">
            {companyInfo.phone && (
              <a
                href={wa ?? undefined}
                target={wa ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-gold"
              >
                <Phone className="h-5 w-5 text-gold" /> {companyInfo.phone}
              </a>
            )}
            {companyInfo.email && (
              <a href={`mailto:${companyInfo.email}`} className="inline-flex items-center gap-2 hover:text-gold">
                <Mail className="h-5 w-5 text-gold" /> {companyInfo.email}
              </a>
            )}
          </div>

          {/* Endereço */}
          <div className="rounded-sm border border-gold/40 px-6 py-4">
            <p className="inline-flex items-center gap-2 font-serif text-lg font-semibold uppercase tracking-wide text-navy">
              <MapPin className="h-5 w-5 text-gold" /> Rua Paulista, nº 10
            </p>
            <p className="mt-1 font-serif text-sm uppercase tracking-wide text-navy/80">
              Jardim das Acácias — Lindóia-SP
            </p>
          </div>

          {/* Rodapé */}
          <div className="mt-2 flex flex-col items-center justify-center gap-3 border-t border-gold/30 pt-6 font-sans text-sm text-navy sm:flex-row sm:gap-8">
            <a href={companyInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold">
              <Instagram className="h-4 w-4 text-gold" /> {companyInfo.instagram}
            </a>
            <span className="inline-flex items-center gap-2">
              <Globe className="h-4 w-4 text-gold" /> {site}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold" /> Lindóia/SP
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
