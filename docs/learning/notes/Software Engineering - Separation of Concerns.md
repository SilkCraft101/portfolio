---
tags:
  - engineering/design-principles
---

## Με απλά λόγια

Ο διαχωρισμός ευθυνών δίνει σε κάθε μέρος έναν σαφή λόγο να αλλάξει.

Η ανάγνωση Markdown και η παρουσίαση του δοκιμίου είναι δύο χωριστές δουλειές.

## Παράδειγμα

```js
const { data, content } = parseEssay(markdown);
// Ο parser επιστρέφει δεδομένα. Η σελίδα επιλέγει πώς τα εμφανίζει.
```

Αν αλλάξει η εμφάνιση, κοιτάζω τη σελίδα. Αν αλλάξουν οι κανόνες του Frontmatter, κοιτάζω τον parser.

## Πού κάνω κάθε αλλαγή

Αν αλλάξει η επιτρεπόμενη μορφή Frontmatter, η πρώτη αλλαγή ανήκει στην parseEssay. Αν αλλάξει ο τρόπος που εμφανίζεται ο τίτλος, εξετάζω τη route ή το component. Έτσι μπορώ να δοκιμάσω την αλλαγή parser με string χωρίς να δημιουργήσω σελίδα.

## Συνηθισμένα λάθη

> [!WARNING]
> Ένας χωριστός φάκελος δεν αρκεί αν η ίδια λογική μοιράζεται σε πολλά μέρη και πρέπει να αλλάζει παντού.

## Εφαρμογή στο Portfolio

Η parseEssay ελέγχει και χωρίζει metadata και content. Η route ανάγνωσης και ο κατάλογος χρησιμοποιούν τα δεδομένα σε διαφορετικές προβολές.

- [Κώδικας Portfolio — lib/essay-parser.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-parser.ts#L11-L61)

## Πηγές

- [David L. Parnas — Criteria Used in Decomposing Systems into Modules](https://prl.khoury.northeastern.edu/img/p-tr-1971.pdf#page=30)

## Σχετικές γνώσεις

- **Επέκταση.** [[Software Engineering - Modularity]]. Ο διαχωρισμός ευθύνης γίνεται ορατός στο όριο μεταξύ helper και route.
