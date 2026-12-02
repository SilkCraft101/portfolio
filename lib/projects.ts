// Εισάγω μόνο τον τύπο των επιτρεπόμενων κλειδιών, καθώς το μοντέλο δεδομένων δεν χρειάζεται τα ίδια τα εικονίδια.
import type { ProjectIconKey } from "./project-icons";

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
  challenges: {
    title: string;
    problem: string;
    solution: string;
  }[];
  results: {
    title: string;
    description: string;
  }[];
  // Ξεχωριστές εικόνες για την κάρτα και την αναλυτική παρουσίαση του έργου.
  thumbnail: string;
  heroImage: string;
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
    architecture: [
      {
        layer: "Frontend",
        technologies: ["React", "Chakra UI"],
        description:
          "Επαναχρησιμοποιήσιμα components και responsive περιβάλλον χρήστη.",
      },
      {
        layer: "Application",
        technologies: ["Next.js", "TypeScript"],
        description: "Διαχείριση διαδρομών, rendering και έλεγχος τύπων.",
      },
      {
        layer: "Content & Storage",
        technologies: ["Markdown", "Vercel Blob", "Cloudinary"],
        description: "Αποθήκευση, ανάκτηση και παρουσίαση περιεχομένου.",
      },
      {
        layer: "Deployment",
        technologies: ["GitHub", "Vercel"],
        description:
          "Διαχείριση εκδόσεων και αυτματοποιημένη δημοσίευση της εφαρμογής.",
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
          "Δημιουργία κοινού μοντέλου δεδομέων, δυναμικής διαδρομής και επαναχρησιμοποιήσιμων components.",
      },
      {
        title: "Documentation Maintainability",
        problem:
          "Η διαχείριση και επικαιροποίηση ενός υπερβολικά μεγάλου όγκου τεχνικής τεκμηρίωσης.",
        solution:
          "Σταδιακή αναδιοργάνωση της τεκμηρίωσης με έμφαση στην απλότητα, την ακρίβεια και τη συντηρησιμότητα.",
      },
    ],
    results: [
      {
        title: "Reusable Architecture",
        description:
          "Κοινή υποδομή παρουσίασης τεχνικών έργων μέσω δυναμικών διαδρομών και επαναχρησιμοποιήσιμων components.",
      },
      {
        title: "Independent Content Publishing",
        description:
          "Δημοσίευση νέων δοκιμίων χωρίς αλλαγές στον πηγαίο κώδικα και νέο deployment.",
      },
      {
        title: "Automated Testing",
        description:
          "18 αυτοματοποιημένα tests για την επεξεργασία και ανάκτηση των δοκιμίων.",
      },
      {
        title: "Continuous Deployment",
        description:
          "αυτματοποιημένη δημοσίευση της εφαρμογής μέσω GitHub και Vercel.",
      },
    ],
    thumbnail:
      "https://res.cloudinary.com/vvu8rq88/image/upload/v1796016434/portfolio-preview.png",
    heroImage:
      "https://res.cloudinary.com/vvu8rq88/image/upload/v1796015544/portfolio-hero-v1.png",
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
    },
  },
];
