---
tags:
  - programming/javascript/strings
---

## Με απλά λόγια

Η startsWith ελέγχει αν ένα string αρχίζει με συγκεκριμένο κείμενο.

Ελέγχω πρώτα το αναμενόμενο prefix μιας διαδρομής.

## Παράδειγμα

```js
// Κρατάω το slash στο prefix της κατηγορίας.
console.log("essays/learning/notes.md".startsWith("essays/learning/")); // true
console.log("abc".startsWith("b", 1)); // true
```

Η δεύτερη παράμετρος μετακινεί το σημείο από το οποίο αρχίζει ο έλεγχος.

## Το όριο του prefix

Με prefix `"essays/learning/"` το `"essays/learning/topic/intro.md"` περνά τον πρώτο έλεγχο. Μετά την αφαίρεση του prefix μένει `"topic/intro.md"`, οπότε ο ξεχωριστός έλεγχος για slash το απορρίπτει. Βλέπω έτσι ποια υπόθεση καλύπτει κάθε συνθήκη.

## Συνηθισμένα λάθη

> [!WARNING]
> Ο έλεγχος διακρίνει κεφαλαία και πεζά. Ένα σωστό prefix από μόνο του δεν εγγυάται σωστή υπόλοιπη διαδρομή.

## Εφαρμογή στο Portfolio

Η slugFromBlobPathname ελέγχει και την κατάληξη, το βάθος της διαδρομής και το slug.

- [Κώδικας Portfolio — lib/essay-utils.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-utils.ts#L11-L26)

## Πηγές

- [ECMAScript — string.prototype.startswith](https://tc39.es/ecma262/multipage/text-processing.html#sec-string.prototype.startswith)

## Σχετικές σημειώσεις

- [[JavaScript - String.endsWith()]]

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Next.js - Slug Validation]]. Ο έλεγχος του prefix είναι ένα βήμα πριν από την επικύρωση του slug.
