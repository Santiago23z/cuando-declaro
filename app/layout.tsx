import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const instrument = localFont({
  src: "./fonts/InstrumentSans.woff2",
  weight: "400 700",
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "¿Cuándo declaro renta en 2027?",
  description: "Tu fecha límite para declarar renta en 2027 según los dos últimos dígitos de tu cédula o NIT.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={instrument.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
