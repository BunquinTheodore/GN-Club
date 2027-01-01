import Image from "next/image";
import { team } from "@/lib/team";
import { site } from "@/lib/site";
import { PillLink, PlusMark } from "@/components/marks";
import { Reveal } from "@/components/motion";

export function Team() {
  return (
    <section className="px-2.5 pt-24 sm:px-3 md:pt-32">
      <div className="grid gap-10 rounded-panel bg-card p-6 md:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:p-14">
        <div className="relative flex flex-col">
          <Reveal>
            <p className="text-lg font-semibold tracking-tight">
              GN Club
            </p>
            <h2 className="mt-6 text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1.0] tracking-[-0.035em]">
              The faces <span className="text-sub">behind the productions.</span>
            </h2>
          </Reveal>
          <PlusMark className="bottom-6 left-6 hidden md:block" />
          <PlusMark className="bottom-6 left-1/2 hidden md:block" />
          <Reveal delay={0.1} className="mt-auto pt-12">
            <p className="max-w-md text-[15px] leading-relaxed text-sub">
              We believe great productions come from collaboration. That&apos;s why we work closely with each other
              and with you to make sure every event meets your goals and exceeds expectations.
            </p>
          </Reveal>
        </div>

        {/* 5 members + a CTA tile fill a clean 3-col grid (2 cols on mobile). */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.06}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-card bg-ink-soft">
                {member.photo ? (
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                    className="photo-mono object-cover transition-all duration-700 ease-out group-hover:grayscale-0"
                  />
                ) : (
                  <span className="absolute inset-0 grid place-items-center text-5xl font-semibold text-white/20">
                    {member.initials}
                  </span>
                )}
                <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/80 via-transparent to-ink/80" />
                <span className="absolute right-3 top-3 max-w-[80%] text-right text-[11px] font-medium leading-tight text-white/90">
                  {member.role}
                  <br />
                  <span className="text-white/60">at GN Club</span>
                </span>
                <span className="absolute bottom-3.5 left-3.5 text-base font-medium leading-tight tracking-tight text-white md:text-lg">
                  {member.name.split(" ")[0]}
                  <br />
                  {member.name.split(" ").slice(1).join(" ")}
                </span>
              </div>
            </Reveal>
          ))}

          {/* CTA tile completes the grid. */}
          <Reveal delay={team.length * 0.06}>
            <div className="relative flex h-full flex-col gap-3 sm:aspect-[4/5] lg:aspect-auto xl:aspect-[4/5] justify-between overflow-hidden rounded-card bg-ink p-4 md:p-5">
              <PlusMark dark className="left-3.5 top-3.5" />
              <p className="mt-10 text-right text-[11px] font-medium leading-tight text-white/60">
                If you&apos;re ready to create and collaborate, we&apos;d love to hear from you.
              </p>
              <div>
                <p className="text-base font-medium leading-tight tracking-tight text-white md:text-lg">
                  Join
                  <br />
                  the club
                </p>
                <PillLink
                  href={`mailto:${site.contact.email}`}
                  dark
                  className="mt-4 h-9 pl-4 text-[13px]"
                >
                  Get in touch
                </PillLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
