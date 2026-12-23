"use client";

import { team } from "@/lib/team";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

/**
 * Renders `initials` as a gradient avatar until real headshots are ready —
 * once photos exist, add an <AvatarImage src={member.photoUrl} /> here and
 * AvatarFallback stays as the loading/no-photo fallback automatically.
 */

// Short one-line bios for the hover/focus reveal — none written yet for the
// current roster in lib/team.ts, so every card falls back to the generic
// line below until real bios land.
const bios: Record<string, string> = {};

export function TeamGrid() {
  return (
    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
      {team.map((member) => (
        <HoverCard key={member.name}>
          <HoverCardTrigger
            delay={120}
            closeDelay={80}
            render={
              <button
                type="button"
                className="group flex w-full flex-col items-center rounded-xl text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:items-start sm:text-left"
              />
            }
          >
            <Avatar className="size-16 border border-glass-border bg-ink-raised transition-colors duration-200 after:hidden group-hover:border-lime/50 group-focus-visible:border-lime/50">
              {member.photo && <AvatarImage src={member.photo} alt="" />}
              <AvatarFallback className="font-display text-lg text-lime">
                {member.initials}
              </AvatarFallback>
            </Avatar>
            <p className="mt-3 text-sm font-medium text-fog">{member.name}</p>
            <p className="text-xs text-fog-dim">{member.role}</p>
          </HoverCardTrigger>
          <HoverCardContent
            className="glass-panel w-64 rounded-2xl p-4 text-fog ring-0 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.55)]"
            sideOffset={10}
          >
            <p className="font-display text-sm tracking-tight text-fog">{member.name}</p>
            <p className="mt-0.5 text-xs text-lime">{member.role}</p>
            <p className="mt-2 text-xs leading-relaxed text-fog-dim">
              {bios[member.name] ?? "More on this GN Club team member soon."}
            </p>
          </HoverCardContent>
        </HoverCard>
      ))}
    </div>
  );
}
