export function formatFcfa(amount: number): string {
  return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA';
}

export function formatPriceDual(amountFcfa: number, amountUsd?: number): string {
  const fcfaFormatted = new Intl.NumberFormat('fr-FR').format(amountFcfa) + ' FCFA';
  if (amountUsd) {
    return `${fcfaFormatted} (~${amountUsd}$)`;
  }
  return fcfaFormatted;
}
