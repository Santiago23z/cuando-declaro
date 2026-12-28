import { MESES } from "@/lib/calendario";
import type { Plazo } from "@/lib/plazos";

type Props = {
  plazo: Plazo | null;
  digitos: string;
};

export function AccionCalendario({ plazo, digitos }: Props) {
  return (
    <div className="min-h-36">
      {plazo ? (
        <>
          <p className="min-h-12 tabular-nums">
            Terminados en {plazo.tramo}: {plazo.habil}.º día hábil de {MESES[plazo.mes - 1]}
          </p>
          <a
            href={`/calendario/${digitos}`}
            className="mt-3 flex min-h-12 items-center justify-center rounded-md bg-sello px-4 text-lg font-semibold text-white"
          >
            Agregar a mi calendario
          </a>
          <p className="mt-2 text-center text-sm text-tenue">Te avisa 7 días antes.</p>
        </>
      ) : (
        <div className="space-y-3 text-tenue">
          <p>Cada par de dígitos tiene su propio día hábil, entre agosto y octubre de 2027.</p>
          <p>Con tu fecha lista podrás guardarla en tu calendario, con un aviso 7 días antes.</p>
        </div>
      )}
    </div>
  );
}
