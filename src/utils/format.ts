const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
const full = new Intl.NumberFormat('en');

export function formatNumber(n: number): string {
  return full.format(Math.round(n));
}

export function formatCompact(n: number): string {
  return compact.format(n);
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  const value = bytes / Math.pow(1024, i);
  return `${value >= 100 ? value.toFixed(0) : value.toFixed(1)} ${units[i]}`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatDayLabel(isoDate: string): string {
  // isoDate is YYYY-MM-DD
  const parts = isoDate.split('-');
  if (parts.length === 3) return `${parts[1]}/${parts[2]}`;
  return isoDate;
}

export function isoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}
