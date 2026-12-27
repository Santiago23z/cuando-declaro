import { test } from "node:test";
import assert from "node:assert/strict";
import { eventoRenta } from "./ics.ts";

test("evento de día completo con alarma una semana antes", () => {
  const ics = eventoRenta({
    fecha: { y: 2027, m: 8, d: 31 },
    tramo: "27 y 28",
    url: "https://example.com/?nit=27",
    ahora: new Date("2026-12-27T12:00:00Z"),
  });
  assert.match(ics, /DTSTART;VALUE=DATE:20270831\r\n/);
  assert.match(ics, /DTEND;VALUE=DATE:20270901\r\n/); // cruza de mes bien
  assert.match(ics, /TRIGGER:-P7D/);
  assert.match(ics, /DTSTAMP:20261227T120000Z/);
  assert.match(ics.replace(/\r\n /g, ""), /terminado en 27 y 28\. Calculado/);
  for (const linea of ics.split("\r\n")) assert.ok(Buffer.byteLength(linea) <= 75, linea);
  assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\n"));
  assert.ok(ics.endsWith("END:VCALENDAR\r\n"));
});
