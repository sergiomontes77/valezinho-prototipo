export const SLIDER_MIN = 50;
export const SLIDER_MAX = 500;
export const SLIDER_STEP = 10;

export function formatCurrency(value) {
  return value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function calcLoanSummary(value) {
  const pct = (value - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN);
  const taxRate = 0.022 + pct * 0.008;
  const iofRate = 0.018 + pct * 0.006;
  const iof = value * iofRate;
  const valorPagar = value * (1 + taxRate);

  return {
    valorSolicitado: value,
    taxRate,
    taxRateLabel: `${(taxRate * 100).toFixed(2).replace('.', ',')}% ao mês`,
    iof,
    iofRate,
    valorPagar,
  };
}

export function sliderPercent(value) {
  return ((value - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN)) * 100;
}
