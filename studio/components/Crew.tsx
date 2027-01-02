import Image from "next/image";
import { clients } from "@/lib/clients";
import { getMedia } from "@/lib/media";
import { team } from "@/lib/team";

export function Brands() {
  return (
    <section aria-labelledby="brands" className="section bg-pink text-black">
      <div className="wrap grid gap-x-6 gap-y-8 lg:grid-cols-12">
        <h2 id="brands" className="t-title lg:col-span-3">
          seen with
        </h2>
        <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 md:gap-y-8 lg:col-span-9">
          {clients.map((client) => (
            <li key={client.name} className="display text-[clamp(1.75rem,3.1vw,3.5rem)] normal-case leading-none">
              {client.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Crew() {
  return (
    <section id="team" className="section bg-sun text-black">
      <div className="wrap">
        <h2 className="t-section">the crew</h2>
        <ul className="strip mt-14 grid gap-y-6 md:mt-20 md:flex md:gap-x-6">
          {team.map((member) => (
            <li key={member.name} className="max-md:flex max-md:items-center max-md:gap-4">
              <div className="relative size-24 shrink-0 overflow-hidden rounded-[20px] md:size-auto md:h-[clamp(11rem,18vw,19rem)]">
                <Image
                  src={member.photo ?? getMedia("about.team")}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 96px, 30vw"
                  className="object-cover"
                />
              </div>
              {/* A fixed width, so the name does not wrap again while its portrait stretches. */}
              <div className="md:mt-4 md:w-[15vw] md:max-w-64">
                <p className="text-lg font-extrabold leading-tight">{member.name}</p>
                <p className="mt-1 font-medium leading-snug">{member.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
