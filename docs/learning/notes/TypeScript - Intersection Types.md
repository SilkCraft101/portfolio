---
tags:
  - programming/typescript
---

## Ορισμός

Ο τύπος A & B απαιτεί τα χαρακτηριστικά και των δύο τύπων.

## Με απλά λόγια

Κρατάω τα πεδία της περίληψης και προσθέτω το σώμα για τη σελίδα ανάγνωσης.

## Παράδειγμα

```ts
// Προσθέτω το περιεχόμενο στα πεδία της περίληψης.
type Summary = { title: string };
type DocumentData = Summary & { content: string };
const documentData: DocumentData = { title: "Demo", content: "Κείμενο" };
```

Το DocumentData χρειάζεται και title και content. Το & είναι σύνθεση σε επίπεδο τύπων.

## Κοινές και ασύμβατες απαιτήσεις

Διαβάζω το `Summary & Detail` ως απαίτηση να υπάρχουν όλα τα πεδία και των δύο σχημάτων. Αν το ίδιο `id` οριστεί string στο ένα και number στο άλλο, η ιδιότητα πρέπει να ικανοποιεί και τα δύο και καταλήγει `never`. Στο EssayDocument τα επιπλέον πεδία έχουν ξεχωριστά ονόματα.

## Συνηθισμένα λάθη

> [!WARNING]
> Αν ο ίδιος όρος απαιτεί ασύμβατους τύπους για την ίδια ιδιότητα, η κοινή απαίτηση μπορεί να γίνει never.

## Εφαρμογή στο Portfolio

Το EssayDocument συνδυάζει το EssaySummary με category και content.

- [Κώδικας Portfolio — lib/essays.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essays.ts#L20-L37)

## Πηγές

- [TypeScript — intersection types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Software Engineering - Data Modeling]]. Η περίληψη και το πλήρες δοκίμιο μοιράζονται τον ίδιο βασικό τύπο.
