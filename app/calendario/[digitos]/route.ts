import { esDigitos } from "@/lib/digitos";
import { eventoRenta } from "@/lib/ics";
import { plazoRenta } from "@/lib/plazos";

export async function GET(request: Request, { params }: { params: Promise<{ digitos: string }> }) {
  const { digitos } = await params;
  if (!esDigitos(digitos)) return new Response("No encontrado", { status: 404 });

  const { fecha, tramo } = plazoRenta(Number(digitos), 2027);
  // Self-hosted, request.url trae "localhost"; el dominio que usó la persona viene en Host.
  const { protocol, host } = new URL(request.url);
  const origen = `${protocol}//${request.headers.get("host") ?? host}`;
  const ics = eventoRenta({ fecha, tramo, url: origen });

  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="renta-2027.ics"',
    },
  });
}
