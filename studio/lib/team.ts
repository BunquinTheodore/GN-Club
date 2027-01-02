export type TeamMember = {
  name: string;
  role: string;
  /** Cut-out portrait with a transparent background. */
  photo: string;
  width: number;
  height: number;
};

export const team: TeamMember[] = [
  { name: "Carl Harvey Derez", role: "Founder and Executive Producer", photo: "/images/crew/carl-harvey-derez.webp", width: 820, height: 664 },
  { name: "Mark Denzel Delgado", role: "Head of Production", photo: "/images/crew/mark-denzel-delgado.webp", width: 820, height: 701 },
  { name: "Jops Santos", role: "Technical Director", photo: "/images/crew/jops-santos.webp", width: 820, height: 720 },
];
