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
    ? "Fecha límite para declarar"
    : digitosEscritos === 1
      ? "Falta el segundo dígito."
      : "Escribe los dos dígitos arriba.";

  return (
    <div
      className={`-rotate-2 rounded-lg border-4 border-double px-3 py-3 text-center ${
        plazo ? "border-sello text-sello motion-safe:animate-sellar" : "border-tenue text-tenue"
      }`}
    >
      <div aria-hidden="true" className="tabular-nums">
        <p className="h-7 text-lg font-semibold">{fecha ? DIAS[diaSemana(fecha)] : "---"}</p>
        <div className="grid grid-cols-[1fr_2.4fr_1.3fr] divide-x-2 divide-current border-y-2 border-current">
          <Rueda
            valor={fecha ? String(fecha.d) : "--"}
            previos={fecha ? VUELTAS.map((n) => String(((fecha.d - n + 30) % 31) + 1)) : []}
            className="text-4xl font-bold"
          />
          <Rueda
            valor={fecha ? MESES[fecha.m - 1] : "---"}
            previos={fecha ? VUELTAS.map((n) => MESES[(fecha.m - 1 - n + 12) % 12]) : []}
            className="text-2xl font-bold max-[359px]:text-xl"
          />
          <Rueda
            valor={String(anio)}
            previos={fecha ? VUELTAS.map((n) => String(anio - n)) : []}
            className="text-2xl font-bold"
          />
        </div>
      </div>
      <p className="mt-2 text-sm font-medium">{linea}</p>
    </div>
  );
}
