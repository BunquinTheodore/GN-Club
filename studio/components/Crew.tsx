import Image from "next/image";
import { clients } from "@/lib/clients";
import { getMedia } from "@/lib/media";
import { team } from "@/lib/team";

const tilts = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2"];

export function Brands() {
  return (
    <section aria-labelledby="brands" className="bg-sun px-4 py-16 text-black md:px-8 md:py-24">
      <h2 id="brands" className="display text-[clamp(2.4rem,7vw,6rem)]">
        seen with
      </h2>
      <ul className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
        {clients.map((client) => (
          <li key={client.name} className="display text-[clamp(1.8rem,4.5vw,4rem)] !normal-case">
            {client.name}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Crew() {
  return (
    <section id="team" className="bg-lime px-4 py-16 text-black md:px-8 md:py-24">
      <h2 className="display text-[clamp(3rem,11vw,11rem)]">the crew</h2>
      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8 lg:grid-cols-5 lg:gap-5">
        {team.map((member, i) => (
          <li
            key={member.name}
            className={`rounded-3xl bg-black p-2 text-white transition-transform duration-300 hover:-translate-y-3 hover:rotate-0 ${tilts[i % tilts.length]}`}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src={member.photo ?? getMedia("about.team")}
                alt={member.name}
                fill
                sizes="(max-width: 768px) 50vw, 20vw"
                className="object-cover"
              />
            </div>
            <p className="px-2 pt-3 text-lg font-extrabold leading-tight">{member.name}</p>
            <p className="px-2 pb-2 text-sm text-lime">{member.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
