type Props = {
  valor: string;
  previos: string[]; // valores que pasan antes de detenerse, del más lejano al más cercano
  className: string;
};

// Una rueda del fechador. Si hay valores previos, gira hasta el valor final al montarse.
export function Rueda({ valor, previos, className }: Props) {
  return (
    <div className={`h-14 overflow-hidden leading-[3.5rem] ${className}`}>
      <div className={`relative ${previos.length ? "motion-safe:animate-rueda" : ""}`}>
        <div className="absolute inset-x-0 bottom-full">
          {previos.map((previo) => (
            <div key={previo}>{previo}</div>
          ))}
        </div>
        <div>{valor}</div>
      </div>
    </div>
  );
}
