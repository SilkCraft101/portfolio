---
tags:
  - engineering/design-principles
---

## Με απλά λόγια

Η επαναχρησιμοποίηση κρατά την κοινή συμπεριφορά σε ένα μέρος και δίνει τα διαφορετικά στοιχεία ως είσοδο.

Μπορώ να χρησιμοποιήσω το ίδιο περίβλημα για Overview και Goals.

## Παράδειγμα

```tsx
const parts = ["Overview", "Goals"];
const sections = parts.map(title => <Section key={title} title={title} />);
```

Κρατάω τη διαφορά ως prop. Η μορφή που επαναλαμβάνεται ορίζεται στο Section.

## Τι αλλάζει ανά χρήση

Το ProjectSection αλλάζει τίτλο, αριθμό και children. Αν δύο ενότητες έχουν διαφορετικό περιεχόμενο, αυτό δεν με αναγκάζει να προσθέσω δύο ειδικές περιπτώσεις στο component. Δοκιμάζω πρώτα αν το children εκφράζει ήδη τη διαφορά.

## Συνηθισμένα λάθη

> [!WARNING]
> Αν διαφορετικές χρήσεις χρειάζονται συνέχεια νέα flags, εξετάζω ποια κοινά στοιχεία αξίζει να κρατήσω.

## Εφαρμογή στο Portfolio

Το ProjectSection δέχεται τίτλο, αριθμό και children. Η σελίδα έργου επαναλαμβάνει το component με πραγματικά διαφορετικό περιεχόμενο.

- [Κώδικας Portfolio — components/project-section.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/components/project-section.tsx#L8-L47)

## Πηγές

- [React — passing jsx as children](https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[React - Component Composition]]. Το κοινό component δέχεται περιεχόμενο ως JSX από τη σελίδα.
