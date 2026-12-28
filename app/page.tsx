import { Fechador } from "@/components/Fechador";

export default function Page() {
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="flex-1">
        <Fechador />
      </main>
      <footer className="mx-auto w-full max-w-md px-5 pt-4 pb-8 text-sm text-tenue lg:max-w-6xl lg:px-8">
        Regla: Decreto 2229 de 2023. Confirma tu fecha en{" "}
        <a href="https://www.dian.gov.co" className="py-3.5 font-medium text-verde underline underline-offset-4">
          dian.gov.co
        </a>{" "}
        antes de presentar.
      </footer>
    </div>
  );
}
