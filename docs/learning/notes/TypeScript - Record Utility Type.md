---
tags:
  - programming/typescript
---

## Ορισμός

Το Record<Keys, Type> περιγράφει αντικείμενο με συγκεκριμένα κλειδιά και κοινό τύπο τιμής.

## Με απλά λόγια

Αν τα κλειδιά είναι γνωστά, μπορώ να ζητήσω μία τιμή για κάθε κλειδί.

## Παράδειγμα

```ts
// Το σχήμα χρειάζεται μία ετικέτα για κάθε γνωστή κατηγορία.
type Category = "learning" | "philosophy";
const labels: Record<Category, string> = {
  learning: "Μάθηση", philosophy: "Φιλοσοφία",
};
```

Με finite union χρειάζονται και τα δύο κλειδιά. Με Record<string, unknown> δεν έχω πεπερασμένο κατάλογο κλειδιών.

## Κλειδιά που ξέρω και κλειδιά που θα δω στο runtime

Με `Record<Category, string>` για δύο γνωστές κατηγορίες ο compiler μπορεί να ελέγξει αν λείπει μία ετικέτα. Με `Record<string, unknown>` ένα YAML πεδίο μπορεί να λείπει. Στον κατάλογο ξεκινάω από άγνωστη τιμή και κάνω έλεγχο πριν τη χρησιμοποιήσω.

## Συνηθισμένα λάθη

> [!WARNING]
> Το Record δεν δημιουργεί εγγραφές. Με εξωτερικά metadata ελέγχω την παρουσία και τον τύπο της τιμής.

## Εφαρμογή στο Portfolio

Το ParsedEssay κρατά metadata σε Record<string, unknown>. Η toSummary εξετάζει τι περιέχει κάθε πεδίο πριν το εμφανίσει.

- [Κώδικας Portfolio — lib/essay-parser.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-parser.ts#L4-L9)

## Πηγές

- [TypeScript — recordkeys type](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)

## Σχετικές γνώσεις

- **Επέκταση.** [[TypeScript - Keyof Type Operator]]. Μπορώ να χρησιμοποιήσω τα πραγματικά κλειδιά ενός τύπου ως πεπερασμένο σύνολο του Record.
