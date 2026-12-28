import type { Dia } from "@/lib/calendario";

type Props = {
  dia: Dia;
  sellado: boolean;
};

export function DiaCalendario({ dia, sellado }: Props) {
  const tono = sellado
    ? "-rotate-2 rounded-md bg-sello text-white"
    : dia.festivo
      ? "text-festivo"
      : dia.finDeSemana
        ? "text-tenue"
        : "";

  return (
    <div className={`mx-auto flex h-11 max-w-11 flex-col items-center justify-center leading-tight ${tono}`}>
      <span className={`${sellado ? "font-bold" : "font-medium"} ${dia.festivo ? "underline underline-offset-2" : ""}`}>
        {dia.d}
      </span>
      {dia.habil !== null && (
        <span className={`text-xs ${sellado ? "" : "text-tenue"}`}>
          {dia.habil}.º<span className="sr-only"> día hábil</span>
        </span>
      )}
      {dia.festivo && <span className="sr-only">, festivo: {dia.festivo}</span>}
      {sellado && <span className="sr-only">, tu fecha límite</span>}
    </div>
  );
}
