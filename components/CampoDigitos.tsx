import { limpiarDigitos } from "@/lib/digitos";

type Props = {
  valor: string;
  onCambio: (valor: string) => void;
};

export function CampoDigitos({ valor, onCambio }: Props) {
  return (
    <div>
      <label htmlFor="digitos" className="block text-lg font-semibold text-verde">
        Últimos 2 dígitos de tu cédula o NIT
      </label>
      <p id="digitos-ayuda" className="mt-1 text-sm text-tenue">
        Sin el dígito de verificación (el que va después del guion)
      </p>
      <input
        id="digitos"
        type="text"
        inputMode="numeric"
        autoComplete="off"
        aria-describedby="digitos-ayuda"
        value={valor}
        onChange={(e) => onCambio(limpiarDigitos(e.target.value))}
        className="mt-3 block h-20 w-full rounded-md border-2 border-verde bg-white text-center text-5xl font-semibold tabular-nums"
      />
    </div>
  );
}
