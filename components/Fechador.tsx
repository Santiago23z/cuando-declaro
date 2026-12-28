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
    <>
      <div className="relative">
        {/* El verde termina a media colilla: el papel queda montado sobre los dos fondos. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 bottom-28 bg-verde lg:bottom-20" />
        <div className="relative mx-auto grid w-full max-w-md gap-7 px-5 pt-8 lg:max-w-6xl lg:grid-cols-[minmax(0,1fr)_29rem] lg:items-center lg:gap-16 lg:px-8 lg:pt-12">
          <div className="flex flex-col gap-6 lg:gap-10 lg:pb-20">
            <h1 className="text-4xl leading-[1.05] font-bold tracking-tight text-balance text-white lg:text-6xl">
              ¿Cuándo declaro renta en 2027?
            </h1>
            <CampoDigitos valor={digitos} onCambio={setDigitos} />
          </div>
          <div className="drop-shadow-[0_14px_18px_rgb(16_50_35/0.28)]">
            <div className="colilla bg-white px-4 pt-7 pb-9 lg:px-8 lg:pt-10 lg:pb-12">
              <Sello key={digitos} plazo={plazo} digitosEscritos={digitos.length} anio={ANIO} />
              <AccionCalendario plazo={plazo} digitos={digitos} />
            </div>
          </div>
          <p aria-live="polite" className="sr-only">
            {anuncio}
          </p>
        </div>
      </div>
      <section
        aria-label="Calendario de vencimientos"
        className="mx-auto grid w-full max-w-md gap-8 px-5 pt-10 pb-6 lg:max-w-6xl lg:grid-cols-3 lg:gap-12 lg:px-8 lg:pt-12"
      >
        {MESES_PLAZO.map((mes) => (
          <div key={mes} className={mes === mesVisible ? "" : "hidden lg:block"}>
            <MesCalendario anio={ANIO} mes={mes} plazo={plazo?.mes === mes ? plazo : null} />
          </div>
        ))}
      </section>
    </>
  );
}
