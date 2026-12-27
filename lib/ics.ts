// Evento de calendario (.ics, RFC 5545) de día completo con alarma 7 días antes.
import type { Fecha } from "./festivos.ts";

const pad = (n: number) => String(n).padStart(2, "0");
const fechaICS = (f: Fecha) => `${f.y}${pad(f.m)}${pad(f.d)}`;

function diaSiguiente(f: Fecha): Fecha {
  const t = new Date(Date.UTC(f.y, f.m - 1, f.d + 1));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}

// Escapa texto según RFC 5545 (comas, punto y coma, barras y saltos de línea).
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

// Corta líneas de más de 75 octetos (RFC 5545, sección 3.1) sin partir caracteres UTF-8.
function plegar(linea: string): string {
  const partes: string[] = [];
  let actual = "";
  let limite = 75;
  for (const ch of linea) {
    if (new TextEncoder().encode(actual + ch).length > limite) {
      partes.push(actual);
      actual = ch;
      limite = 74; // las líneas de continuación empiezan con un espacio
    } else actual += ch;
  }
  partes.push(actual);
  return partes.join("\r\n ");
}

export function eventoRenta(opts: { fecha: Fecha; tramo: string; url: string; ahora?: Date }): string {
  const { fecha, tramo, url } = opts;
  const ahora = (opts.ahora ?? new Date()).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lineas = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//cuando-declaro//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:renta-${fechaICS(fecha)}-${tramo.replace(/\D/g, "")}@cuando-declaro`,
    `DTSTAMP:${ahora}`,
    `DTSTART;VALUE=DATE:${fechaICS(fecha)}`,
    `DTEND;VALUE=DATE:${fechaICS(diaSiguiente(fecha))}`,
    `SUMMARY:${esc("Último día para declarar renta (DIAN)")}`,
    `DESCRIPTION:${esc(`Fecha límite para NIT terminado en ${tramo}. Calculado con el Decreto 2229 de 2023. Verifica en dian.gov.co.\n${url}`)}`,
    "BEGIN:VALARM",
    "TRIGGER:-P7D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc("En una semana vence tu declaración de renta")}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lineas.map(plegar).join("\r\n") + "\r\n";
}
