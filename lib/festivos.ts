// Festivos de Colombia (Ley 51 de 1983, "Ley Emiliani", y Ley 35 de 1939).
// Las fechas se manejan como "YYYY-MM-DD" para no depender de la zona horaria.

export type Fecha = { y: number; m: number; d: number }; // m: 1-12

export function clave(f: Fecha): string {
  return `${f.y}-${String(f.m).padStart(2, "0")}-${String(f.d).padStart(2, "0")}`;
}

// Día de la semana: 0 = domingo ... 6 = sábado.
export function diaSemana(f: Fecha): number {
  return new Date(Date.UTC(f.y, f.m - 1, f.d)).getUTCDay();
}

function sumarDias(f: Fecha, n: number): Fecha {
  const t = new Date(Date.UTC(f.y, f.m - 1, f.d + n));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}

// Lleva la fecha al lunes siguiente si no cae en lunes (Ley Emiliani).
function alLunes(f: Fecha): Fecha {
  const dow = diaSemana(f);
  return dow === 1 ? f : sumarDias(f, (8 - dow) % 7);
}

// Domingo de Pascua (algoritmo de Meeus/Jones/Butcher, calendario gregoriano).
export function pascua(y: number): Fecha {
  const a = y % 19;
  const b = Math.floor(y / 100);
  const c = y % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return { y, m: mes, d: dia };
}

export function festivos(y: number): Set<string> {
  const fijos: Fecha[] = [
    { y, m: 1, d: 1 },
    { y, m: 5, d: 1 },
    { y, m: 7, d: 20 },
    { y, m: 8, d: 7 },
    { y, m: 12, d: 8 },
    { y, m: 12, d: 25 },
  ];
  const trasladables: Fecha[] = [
    { y, m: 1, d: 6 },
    { y, m: 3, d: 19 },
    { y, m: 6, d: 29 },
    { y, m: 8, d: 15 },
    { y, m: 10, d: 12 },
    { y, m: 11, d: 1 },
    { y, m: 11, d: 11 },
  ].map(alLunes);
  const p = pascua(y);
  const religiosos: Fecha[] = [
    sumarDias(p, -3), // Jueves Santo
    sumarDias(p, -2), // Viernes Santo
    alLunes(sumarDias(p, 39)), // Ascensión
    alLunes(sumarDias(p, 60)), // Corpus Christi
    alLunes(sumarDias(p, 68)), // Sagrado Corazón
  ];
  return new Set([...fijos, ...trasladables, ...religiosos].map(clave));
}

// Días hábiles de un mes: lunes a viernes que no sean festivos.
export function diasHabiles(y: number, m: number): Fecha[] {
  const fest = festivos(y);
  const out: Fecha[] = [];
  for (let d = 1; d <= 31; d++) {
    const f = { y, m, d };
    const t = new Date(Date.UTC(y, m - 1, d));
    if (t.getUTCMonth() !== m - 1) break;
    const dow = t.getUTCDay();
    if (dow !== 0 && dow !== 6 && !fest.has(clave(f))) out.push(f);
  }
  return out;
}
