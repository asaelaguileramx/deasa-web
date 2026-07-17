import { REPRESENTATIVE_APR } from "./disclaimers";

export function estimateMonthly(price: number, down: number, termMonths: number, apr = REPRESENTATIVE_APR): number {
  const principal = Math.max(price - down, 0);
  if (principal === 0) return 0;
  const r = apr / 12;
  return principal * r / (1 - Math.pow(1 + r, -termMonths));
}

export const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
export const miles = (n: number) => n.toLocaleString("en-US");
