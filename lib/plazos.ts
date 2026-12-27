// Plazo para declarar renta de personas naturales (art. 1.6.1.13.2.15 del DUR 1625 de 2016,
// sustituido por el Decreto 2229 de 2023). La regla es permanente desde 2024: cada par de
// últimos dígitos del NIT vence en un día hábil fijo de agosto, septiembre u octubre.
// El año de vencimiento es el siguiente al año gravable (renta 2026 -> se declara en 2027).

import { diasHabiles, type Fecha } from "./festivos.ts";

// Ordinal de día hábil (1 = primer día hábil del mes) para cada tramo, en orden:
// 01-02, 03-04, ..., 97-98, 99-00.
const TRAMOS: { mes: number; habil: number }[] = [
  ...Array.from({ length: 13 }, (_, i) => ({ mes: 8, habil: 7 + i })), // 01-02 a 25-26: 7.º a 19.º de agosto
  ...Array.from({ length: 20 }, (_, i) => ({ mes: 9, habil: 1 + i })), // 27-28 a 65-66: 1.º a 20.º de septiembre
  ...Array.from({ length: 17 }, (_, i) => ({ mes: 10, habil: 1 + i })), // 67-68 a 99-00: 1.º a 17.º de octubre
];

export type Plazo = {
  fecha: Fecha;
  tramo: string; // p. ej. "27 y 28"
  habil: number;
  mes: number;
};

// digitos: los dos últimos dígitos del NIT o la cédula, sin dígito de verificación (0-99).
export function plazoRenta(digitos: number, anioDeclaracion: number): Plazo {
  if (!Number.isInteger(digitos) || digitos < 0 || digitos > 99) {
    throw new RangeError("Los dígitos deben ser un número entre 00 y 99");
  }
  const n = digitos === 0 ? 100 : digitos; // "00" va con "99"
  const idx = Math.ceil(n / 2) - 1;
  const { mes, habil } = TRAMOS[idx];
  const habiles = diasHabiles(anioDeclaracion, mes);
  const fecha = habiles[habil - 1];
  const a = String(idx * 2 + 1).padStart(2, "0");
  const b = String((idx * 2 + 2) % 100).padStart(2, "0");
  return { fecha, tramo: `${a} y ${b}`, habil, mes };
}

export function todosLosPlazos(anioDeclaracion: number): Plazo[] {
  return Array.from({ length: 50 }, (_, i) => plazoRenta(i * 2 + 1, anioDeclaracion));
}
