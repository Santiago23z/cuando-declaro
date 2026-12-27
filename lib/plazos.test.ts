import { test } from "node:test";
import assert from "node:assert/strict";
import { plazoRenta, todosLosPlazos } from "./plazos.ts";
import { clave, festivos, pascua } from "./festivos.ts";

const f = (dig: number, anio: number) => clave(plazoRenta(dig, anio).fecha);

test("Pascua conocida", () => {
  assert.equal(clave(pascua(2027)), "2027-03-28");
  assert.equal(clave(pascua(2025)), "2025-04-20");
});

test("festivos de agosto a octubre de 2027", () => {
  const fest = festivos(2027);
  assert.ok(fest.has("2027-08-07"));
  assert.ok(fest.has("2027-08-16")); // Asunción, trasladada al lunes
  assert.ok(fest.has("2027-10-18")); // Día de la Raza, trasladado al lunes
  assert.ok(!fest.has("2027-10-12"));
});

test("2027: primera y última fecha, y saltos por festivos", () => {
  assert.equal(f(1, 2027), "2027-08-10");
  assert.equal(f(2, 2027), "2027-08-10");
  assert.equal(f(9, 2027), "2027-08-17"); // salta el festivo del 16 de agosto
  assert.equal(f(27, 2027), "2027-09-01");
  assert.equal(f(66, 2027), "2027-09-28");
  assert.equal(f(67, 2027), "2027-10-01");
  assert.equal(f(89, 2027), "2027-10-19"); // salta el festivo del 18 de octubre
  assert.equal(f(99, 2027), "2027-10-26");
  assert.equal(f(0, 2027), "2027-10-26");
});

test("la regla reproduce los calendarios oficiales de 2024 y 2025", () => {
  // Calendario DIAN publicado: del 12 de agosto al 24 de octubre en ambos años.
  assert.equal(f(1, 2024), "2024-08-12");
  assert.equal(f(0, 2024), "2024-10-24");
  assert.equal(f(1, 2025), "2025-08-12");
  assert.equal(f(0, 2025), "2025-10-24");
});

test("50 tramos en orden, sin fechas repetidas fuera de su par", () => {
  const p = todosLosPlazos(2027);
  assert.equal(p.length, 50);
  assert.equal(p[0].tramo, "01 y 02");
  assert.equal(p[49].tramo, "99 y 00");
  const claves = p.map((x) => clave(x.fecha));
  assert.equal(new Set(claves).size, 50);
  assert.deepEqual([...claves].sort(), claves);
});

test("dígitos fuera de rango", () => {
  assert.throws(() => plazoRenta(100, 2027), RangeError);
  assert.throws(() => plazoRenta(-1, 2027), RangeError);
  assert.throws(() => plazoRenta(1.5, 2027), RangeError);
});
