export type Stat = {
  value: string;
  label: string;
};

/**
 * Years and countries come from GN Club. Events and brand partners are still placeholders.
 */
export const stats: Stat[] = [
  { value: "150+", label: "Events produced" },
  { value: "40+", label: "Brand partners" },
  { value: "4", label: "Years running" },
  { value: "7", label: "Countries covered" },
];
