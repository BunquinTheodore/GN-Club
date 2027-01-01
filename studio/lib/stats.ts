export type Stat = {
  value: string;
  label: string;
};

/** Same figures the main site shows. */
export const stats: Stat[] = [
  { value: "150+", label: "Events produced" },
  { value: "40+", label: "Brand partners" },
  { value: "4", label: "Years running" },
  { value: "7", label: "Countries covered" },
];

/** Numbers lifted from real case studies, for the testimonials strip. */
export const proofStats: Stat[] = [
  { value: "6,000+", label: "Roadshow attendees" },
  { value: "20+", label: "Sessions hosted at one expo" },
  { value: "2,400", label: "Peak livestream viewers" },
  { value: "460+", label: "Cities in one global activation" },
];
