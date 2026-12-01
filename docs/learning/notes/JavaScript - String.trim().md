---
tags:
  - programming/javascript/strings
---

## Με απλά λόγια

Η trim αφαιρεί whitespace από την αρχή και το τέλος ενός string.

Θέλω να κρατήσω τον τίτλο όπως γράφτηκε, χωρίς τα τυχαία κενά στα άκρα.

## Παράδειγμα

```js
// Ελέγχω τι μένει μετά την αφαίρεση των κενών.
console.log("  Μαθαίνω TypeScript  ".trim()); // "Μαθαίνω TypeScript"
console.log(" \n ".trim() === ""); // true
```

Η μέθοδος επιστρέφει νέο string και διατηρεί τα εσωτερικά κενά.

## Έλεγχος και τελική τιμή

Για `"   "`, το `length` είναι 3 και το `trim().length` είναι 0. Γι’ αυτό ελέγχω το καθαρισμένο κείμενο πριν το δεχτώ ως τίτλο. Στο Portfolio ο περιορισμός των 200 εφαρμόζεται στο αρχικό string, ενώ η τιμή που εμφανίζεται προκύπτει από trim.

## Συνηθισμένα λάθη

> [!WARNING]
> Πρώτα επιβεβαιώνω ότι έχω string. Έπειτα ελέγχω το αποτέλεσμα για κενό κείμενο.

## Εφαρμογή στο Portfolio

Η toSummary επιστρέφει το slug ως τίτλο όταν το Frontmatter δεν έχει αποδεκτό τίτλο. Το όριο μήκους ελέγχεται στην αρχική τιμή.

- [Κώδικας Portfolio — lib/essays.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essays.ts#L72-L89)

## Πηγές

- [ECMAScript — string.prototype.trim](https://tc39.es/ecma262/multipage/text-processing.html#sec-string.prototype.trim)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[JavaScript - Conditional (Ternary) Operator]]. Ο κατάλογος επιλέγει ανάμεσα στον καθαρισμένο τίτλο και στο slug.
