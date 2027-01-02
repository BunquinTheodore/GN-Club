import Image from "next/image";
import { getMedia } from "@/lib/media";

/** Cards that stack on top of one another as the page scrolls. */
const reasons = [
  {
    title: "one team, end to end",
    text: "Strategy, build, staffing, AV, and stream all run in house, with a single point of contact.",
    image: "about.team",
    color: "bg-sun",
  },
  {
    title: "built for tech and web3",
    text: "Formats shaped for communities that live online: tournaments, launches, campus tours.",
    image: "bvb.4",
    color: "bg-cyan",
  },
  {
    title: "straight answers on scope",
    text: "Transparent scoping against your brief and budget. No broker chain, no mystery costs.",
    image: "aster.1",
    color: "bg-lime",
  },
  {
    title: "here and abroad",
    text: "Productions delivered in the Philippines and abroad, across 7 countries.",
    image: "w3ams.1",
    color: "bg-white",
  },
];

export function Why() {
  return (
    <section id="why" className="bg-black px-4 py-16 md:px-8 md:py-24">
      <h2 className="display text-[clamp(3rem,11vw,11rem)]">why gn club</h2>
      <ol className="mt-10 space-y-6">
        {reasons.map((reason, i) => (
          <li
            key={reason.title}
            style={{ top: `${5 + i * 1.25}rem` }}
            className={`grid gap-5 [@media(min-height:640px)]:sticky rounded-3xl p-5 text-black md:min-h-[26rem] md:grid-cols-2 md:gap-10 md:p-8 ${reason.color}`}
          >
            <div className="flex flex-col justify-between gap-5">
              <h3 className="display text-[clamp(2.2rem,5vw,5rem)]">{reason.title}</h3>
              <p className="max-w-md text-lg font-bold leading-snug md:text-2xl">{reason.text}</p>
            </div>
            <div className="relative h-48 overflow-hidden rounded-2xl sm:h-72 md:h-auto">
              <Image src={getMedia(reason.image)} alt="" fill sizes="(max-width: 768px) 100vw, 45vw" className="object-cover" />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
