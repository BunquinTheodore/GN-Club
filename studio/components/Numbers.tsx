import { services } from "@/lib/services";

/** Owner-confirmed figures, plus the number of services listed on this page. */
const figures = [
  { value: "4", label: "years running" },
  { value: "7", label: "countries" },
  { value: String(services.length), label: "services, one team" },
];

export function Numbers() {
  return (
    <section aria-label="GN Club in numbers" className="bg-cyan px-4 py-16 text-black md:px-8 md:py-24">
      <ul className="grid gap-10 sm:grid-cols-3">
        {figures.map((figure) => (
          <li key={figure.label}>
            <p className="display text-[clamp(9rem,26vw,24rem)] sm:text-[clamp(7rem,24vw,24rem)]">{figure.value}</p>
            <p className="text-xl font-extrabold md:text-3xl">{figure.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
