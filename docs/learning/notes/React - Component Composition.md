---
tags:
  - frontend/react
---

## Ορισμός

Η σύνθεση χτίζει μια οθόνη συνδυάζοντας μικρότερα components.

## Με απλά λόγια

Η σελίδα διαλέγει τι μπαίνει σε κάθε ενότητα. Το κοινό περίβλημα αναλαμβάνει την εμφάνιση.

## Παράδειγμα

```tsx
// Το Section παίρνει το περιεχόμενο από τον καλούντα.
import type { ReactNode } from "react";

function Section({ children }: { children: ReactNode }) {
  return <section>{children}</section>;
}
const overview = <Section><p>Περιγραφή</p></Section>;
```

Το Section δέχεται children. Το περιεχόμενο αποφασίζεται εκεί όπου γράφω το JSX της σελίδας.

## Τι ανήκει στο περίβλημα

Ο τίτλος, το περιθώριο και η μορφή της ενότητας επαναλαμβάνονται. Οι στόχοι και η περιγραφή είναι διαφορετικά παιδιά. Αν αύριο βάλω διάγραμμα σε ProjectSection, μπορώ να αλλάξω μόνο τη χρήση του component.

## Συνηθισμένα λάθη

> [!WARNING]
> Αν βάλω όλη τη λογική μιας συγκεκριμένης ενότητας μέσα στο κοινό Section, η επαναχρησιμοποίηση δυσκολεύει.

## Εφαρμογή στο Portfolio

Η σελίδα συνδυάζει ProjectHero, ProjectMetadata και ProjectSection. Μέσα σε ProjectSection περνά ProjectOverview ή ProjectProblemGoals.

- [Κώδικας Portfolio — app/works/[slug]/page.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/app/works/%5Bslug%5D/page.tsx#L38-L59)

## Πηγές

- [React — passing jsx as children](https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children)

## Σχετικές γνώσεις

- **Σχετική έννοια.** [[Software Engineering - Separation of Concerns]]. Η σελίδα αποφασίζει τι δείχνει και το περίβλημα κρατά την κοινή παρουσίαση.
