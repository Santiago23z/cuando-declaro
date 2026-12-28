"use client";

import { useState } from "react";
import { AccionCalendario } from "@/components/AccionCalendario";
import { CampoDigitos } from "@/components/CampoDigitos";
import { MesCalendario } from "@/components/MesCalendario";
import { Sello } from "@/components/Sello";
import { DIAS, MESES } from "@/lib/calendario";
import { esDigitos } from "@/lib/digitos";
import { diaSemana } from "@/lib/festivos";
import { plazoRenta } from "@/lib/plazos";

const ANIO = 2027;
const MESES_PLAZO = [8, 9, 10];

export function Fechador() {
  const [digitos, setDigitos] = useState("");
  const plazo = esDigitos(digitos) ? plazoRenta(Number(digitos), ANIO) : null;
  // Sin fecha, el celular muestra agosto: el mes en que empiezan los vencimientos.
  const mesVisible = plazo?.mes ?? MESES_PLAZO[0];

  const anuncio = plazo
    ? `Tu fecha límite es el ${DIAS[diaSemana(plazo.fecha)]} ${plazo.fecha.d} de ${MESES[plazo.mes - 1]} de ${ANIO}, para cédulas o NIT terminados en ${plazo.tramo}.`
    : "";

  return (
    <div className="grid gap-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-10">
      <div className="flex flex-col gap-6">
        <CampoDigitos valor={digitos} onCambio={setDigitos} />
        <Sello key={digitos} plazo={plazo} digitosEscritos={digitos.length} anio={ANIO} />
        <p aria-live="polite" className="sr-only">
          {anuncio}
        </p>
        <AccionCalendario plazo={plazo} digitos={digitos} />
      </div>
      <section aria-label="Calendario de vencimientos" className="grid content-start gap-8 lg:grid-cols-3 lg:gap-4">
        {MESES_PLAZO.map((mes) => (
          <div key={mes} className={mes === mesVisible ? "" : "hidden lg:block"}>
            <MesCalendario anio={ANIO} mes={mes} diaSellado={plazo?.mes === mes ? plazo.fecha.d : null} />
          </div>
        ))}
      </section>
    </div>
  );
}
