---
tags:
  - frontend/chakra-ui
---

## Ορισμός

Το Icon εφαρμόζει Chakra styling σε ένα εικονίδιο.

## Με απλά λόγια

Κρατάω κοινό μέγεθος και χρώμα για τα σύμβολα στα metadata.

## Παράδειγμα

```tsx
import { Icon } from "@chakra-ui/react";
import { LuCalendar } from "react-icons/lu";
const icon = <Icon boxSize="22px" color="accent"><LuCalendar /></Icon>;
```

Το boxSize ελέγχει πλάτος και ύψος. Σε ορισμένες συνθέσεις χρησιμοποιώ asChild για να στοχεύσω το ίδιο το SVG.

## Ποιος ελέγχει το μέγεθος

Στα metadata το SVG έρχεται από React Icons και το Chakra Icon δίνει κοινό μέγεθος και χρώμα. Ελέγχω ότι το σύμβολο συνοδεύει μια ορατή τιμή, όπως συμβαίνει στα metadata. Για αυτόνομο κουμπί αλλάζει η σήμανση που χρειάζεται.

## Συνηθισμένα λάθη

> [!WARNING]
> Για κουμπί μόνο με εικονίδιο χρειάζομαι προσβάσιμο όνομα στο κουμπί. Το Icon δεν αναλαμβάνει αυτή την ενέργεια.

## Εφαρμογή στο Portfolio

Το ProjectMetadata βάζει σταθερά εικονίδια σε Icon wrappers με κοινό μέγεθος και χρώμα.

- [Κώδικας Portfolio — components/project-metadata.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/components/project-metadata.tsx#L30-L43)

## Πηγές

- [Chakra UI — usage](https://chakra-ui.com/docs/components/icon#usage)

## Σχετικές σημειώσεις

- [[React - Icons]]

## Σχετικές γνώσεις

- **Επέκταση.** [[Chakra - Icon Button]]. Το κουμπί χειρίζεται αλληλεπίδραση και χρειάζεται προσβάσιμο όνομα.
