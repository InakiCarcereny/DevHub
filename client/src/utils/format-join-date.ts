const MONTHS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

export function formatJoinDate(date: string | Date): string {
  const parsed = typeof date === "string" ? new Date(date) : date;
  return `${MONTHS[parsed.getMonth()]} de ${parsed.getFullYear()}`;
}
