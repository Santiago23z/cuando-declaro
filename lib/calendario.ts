// Datos para pintar un mes (semana de lunes a domingo) y nombres de fechas en español.
import { clave, diaSemana, diasHabiles, festivos, type Fecha } from "./festivos.ts";

export const MESES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

export const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

// Nombres de los festivos que caen en los meses de vencimiento de 2027.
const NOMBRES_FESTIVOS: Record<string, string> = {
  "2027-08-07": "Batalla de Boyacá",
  "2027-08-16": "Asunción de la Virgen",
  "2027-10-18": "Día de la Raza",
};

export type Dia = {
  d: number;
  finDeSemana: boolean;
  festivo: string | null; // nombre del festivo
  habil: number | null; // ordinal de día hábil en el mes
};

// Siempre 6 semanas, para que todos los meses midan lo mismo.
export function semanasDelMes(y: number, m: number): (Dia | null)[][] {
  const fest = festivos(y);
  const habiles = diasHabiles(y, m).map((f) => f.d);
  const vacios = (diaSemana({ y, m, d: 1 }) + 6) % 7;
  const total = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const celdas = Array.from({ length: 42 }, (_, i): Dia | null => {
    const d = i - vacios + 1;
    if (d < 1 || d > total) return null;
    const f: Fecha = { y, m, d };
    const dow = diaSemana(f);
    const indice = habiles.indexOf(d);
    return {
      d,
      finDeSemana: dow === 0 || dow === 6,
      festivo: fest.has(clave(f)) ? (NOMBRES_FESTIVOS[clave(f)] ?? "Festivo") : null,
      habil: indice === -1 ? null : indice + 1,
    };
  });
  return Array.from({ length: 6 }, (_, i) => celdas.slice(i * 7, i * 7 + 7));
}
