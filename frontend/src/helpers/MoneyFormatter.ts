function addThousandsSeparator(value: string): string {
  const parts = value.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

function formatCurrency(value: number, formattedValue: string): string {
  const sign = value < 0 ? '-' : '';
  return `${sign}$${formattedValue}`;
}

// FULL FORMAT
// $1,234.56
// -$55.23
// $999,999.99
export function formatMoneyFull(value: number): string {
  const fixed = Math.abs(value).toFixed(value % 1 === 0 ? 0 : 2);
  return formatCurrency(value, addThousandsSeparator(fixed));
}

// COMPACT FORMAT
// $1.2K
// -$3.4M
// $2.1B
export function formatMoneyCompact(value: number): string {
  const abs = Math.abs(value);
  let formatted: string;

  if (abs >= 1_000_000_000) {
    formatted = `${(abs / 1_000_000_000).toFixed(1).replace(/\.0$/, '')}B`;
  } else if (abs >= 1_000_000) {
    formatted = `${(abs / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  } else if (abs >= 1_000) {
    formatted = `${(abs / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  } else {
    formatted = abs.toFixed(2).replace(/\.00$/, '');
  }

  return formatCurrency(value, formatted);
}

// ADAPTIVE FORMAT
export function formatMoneyAdaptive(value: number): string {
  const abs = Math.abs(value);

  if (abs < 1000) {
    return formatMoneyFull(value);
  }

  return formatMoneyCompact(value);
}

// AXIS FORMAT
export function formatMoneyAxis(value: number): string {
  const abs = Math.abs(value);
  let formatted: string;

  if (abs >= 1_000_000_000) {
    formatted = `${Math.round(abs / 1_000_000_000)}B`;
  } else if (abs >= 1_000_000) {
    formatted = `${Math.round(abs / 1_000_000)}M`;
  } else if (abs >= 1_000) {
    formatted = `${Math.round(abs / 1_000)}K`;
  } else {
    formatted = `${Math.round(abs)}`;
  }

  return formatCurrency(value, formatted);
}

// TOOLTIP FORMAT
export function formatMoneyTooltip(value: number): string {
  return formatMoneyFull(value);
}
