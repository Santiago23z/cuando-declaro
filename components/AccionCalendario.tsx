import type { Plazo } from "@/lib/plazos";

type Props = {
  plazo: Plazo | null;
  digitos: string;
};

export function AccionCalendario({ plazo, digitos }: Props) {
  return (
    <div className="mt-7 min-h-28 lg:mt-9">
      {plazo ? (
        <>
          <a
            href={`/calendario/${digitos}`}
            className="flex min-h-14 items-center justify-center rounded-lg bg-sello px-4 text-lg font-semibold text-white transition-colors hover:bg-sello-oscuro active:bg-sello-oscuro"
          >
            Agregar a mi calendario
          </a>
          <p className="mt-3 text-center text-balance text-tenue tabular-nums">
            Te avisa 7 días antes. Es la fecha de los terminados en {plazo.tramo}.
          </p>
        </>
      ) : (
        <p className="text-center text-lg text-balance text-tenue">
          Las fechas van del 10 de agosto al 26 de octubre. Con la tuya lista, la guardas en tu calendario.
        </p>
      )}
    </div>
  );
}
