import { timeline } from "@/lib/timeline";

/** The line fills as you read down and lights each year's dot as it gets there (.gn-story in globals.css). */
export function CompanyTimeline() {
  return (
    <div className="gn-story relative pl-8">
      <div className="absolute inset-y-0 left-0 w-px bg-glass-border">
        <div className="gn-story-line h-full origin-top bg-lime/70" />
      </div>
      <ol className="space-y-10 sm:space-y-12">
        {timeline.map((milestone) => (
          <li key={milestone.year} className="relative">
            <span className="gn-story-dot absolute -left-[calc(2rem+4.5px)] top-1.5 h-[10px] w-[10px] rounded-full bg-lime" />
            <p className="font-display text-sm tabular-nums text-lime">{milestone.year}</p>
            <p className="mt-1.5 font-display text-xl text-fog sm:text-2xl">{milestone.title}</p>
            <p className="mt-2 max-w-prose text-base leading-relaxed text-fog-dim">
              {milestone.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
