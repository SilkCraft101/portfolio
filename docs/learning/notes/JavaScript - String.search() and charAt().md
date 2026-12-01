---
tags:
  - programming/javascript/strings
---

## Με απλά λόγια

Η search δίνει τη θέση της πρώτης αντιστοιχίας ενός pattern. Η charAt δίνει τον χαρακτήρα σε μια θέση UTF-16 ως string.

Η μία μέθοδος βρίσκει πού τελειώνει η γραμμή και η άλλη εξετάζει τι ακολουθεί μετά από έναν delimiter.

## Παράδειγμα

```js
// Η αλλαγή γραμμής αρχίζει στη θέση 3.
const source = "---\r\ntitle: Demo";
console.log(source.search(/\r?\n/)); // 3
console.log(source.charAt(3) === "\r"); // true
```

Η search δίνει -1 όταν δεν βρει αντιστοιχία. Η charAt δίνει "" για θέση εκτός ορίων.

## Από τον δείκτη στη γραμμή

Στο `"---\r\ntitle: Demo"` η πρώτη αντιστοιχία του pattern αρχίζει στο 3, εκεί όπου βρίσκεται το CR. Με `slice(0, 3)` παίρνω τις τρεις παύλες. Το `charAt(3)` εξετάζει ένα code unit και επιστρέφει κενό string αν δεν υπάρχει τέταρτη θέση.

## Συνηθισμένα λάθη

> [!WARNING]
> Το 0 είναι έγκυρη θέση. Ελέγχω ρητά το -1 αντί να χρησιμοποιώ την τιμή ως boolean.

## Εφαρμογή στο Portfolio

Ο parser απομονώνει την πρώτη γραμμή και χρησιμοποιεί το τέταρτο σύμβολο για να ξεχωρίζει τη γραμμή που αρχίζει με τέσσερις παύλες.

- [Κώδικας Portfolio — lib/essay-parser.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-parser.ts#L16-L23)

## Πηγές

- [ECMAScript — string.prototype.search](https://tc39.es/ecma262/multipage/text-processing.html#sec-string.prototype.search)
- [ECMAScript — string.prototype.charat](https://tc39.es/ecma262/multipage/text-processing.html#sec-string.prototype.charat)

## Σχετικές σημειώσεις

- [[JavaScript - Regular Expressions]]

## Σχετικές γνώσεις

- **Σχετική έννοια.** [[Node.js - UTF-8 BOM and Line Endings]]. Το CRLF πιάνει δύο θέσεις και το LF μία.
