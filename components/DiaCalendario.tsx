import type { Dia } from "@/lib/calendario";

type Props = {
  dia: Dia;
  sellado: boolean;
  contado: boolean; // día hábil que entra en la cuenta hasta la fecha límite
};

export function DiaCalendario({ dia, sellado, contado }: Props) {
  const tono = sellado
    ? "-rotate-3 scale-110 rounded-md bg-sello text-white"
    : contado
      ? "bg-sello-claro text-sello"
      : dia.festivo
        ? "text-festivo"
        : "text-tenue";

  return (
    <div className={`flex h-11 flex-col items-center justify-center leading-tight ${tono}`}>
      <span
        className={`${sellado || contado ? "font-bold" : "font-medium"} ${dia.festivo ? "underline underline-offset-2" : ""}`}
      >
        {dia.d}
      </span>
      {(contado || sellado) && (
        <span className="text-xs">
          {dia.habil}.º<span className="sr-only"> día hábil</span>
        </span>
      )}
      {dia.festivo && <span className="sr-only">, festivo: {dia.festivo}</span>}
      {sellado && <span className="sr-only">, tu fecha límite</span>}
    </div>
  );
}
