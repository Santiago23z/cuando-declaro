import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "¿Cuándo declaro renta en 2027?",
  description: "Tu fecha límite para declarar renta en 2027 según los dos últimos dígitos de tu cédula o NIT.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO">
      <body>{children}</body>
    </html>
  );
}
