import { test } from "node:test";
import assert from "node:assert/strict";
import { esDigitos, limpiarDigitos } from "./digitos.ts";

test("acepta exactamente dos dígitos", () => {
  for (const ok of ["00", "05", "47", "99"]) assert.equal(esDigitos(ok), true, ok);
  for (const mal of ["", "5", "123", "4a", " 47", "47\n", "-1", "4.", "٤٧"]) assert.equal(esDigitos(mal), false, mal);
});

test("filtra lo que no sea dígito y deja dos", () => {
  assert.equal(limpiarDigitos("4a7"), "47");
  assert.equal(limpiarDigitos("-5"), "5");
  assert.equal(limpiarDigitos("123"), "23");
  assert.equal(limpiarDigitos("abc"), "");
});

test("cédula o NIT completo: usa los dos últimos dígitos, sin el de verificación", () => {
  assert.equal(limpiarDigitos("1.234.567.847"), "47");
  assert.equal(limpiarDigitos("900123456-7"), "56");
  assert.equal(limpiarDigitos("473"), "73"); // seguir escribiendo corre los dígitos
});
