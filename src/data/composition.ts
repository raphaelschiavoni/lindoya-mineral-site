/**
 * Composição e dados oficiais da água (rótulo Lindóya Mineral — Fonte Cristal).
 * Fonte: etiqueta oficial fornecida pelo cliente.
 */

export const waterClassification =
  "Água Mineral Fluoretada, Radioativa na Fonte";

/** Dados de fonte/concessão (ANM). */
export const waterSource = {
  concessionaria: "Mineradora Lindoiana Ltda.",
  cnpj: "46.960.474/0001-86",
  processoANM: "48402.820239/2018-30",
  analise: "Nº 007/LAMIN-SP, de 17/05/22",
  portariaLavra: "Nº 872, DOU de 26/06/2026",
  localFonte:
    "Rua Paulista, nº 10 — Jardim das Acácias, Lindóia-SP, CEP 13.950-000",
} as const;

/** Composição química (mg/L). */
export const chemicalComposition: { label: string; value: string }[] = [
  { label: "Bicarbonato", value: "25,66" },
  { label: "Nitrato", value: "19,03" },
  { label: "Sódio", value: "8,100" },
  { label: "Potássio", value: "3,980" },
  { label: "Cálcio", value: "3,830" },
  { label: "Magnésio", value: "1,570" },
  { label: "Cloreto", value: "1,49" },
  { label: "Sulfato", value: "0,21" },
  { label: "Bário", value: "0,079" },
  { label: "Zinco", value: "0,060" },
  { label: "Estrôncio", value: "0,047" },
  { label: "Fosfato", value: "0,03" },
  { label: "Fluoreto", value: "0,03" },
  { label: "Brometo", value: "0,01" },
];

/** Características físico-químicas. */
export const physicoChemical: { label: string; value: string }[] = [
  { label: "pH a 25 °C", value: "5,95" },
  { label: "Temperatura da água na fonte", value: "24,2 °C" },
  { label: "Condutividade a 25 °C", value: "110,6 µS/cm" },
  { label: "Resíduo de evaporação a 180 °C (calculado)", value: "94,24 mg/L" },
  { label: "Radioatividade na fonte (20 °C e 760 mmHg)", value: "20,08 Maches" },
];
