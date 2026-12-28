import { Fechador } from "@/components/Fechador";

const ANCHO = "mx-auto w-full max-w-md px-4 lg:max-w-6xl lg:px-8";

export default function Page() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-verde text-white">
        <div className={`${ANCHO} py-4 lg:py-6`}>
          <h1 className="text-2xl font-bold text-balance lg:text-3xl">¿Cuándo declaro renta en 2027?</h1>
        </div>
      </header>
      <main className={`${ANCHO} flex-1 py-6 lg:py-10`}>
        <Fechador />
      </main>
      <footer className="border-t border-verde">
        <p className={`${ANCHO} py-4 text-sm text-tenue`}>
          Regla: Decreto 2229 de 2023. Confirma tu fecha en{" "}
          <a href="https://www.dian.gov.co" className="py-3.5 text-verde underline underline-offset-4">
            dian.gov.co
          </a>{" "}
          antes de presentar.
        </p>
      </footer>
    </div>
  );
}
