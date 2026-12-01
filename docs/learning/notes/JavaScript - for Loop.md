---
tags:
  - programming/javascript
---

## Με απλά λόγια

Το for συγκεντρώνει αρχικοποίηση, συνθήκη και ενημέρωση σε μία γραμμή.

Για batches προχωράω κατά το μέγεθος της παρτίδας.

## Παράδειγμα

```js
// Προχωράω κατά δύο θέσεις μετά από κάθε παρτίδα.
const items = ["a", "b", "c"];
for (let index = 0; index < items.length; index += 2) {
  console.log(items.slice(index, index + 2));
}
```

Ο δείκτης παίρνει τις τιμές 0 και 2. Η slice μπορεί να επιστρέψει μικρότερη τελευταία παρτίδα.

## Όρια και τελευταία παρτίδα

Για πέντε στοιχεία και βήμα 2 δοκιμάζω νοερά τους δείκτες 0, 2, 4. Οι περιοχές που δίνω στη `slice` είναι [0, 2), [2, 4), [4, 6). Το 6 ξεπερνά το μήκος, αλλά η τελευταία παρτίδα έχει μόνο το πέμπτο στοιχείο.

## Συνηθισμένα λάθη

> [!WARNING]
> Το βήμα πρέπει να είναι θετικό. Με βήμα 0 ο δείκτης δεν προχωρά.

## Εφαρμογή στο Portfolio

Η mapSettledBatches προχωρά κατά concurrency και περιμένει το αποτέλεσμα κάθε παρτίδας.

- [Κώδικας Portfolio — lib/essay-utils.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-utils.ts#L47-L61)

## Πηγές

- [ECMAScript — for statement](https://tc39.es/ecma262/multipage/ecmascript-language-statements-and-declarations.html#sec-for-statement)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[JavaScript - Concurrency and Batching]]. Το βήμα του for αποφασίζει σε ποια παρτίδα ανήκει η κάθε εγγραφή.
