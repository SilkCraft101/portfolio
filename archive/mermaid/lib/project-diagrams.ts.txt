// Περιγράφω την αρχιτεκτονική του Portfolio ανεξάρτητα από τη λογική rendering και την οπτική εμφάνιση.
export const portfolioArchitectureDiagram = `
  flowchart LR
    accTitle: Αρχιτεκτονική του Portfolio
    accDescr: Ο browser επικοινωνεί με την εφαρμογή Next.js, η οποία διαχειρίζεται τα δεδομένα των έργων, την επεξεργασία Markdown και την ανάκτηση περιεχομένου από εξωτερικές υπηρεσίες. Η εφαρμογή δημοσιεύεται μέσω GitHub και Vercel.

    %% Επικοινωνία του επισκέπτη με την εφαρμογή.
    A["Browser"] <--> |HTTP| B

    %% Ομαδοποίηση των βασικών ευθυνών της εφαρμογής.
    subgraph APP ["Portfolio Application"]
      B["Next.js"]
      C["React & Chakra UI"]
      D["Project Data Models"]
      E["Markdown Processing"]

      B --> C
      B --> D
      B --> E
    end

    %% Εξωτερικές υπηρεσίες περιεχομένου.
    subgraph SERVICES ["External Services"]
      F[("Vercel Blob")]
      G["Cloudinary"]
      H["BandLab"]
    end

    B <-->|Markdown Content| F
    B <-->|Image Metadata| G
    A -->|Image Requests| G
    A <-->|Embedded Player| H

  %% Υποδομή ανάπτυξης και δημοσίευσης.
    subgraph DEPLOYMENT ["Development & Deployment"]
      I["GitHub"]
      J["Vercel"]

      I -->|Deployment| J
    end

    J -.->|Hosting| B
`;
