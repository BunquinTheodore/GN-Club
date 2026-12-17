export type TeamMember = {
  name: string;
  role: string;
  initials: string;
  photo?: string;
};

/**
 * Roles are placeholder titles carried over from the previous roster until
 * real ones are confirmed — swap in real titles and (ideally) headshots
 * once available. TeamGrid renders `initials` as an avatar until then.
 */
export const team: TeamMember[] = [
  { name: "Carl Harvey Derez", role: "Founder & Executive Producer", initials: "CD", photo: "/images/team/carl-derez.webp" },
  { name: "Mark Denzel Delgado", role: "Head of Production", initials: "MD", photo: "/images/team/mark-delgado.webp" },
  { name: "Jops Santos", role: "Technical Director", initials: "JS", photo: "/images/team/jops-santos.webp" },
  { name: "Ericka Meldane", role: "Client Partnerships", initials: "EM", photo: "/images/team/ericka-meldane.webp" },
  { name: "Kim Joshua Delos Reyes", role: "Creative Director", initials: "KD", photo: "/images/team/kim-delos-reyes.webp" },
];
