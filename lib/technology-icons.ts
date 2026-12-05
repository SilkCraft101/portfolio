import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiChakraui,
  SiMermaid,
  SiVercel,
} from "react-icons/si";

// Αντιστοιχίζω κάθε αναγνωριστικό τεχνολογίας στο αντίστοιχο component εικονιδίου.
export const technologyIcons = {
  nextjs: SiNextdotjs,
  react: SiReact,
  typescript: SiTypescript,
  chakraui: SiChakraui,
  mermaid: SiMermaid,
  vercel: SiVercel,
};

// Εξάγω τα επιτρεπόμενα κλειδία ώστε το Data Model να δέχεται μόνο αναγνωριστικά διαθέσιμων εικονιδίων.
export type technologyIconKey = keyof typeof technologyIcons;
