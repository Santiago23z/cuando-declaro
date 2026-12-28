import { test } from "node:test";
import assert from "node:assert/strict";
import { semanasDelMes, type Dia } from "./calendario.ts";

const dias = (m: number) => semanasDelMes(2027, m).flat().filter((d): d is Dia => d !== null);

test("la semana empieza en lunes y siempre hay 6 filas", () => {
  const sep = semanasDelMes(2027, 9);
  assert.equal(sep.length, 6);
  assert.equal(sep[0][2]?.d, 1); // 1 de septiembre de 2027 es miércoles
  assert.equal(sep[0][1], null);
});

test("el 15 de septiembre es el 11.º día hábil", () => {
  assert.equal(dias(9).find((d) => d.d === 15)?.habil, 11);
});

test("los festivos de agosto a octubre tienen nombre", () => {
  const lista = [8, 9, 10].flatMap((m) => dias(m).filter((d) => d.festivo).map((d) => `${m}-${d.d} ${d.festivo}`));
  assert.deepEqual(lista, ["8-7 Batalla de Boyacá", "8-16 Asunción de la Virgen", "10-18 Día de la Raza"]);
});
