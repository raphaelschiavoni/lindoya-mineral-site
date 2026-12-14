/**
 * Dados institucionais da empresa.
 *
 * Dados fornecidos pelo cliente ("usar por enquanto"). Razão social e CNPJ
 * ainda a preencher. WhatsApp/e-mail podem vir de variáveis de ambiente.
 */
export const companyInfo = {
  companyName: "Lindóya Mineral",
  legalName: "Mineradora Lindoiana Ltda.",
  cnpj: "46.960.474/0001-86",
  foundedYear: 1952,
  slogan: "Distribuindo saúde até você",
  tagline: "Levamos saúde e tradição até você",
  address: "Rua Paulista, nº 10 — Jardim das Acácias, Lindóia - SP, CEP 13.950-000",
  city: "Lindóia",
  state: "SP",
  phone: "(19) 98179-0197",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5519981790197",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "lindoyamineral@gmail.com",
  instagram: "@lindoyamineral",
  instagramUrl: "https://instagram.com/lindoyamineral",
  website: "https://www.lindoyamineral.com.br",
} as const;

/**
 * Marcas irmãs do mesmo grupo (tradição desde 1952).
 * Exibidas no rodapé como cross-link. Adicionar novas marcas aqui.
 */
export const groupBrands = [
  {
    name: "Jacutinga Saúde",
    url: "https://jacutingasaude.com.br",
    location: "Jacutinga-MG",
  },
] as const;

/** Anos de tradição a partir do ano de fundação. */
export function companyYears(): number {
  return new Date().getFullYear() - companyInfo.foundedYear;
}

/** Indica se um dado institucional está disponível para exibição. */
export function hasCompanyData(value: string): boolean {
  return value.trim().length > 0;
}
