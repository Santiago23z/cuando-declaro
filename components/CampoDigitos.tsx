import { limpiarDigitos } from "@/lib/digitos";

type Props = {
  valor: string;
  onCambio: (valor: string) => void;
};

export function CampoDigitos({ valor, onCambio }: Props) {
  return (
    <div className="flex items-center justify-between gap-5 text-white lg:justify-start lg:gap-8">
      <div className="min-w-0 lg:max-w-72">
        <label htmlFor="digitos" className="block text-lg leading-snug font-semibold lg:text-2xl">
          Últimos 2 dígitos de tu cédula o NIT
        </label>
        <p id="digitos-ayuda" className="mt-1.5 text-sm text-verde-claro lg:text-base">
          Sin el número que va después del guion
        </p>
      </div>
      <input
        id="digitos"
        type="text"
        inputMode="numeric"
        autoComplete="off"
        aria-describedby="digitos-ayuda"
        value={valor}
        onChange={(e) => onCambio(limpiarDigitos(e.target.value))}
        className="h-24 w-28 shrink-0 rounded-lg bg-white text-center text-6xl font-bold text-tinta tabular-nums caret-sello focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white lg:h-32 lg:w-40 lg:text-8xl"
      />
    </div>
  );
}
