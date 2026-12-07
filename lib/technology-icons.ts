import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiChakraui,
  SiVercel,
} from "react-icons/si";

// Αντιστοιχίζω κάθε αναγνωριστικό τεχνολογίας στο αντίστοιχο component εικονιδίου.
export const technologyIcons = {
  nextjs: SiNextdotjs,
  react: SiReact,
  typescript: SiTypescript,
  chakraui: SiChakraui,

  vercel: SiVercel,
};

// Εξάγω τα επιτρεπόμενα κλειδία ώστε το Data Model να δέχεται μόνο αναγνωριστικά διαθέσιμων εικονιδίων.
export type technologyIconKey = keyof typeof technologyIcons;
