import { DiaCalendario } from "@/components/DiaCalendario";
import { DIAS, MESES, semanasDelMes } from "@/lib/calendario";
import { diaSemana } from "@/lib/festivos";

type Props = {
  anio: number;
  mes: number;
  diaSellado: number | null;
};

const SEMANA = [1, 2, 3, 4, 5, 6, 0].map((i) => DIAS[i]);

export function MesCalendario({ anio, mes, diaSellado }: Props) {
  const semanas = semanasDelMes(anio, mes).filter((semana) => semana.some(Boolean));
  const conFestivo = semanas.flat().filter((dia) => dia?.festivo);
  const nombre = MESES[mes - 1];

  // Alto reservado para que no salte al pasar de un mes de 6 semanas a uno de 5.
  return (
    <div className="min-h-[27rem]">
      <table className="w-full table-fixed border-collapse text-center tabular-nums">
        <caption className="pb-2 text-left text-lg font-semibold">
          {nombre.charAt(0).toUpperCase() + nombre.slice(1)} de {anio}
        </caption>
        <thead>
          <tr className="border-b-2 border-verde">
            {SEMANA.map((dia) => (
              <th key={dia} scope="col" className="pb-1 text-sm font-medium text-verde">
                <span aria-hidden="true">{dia.slice(0, 2)}</span>
                <span className="sr-only">{dia}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {semanas.map((semana, i) => (
            <tr key={i} className="border-b border-verde/25">
              {semana.map((dia, j) => (
                <td key={j} className="h-12 p-0 align-middle">
                  {dia && <DiaCalendario dia={dia} sellado={dia.d === diaSellado} />}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="mt-2 text-sm">
        {diaSellado !== null && (
          <li className="font-semibold text-sello">{diaSellado}: tu fecha límite</li>
        )}
        {conFestivo.map(
          (dia) =>
            dia && (
              <li key={dia.d} className="text-festivo">
                {dia.d} ({DIAS[diaSemana({ y: anio, m: mes, d: dia.d })]}): {dia.festivo}
              </li>
            ),
        )}
        {conFestivo.length === 0 && <li className="text-tenue">Sin festivos este mes.</li>}
        <li className="text-tenue">El número pequeño cuenta los días hábiles.</li>
      </ul>
    </div>
  );
}
