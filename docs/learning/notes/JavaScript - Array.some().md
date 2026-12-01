---
tags:
  - programming/javascript/arrays
---

## Ορισμός

Η some ελέγχει αν τουλάχιστον ένα στοιχείο περνά μια συνθήκη.

## Με απλά λόγια

Ψάχνω αν υπάρχει έστω μία γραμμή με το περιεχόμενο που θέλω.

## Παράδειγμα

```js
// Ψάχνω ακριβή γραμμή κλεισίματος.
const lines = ["title: Δοκίμιο", "---"];
console.log(lines.some(line => line === "---")); // true
```

Η αναζήτηση τελειώνει στο πρώτο στοιχείο για το οποίο η callback δίνει truthy τιμή.

## Πού σταματά η αναζήτηση

Με τις γραμμές `["title: Intro", "---", "Κείμενο"]` η callback επιστρέφει false στην πρώτη γραμμή και true στη δεύτερη. Η τρίτη δεν εξετάζεται. Αν η λίστα είναι κενή, παίρνω false. Στον parser χρειάζομαι αυτή την απάντηση για να αποφασίσω αν υπάρχει delimiter κλεισίματος.

## Συνηθισμένα λάθη

> [!WARNING]
> Η some επιστρέφει boolean. Αν χρειάζομαι το ίδιο το στοιχείο, χρησιμοποιώ find.

## Εφαρμογή στο Portfolio

Ο parser ψάχνει γραμμή κλεισίματος του Frontmatter με ακριβή ισότητα.

- [Κώδικας Portfolio — lib/essay-parser.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-parser.ts#L31-L39)

## Πηγές

- [ECMAScript — array.prototype.some](https://tc39.es/ecma262/multipage/indexed-collections.html#sec-array.prototype.some)

## Σχετικές σημειώσεις

- [[JavaScript = Array.find()]]

## Σχετικές γνώσεις

- **Σχετική έννοια.** [[JavaScript - String.search() and charAt()]]. Η search βρίσκει τη θέση της πρώτης γραμμής. Η some ελέγχει αν υπάρχει γραμμή κλεισίματος.
