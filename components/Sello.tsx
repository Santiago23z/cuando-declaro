import { Rueda } from "@/components/Rueda";
import { DIAS, MESES } from "@/lib/calendario";
import { diaSemana } from "@/lib/festivos";
import type { Plazo } from "@/lib/plazos";

type Props = {
  plazo: Plazo | null;
  digitosEscritos: number;
  anio: number;
};

const VUELTAS = [3, 2, 1];

export function Sello({ plazo, digitosEscritos, anio }: Props) {
  const fecha = plazo?.fecha;
  const linea = plazo
    ? "Último día para declarar"
    : digitosEscritos === 1
      ? "Falta el segundo dígito"
      : "Escribe tus dos dígitos";

  return (
    <div
      className={`tinta-sello -rotate-3 rounded-xl border-[5px] p-1 ${
        plazo ? "border-sello text-sello motion-safe:animate-sellar" : "border-apagado text-tenue"
      }`}
    >
      <div className={`rounded-md border-2 px-2 pt-2.5 pb-2 lg:px-3 ${plazo ? "border-sello" : "border-apagado"}`}>
        <p className="text-center text-base font-semibold lg:text-lg">{linea}</p>
        <div
          aria-hidden="true"
          className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 border-t-2 border-inherit pt-2 tabular-nums lg:gap-x-5"
        >
          <Rueda
            valor={fecha ? String(fecha.d) : "¿?"}
            previos={fecha ? VUELTAS.map((n) => String(((fecha.d - n + 30) % 31) + 1)) : []}
            className={`h-28 text-center text-8xl leading-28 font-bold tracking-tighter max-[359px]:text-7xl lg:h-36 lg:text-9xl lg:leading-36 ${fecha ? "" : "opacity-20"}`}
          />
          <div className={`min-w-0 font-bold ${fecha ? "" : "opacity-20"}`}>
            <p className="h-7 text-lg leading-7 font-semibold lg:h-9 lg:text-2xl lg:leading-9">
              {fecha ? DIAS[diaSemana(fecha)] : "día"}
            </p>
            <Rueda
              valor={fecha ? MESES[fecha.m - 1] : "mes"}
              previos={fecha ? VUELTAS.map((n) => MESES[(fecha.m - 1 - n + 12) % 12]) : []}
              className="h-9 text-[1.375rem] leading-9 max-[359px]:text-lg lg:h-12 lg:text-3xl lg:leading-12"
            />
            <Rueda
              valor={String(anio)}
              previos={fecha ? VUELTAS.map((n) => String(anio - n)) : []}
              className="h-9 text-[1.375rem] leading-9 max-[359px]:text-lg lg:h-12 lg:text-3xl lg:leading-12"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
