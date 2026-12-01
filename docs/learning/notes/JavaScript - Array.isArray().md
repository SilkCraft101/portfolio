---
tags:
  - programming/javascript/arrays
---

## Ορισμός

Η Array.isArray ελέγχει αν μια τιμή είναι array.

## Με απλά λόγια

Πριν καλέσω μεθόδους array σε δεδομένα μιας υπηρεσίας, ελέγχω τι πήρα.

## Παράδειγμα

```js
// Δοκιμάζω πραγματικό array και αντικείμενο που μοιάζει με array.
console.log(Array.isArray([])); // true
console.log(Array.isArray({ length: 0 })); // false
```

Ένα αντικείμενο με length μπορεί να μοιάζει με array. Ο έλεγχος εξετάζει την πραγματική μορφή.

## Πρώτα το περίβλημα και μετά τα στοιχεία

Το `Array.isArray([null])` δίνει true. Ο έλεγχος αφορά το εξωτερικό array. Στη gallery μετά το `resources` ελέγχω κάθε ζωγραφιά χωριστά, ώστε να μη φτάσει στο Image μια εγγραφή χωρίς έγκυρες διαστάσεις.

## Συνηθισμένα λάθη

> [!WARNING]
> Το typeof [] επιστρέφει "object". Χρειάζομαι χωριστό έλεγχο για arrays και null.

## Εφαρμογή στο Portfolio

Το Frontmatter πρέπει να είναι αντικείμενο και ο parser απορρίπτει ρητά τα arrays. Η gallery ελέγχει χωριστά ότι το resources είναι array.

- [Κώδικας Portfolio — lib/essay-parser.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-parser.ts#L41-L51)

## Πηγές

- [ECMAScript — array.isarray](https://tc39.es/ecma262/multipage/indexed-collections.html#sec-array.isarray)

## Σχετικές γνώσεις

- **Επέκταση.** [[TypeScript - Type Predicates]]. Με predicate μπορώ να δώσω όνομα στον έλεγχο κάθε ζωγραφιάς και να περιορίσω τον τύπο.
