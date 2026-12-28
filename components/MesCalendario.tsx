import { DiaCalendario } from "@/components/DiaCalendario";
import { DIAS, MESES, semanasDelMes } from "@/lib/calendario";
import type { Plazo } from "@/lib/plazos";

type Props = {
  anio: number;
  mes: number;
  plazo: Plazo | null; // solo en el mes de la fecha límite
};

const SEMANA = [1, 2, 3, 4, 5, 6, 0].map((i) => DIAS[i]);

export function MesCalendario({ anio, mes, plazo }: Props) {
  const semanas = semanasDelMes(anio, mes).filter((semana) => semana.some(Boolean));
  const conFestivo = semanas.flat().filter((dia) => dia?.festivo);
  const nombre = MESES[mes - 1];

  return (
    <div>
      <h2 className="text-xl font-bold">
        {nombre.charAt(0).toUpperCase() + nombre.slice(1)}
      </h2>
      <p className="mt-1 text-tenue tabular-nums">
        {plazo ? `Tu fecha es el ${plazo.habil}.º día hábil del mes.` : "Se cuentan solo los días hábiles."}
      </p>
      <table className="mt-3 w-full table-fixed border-separate border-spacing-x-0 border-spacing-y-1 text-center tabular-nums">
        <caption className="sr-only">
          {nombre} de {anio}
        </caption>
        <thead>
          <tr>
            {SEMANA.map((dia) => (
              <th key={dia} scope="col" className="pb-1 text-sm font-semibold text-verde">
                <span aria-hidden="true">{dia.slice(0, 2)}</span>
                <span className="sr-only">{dia}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {semanas.map((semana, i) => (
            <tr key={i}>
              {semana.map((dia, j) => (
                <td key={j} className="p-0">
                  {dia && (
                    <DiaCalendario
                      dia={dia}
                      sellado={dia.d === plazo?.fecha.d}
                      contado={plazo !== null && dia.habil !== null && dia.habil < plazo.habil}
                    />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {conFestivo.length > 0 && (
        <ul className="mt-2 text-sm text-festivo">
          {conFestivo.map(
            (dia) =>
              dia && (
                <li key={dia.d}>
                  {dia.d}, festivo: {dia.festivo}
                </li>
              ),
          )}
        </ul>
      )}
    </div>
  );
}
