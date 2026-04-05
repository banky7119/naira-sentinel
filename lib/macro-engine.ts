export const MARKET_RATES = {
  inflation: 26.5,
  savings_account: 4.5,
  treasury_bills: 18.2,
  eurobond_usd: 9.5, // USD Yield
  naira_devaluation_avg: 12.0 // Annualized Est.
};

export function calculateRealReturn(nominalYield: number, inflation: number) {
  // Fisher Equation: (1 + nominal) / (1 + inflation) - 1
  return ((1 + nominalYield / 100) / (1 + inflation / 100) - 1) * 100;
}