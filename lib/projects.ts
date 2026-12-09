// Εισάγω μόνο τον τύπο των επιτρεπόμενων κλειδιών, καθώς το μοντέλο δεδομένων δεν χρειάζεται τα ίδια τα εικονίδια.
import type { ProjectIconKey } from "./project-icons";

import type { technologyIconKey } from "./technology-icons";

// Κοινή δομή δεδομένων για κάθε project.
export type Project = {
  slug: string;
  title: string;
  description: string;
  overview: string;
  problem: string;
  goals: string[];
  features: {
    title: string;
    description: string;

    // Περιορίζω το αναγνωριστικό του εικονιδίου στα διαθέσιμα κλειδιά του αντικειμένου ProjectIcons.
    icon: ProjectIconKey;
  }[];
  architecture: {
    layer: string;
    technologies: string[];
    description: string;
  }[];

  // Ορίζω τις βασικές τεχνολογίες της προεπισκόπησης και περιορίζω τα εικονίδια στα διαθέσιμα αναγνωριστικά.
  technologyHighlights?: {
    name: string;
    role: string;
    icon: technologyIconKey;
  }[];
  challenges: {
    title: string;
    problem: string;
    solution: string;
  }[];
  results: {
    title: string;
    description: string;
  }[];
  // Ενημερωτικές καρτέλες που αφορούν τους περιορισμούς και τα μελλοντικά μου σχέδια.
  limitations?: string[];
  nextSteps?: string[];
  // Ξεχωριστές εικόνες για την κάρτα και την αναλυτική παρουσίαση του έργου.
  thumbnail: string;
  heroImage: { src: string; width: number; height: number };
  // Προαιρετική εικόνα για την ενότητα επισκόπισης του έργου.
  overviewImage?: string;
  technologies: string[];
  status: string;
  startDate: string;
  role: string;
  type: string;
  links: {
    github?: string;
    demo?: string;
    documentation?: string;
  };
};

// Κεντρική πηγή δεδομένων για τις σελίδες /works και /works/[slug].
export const projects: Project[] = [
  {
    slug: "portfolio",
    title: "Προσωπικό Portfolio",
    description:
      "Μια προσωπική διαδικτυακή εφαρμογή για την παρουσίαση των τεχνικών έργων, των δημιουργικών εργασιών και της μαθησιακής μου πορείας.",
    overview:
      "Το Portfolio ξεκίνησε ως project με στόχο την περαιτέρω εξοικείωση μου με την ανάπτυξη διαδικτυακών εφαρμογών. Όμως, σταδιακά εξελίχθηκε σε μια προσωπική πλατφόρμα παρουσίασης τεχνικών έργων, δημιουργικών εργασιών και δοκιμίων, αποτελώντας παράλληλα ένα πεδίο εφαρμογής και εξέλιξης των προγραμματιστικών μου γνώσεων.",
    problem:
      "Η ανάγκη συγκέντρωσης των τεχνικών έργων, των δημιουργικών εργασιών και της μαθησιακής μου πορείας σε μία ενιαία προσωπική πλατφόρμα.",
    goals: [
      "Παρουσίαση τεχνικών έργων με σαφή και κατανοητό τρόπο.",
      "Πρακτική εφαρμογή και εξέλιξη των προγραμματιστικών μου γνώσεων.",
      "Δημοσίευση δοκιμίων και δημιουργικών εργασιών.",
      "Ανάπτυξη μιας επεκτάσιμης και εύκολα συντηρίσιμης εφαρμογής.",
    ],
    features: [
      {
        title: "Dynamic Project Pages",
        description:
          "Παρουσίαση τεχνικών έργων μέσω μιας κοινής δυναμικής διαδρομής.",
        icon: "projects",
      },
      {
        title: "Markdown Publishing",
        description: "Δημοσίευση δοκιμίων μέσω Markdown και Vercel Blob.",
        icon: "markdown",
      },
      {
        title: "Mathematical Rendering",
        description: "Υποστήριξη μαθηματικών εκφράσεων μέσω KaTeX.",
        icon: "mathematics",
      },
      {
        title: "Dynamic Art Gallery",
        description:
          "Ανάκτηση και παρουσίαση έργων ζωγραφικής μέσω Cloudinary.",
        icon: "gallery",
      },
      {
        title: "Music Integration",
        description:
          "Ενσωμάτωση μουσικών δημιουργιών μέσω BandLab (αυτό θα αλλάξει).",
        icon: "music",
      },
      {
        title: "Responsive Design & Color Mode",
        description:
          "Προσαρμοζόμενη διάταξη με υποστήριξη Light και Dark Mode.",
        icon: "responsive",
      },
    ],

    // Ομαδοποιώ τις τεχνολογίες με βάση την ευθύνη τους, ώστε να παρουσιάζω την αρχιτεκτονική με κατανοητό τρόπο.
    architecture: [
      {
        layer: "Presentation",
        technologies: ["React", "Chakra UI", "Emotion"],
        description:
          "Σύνθεση επαναχρησιμοποιήσιμων components και δημιουργία responsive περιβάλλοντος χρήστη.",
      },
      {
        layer: "Application",
        technologies: ["Next.js", "Node.js"],
        description:
          "Διαχείριση διαδρομών, ανάκτηση δεδομένων στον server και rendering των σελίδων.",
      },
      {
        layer: "Data & Content",
        technologies: ["TypeScript Data Models", "Markdown", "YAML"],
        description:
          "Οργάνωση των δεδομένων των έργων, του περιεχομένου και των μεταδεδομένων των δοκιμίων.",
      },
      {
        layer: "Content Processing",
        technologies: [
          "Gray Matter",
          "React Markdown",
          "Remark",
          "Rehype",
          "KaTeX",
        ],
        description:
          "Επεξεργασία μεταδεδομένων, απόδοση Markdown και υποστήριξη μαθηματικών εκφράσεων.",
      },
      {
        layer: "External Services",
        technologies: ["Vercel Blob", "Cloudinary", "BandLab"],
        description:
          "Αποθήκευση δοκιμίων, φιλοξενία εικόνων και ενσωμάτωση μουσικού περιεχομένου.",
      },
      {
        layer: "Development & Deployment",
        technologies: [
          "TypeScript",
          "ESLint",
          "Node.js Test Runner",
          "Git",
          "GitHub",
          "Vercel",
        ],
        description:
          "Έλεγχος τύπων, αυτοματοποιημένοι έλεγχοι, διαχείριση εκδόσεων και δημοσίευση της εφαρμογής.",
      },
    ],

    // Αντιστοιχίζω κάθε τεχνολογία στον ρόλο και στο αντίστοιχο αναγνωριστικό εικονιδίου.
    technologyHighlights: [
      {
        name: "Next.js",
        role: "Routing & Rendering",
        icon: "nextjs",
      },
      {
        name: "React",
        role: "UI Components",
        icon: "react",
      },
      {
        name: "TypeScript",
        role: "Type Safety",
        icon: "typescript",
      },
      {
        name: "Chakra UI",
        role: "Design System",
        icon: "chakraui",
      },

      {
        name: "Vercel",
        role: "Hosting & Deployment",
        icon: "vercel",
      },
    ],

    challenges: [
      {
        title: "Dynamic Content Management",
        problem:
          "Η δημοσίευση νέων δοκιμίων χωρίς τροποποίηση του πηγαίου κώδικα και νέο deployment.",
        solution:
          "Αποθήκευση των Markdown αρχείων στο Vercel Blob και δυναμική ανάκτηση του περιεχομένου.",
      },
      {
        title: "Secure Markdown Parsing",
        problem:
          "Η ασφαλής επεξεργασία των μεταδεδομένων των Markdown αρχείων.",
        solution:
          "Περιορισμός του frontmatter σε YAML και δημιουργία αυτοματοποιημένων ελέγχων για την απόρριψη μη υποστηριζόμενων δηλώσεων.",
      },
      {
        title: "Scalable Project Presentation",
        problem:
          "Η ανάγκη παρουσίασης νέων τεχνικών έργων χωρίς επανάληψη του κώδικα.",
        solution:
          "Δημιουργία κοινού μοντέλου δεδομένων, δυναμικής διαδρομής και επαναχρησιμοποιήσιμων components.",
      },
      {
        title: "Documentation Maintainability",
        problem:
          "Η διαχείριση και επικαιροποίηση ενός υπερβολικά μεγάλου όγκου τεχνικής τεκμηρίωσης.",
        solution:
          "Σταδιακή αναδιοργάνωση της τεκμηρίωσης με έμφαση στην απλότητα, την ακρίβεια και τη συντηρησιμότητα.",
      },
    ],

    // Καταγράφω τους περιορισμούς στην παρούσα κατάσταση του project.
    limitations: [
      "Διαχείριση περιοεχομένου μέσω Markdown και αρχείων, χωρίς CMS.",
      "Εξάρτηση από εξωτερικές υπηρεσίες (Vercel Blob, Cloudinary, BandLab).",
      "Περιορισμένη κάλυψη αυτοματοποιημένων ελέγχων.",
      "Δεν έχει πραγματοποιηθεί πλήρης έλεγχος προσβασιμότητας.",
    ],
    // Καταγράφω τα μελλοντικά σχέδια του project.
    nextSteps: [
      "Υλοποίηση διαγραμμάτων αρχιτεκτονικής με React και SVG.",
      "Δημιουργία διαδραστικού Diagram Viewer.",
      "Προσθήκη Implementation Highlights.",
      "Έλεγχος και βελτίωση προσβασιμότητας.",
    ],

    // Καταγράφω μόνο αποτελέσματα που έχουν επιβεβαιωθεί μέσω τεχνικών ελέγχων και πραγματικής δημοσίευσης.
    results: [
      {
        title: "32/32 Automated Tests",
        description: "Επιτυχής ολοκλήρωση όλων των αυτοματοποιημένων ελέγχων.",
      },
      {
        title: "0 ESLint Errors / Warnings",
        description: "Επιτυχής ολοκλήρωση στατικού ελέγχου κώδικα.",
      },
      {
        title: "Successful Production Build",
        description: "Επιτυχής έλεγχος τύπων και δημιουργία production build.",
      },
      {
        title: "Live Production Deployment",
        description:
          "Επιτυχής δημοσίευση της εφαρμογής μέσω GitHub και Vercel.",
      },
    ],

    thumbnail:
      "https://res.cloudinary.com/vvu8rq88/image/upload/v1796016434/portfolio-preview.png",
    heroImage: {
      src: "https://res.cloudinary.com/vvu8rq88/image/upload/v1796807041/portfolio-hero-v6.png",
      width: 2172,
      height: 724,
    },
    overviewImage:
      "https://res.cloudinary.com/vvu8rq88/image/upload/v1796024188/portfolio-overview.png",
    technologies: ["Next.js", "React", "TypeScript", "Chakra UI"],
    status: "Υπό ανάπτυξη",
    startDate: "30/10/2026",
    role: "Σχεδιασμός και ανάπτυξη",
    type: "Web Application",
    links: {
      github: "https://github.com/SilkCraft101/portfolio",
      demo: "https://silkcraft101.is-a.dev/",
      documentation:
        "https://github.com/SilkCraft101/portfolio/tree/main/docs/code",
    },
  },
];
