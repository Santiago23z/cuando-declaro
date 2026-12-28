# Day 3/30: ¿Cuándo declaro?

*Type the last two digits of your Colombian ID and get your 2027 income tax deadline, plus a calendar reminder.*

Demo: https://cuando-declaro.vercel.app

## The problem

In Colombia, the last day to file your income tax return depends on the last two digits of your ID number (cédula or NIT). That makes 50 different deadlines between August and October. This app answers with one date instead of a table.

## Features

- Type two digits and see your deadline. No sign-up.
- Paste a full ID number and it keeps the last two digits, dropping the check digit after the hyphen.
- Add the date to your calendar as an all-day event with a reminder 7 days before.
- See the count: the calendar shades each business day up to your deadline and marks public holidays.

It covers individuals filing for tax year 2026. It doesn't tell you whether you have to file.

## How the date is calculated

The rule (Decree 2229 of 2023) sets each deadline as a business day of the month, not as a fixed date. IDs ending in 47 and 48, for example, are due on the 11th business day of September.

- `lib/festivos.ts` computes Colombian public holidays, including the ones moved to Monday and the ones that depend on Easter.
- `lib/plazos.ts` maps the two digits to a business day and turns it into a date.
- `lib/ics.ts` writes the calendar event (RFC 5545).

The tests check that the same rule gives the first and last deadlines of the official 2024 and 2025 calendars.

## Design

The screen is based on the office date stamp: when you type the second digit, the day, month and year roll into place and the date is stamped in violet ink on a paper slip. The stamp texture is an inline SVG mask, and the animation is skipped when the device asks for reduced motion. The font is Instrument Sans (OFL license in `app/fonts`).

## Stack

Next.js 16, React 19, TypeScript and Tailwind CSS 4. No other runtime dependencies.

## Running it

```bash
npm install
npm run dev
npm test
```

**Disclaimer:** this is not tax advice. Confirm your date at [dian.gov.co](https://www.dian.gov.co) before filing.

Built with Claude Code as support.

---

# Día 3/30: ¿Cuándo declaro?

*Escribe los dos últimos dígitos de tu cédula o NIT y mira tu fecha límite para declarar renta en 2027, con recordatorio para el calendario.*

## El problema

En Colombia, el último día para declarar renta depende de los dos últimos dígitos de la cédula o el NIT. Son 50 fechas distintas entre agosto y octubre. Esta app responde con una sola fecha en vez de una tabla.

## Qué hace

- Escribes dos dígitos y ves tu fecha límite, sin registro.
- Si pegas el número completo, usa los dos últimos dígitos y descarta el de verificación que va después del guion.
- Agregas la fecha a tu calendario, con aviso 7 días antes.
- Ves la cuenta: el calendario sombrea cada día hábil hasta tu fecha y marca los festivos.

Es para personas naturales, año gravable 2026. No dice si estás obligado a declarar.

## Cómo se calcula la fecha

La regla (Decreto 2229 de 2023) fija cada plazo como un día hábil del mes, no como una fecha. Por ejemplo, los terminados en 47 y 48 vencen el día hábil número 11 de septiembre. La app calcula los festivos colombianos, cuenta los días hábiles y obtiene la fecha.

Los tests comprueban que esa regla da la primera y la última fecha de los calendarios oficiales de 2024 y 2025.

## Diseño

La pantalla parte del sello fechador de oficina: al escribir el segundo dígito, las ruedas de día, mes y año giran, y la fecha queda sellada en tinta violeta sobre un papel.

**Aviso:** esto no es asesoría tributaria. Confirma tu fecha en [dian.gov.co](https://www.dian.gov.co) antes de presentar.

Hecho con Claude Code como apoyo.
