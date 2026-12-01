---
tags:
  - programming/javascript
---

## Ορισμός

Η Number.isInteger ελέγχει αν μια τιμή Number είναι ακέραια.

## Με απλά λόγια

Το μέγεθος ενός batch πρέπει να είναι θετικός ακέραιος.

## Παράδειγμα

```js
// Ελέγχω χωριστά τύπο, ακεραιότητα και πρόσημο.
console.log(Number.isInteger(4)); // true
console.log(Number.isInteger("4")); // false
console.log(Number.isInteger(0)); // true
```

Ο έλεγχος δεν μετατρέπει strings σε αριθμούς. Το θετικό πρόσημο ελέγχεται με χωριστή συνθήκη.

## Από τον ακέραιο στον θετικό ακέραιο

Οι τιμές `-1` και `0` είναι ακέραιες. Για βήμα παρτίδας τις απορρίπτω επειδή το loop πρέπει να προχωρά. Οι `NaN` και `Infinity` απορρίπτονται ήδη από τη μέθοδο. Για διαστάσεις εικόνας ισχύει η ίδια σύνθετη συνθήκη.

## Συνηθισμένα λάθη

> [!WARNING]
> Για πολύ μεγάλους αριθμούς, αν η ακρίβεια έχει σημασία, εξετάζω και τη Number.isSafeInteger.

## Εφαρμογή στο Portfolio

Η mapSettledBatches απορρίπτει μη ακέραιες τιμές και τιμές μικρότερες από 1 πριν ξεκινήσει το loop.

- [Κώδικας Portfolio — lib/essay-utils.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-utils.ts#L47-L59)

## Πηγές

- [ECMAScript — number.isinteger](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-number.isinteger)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[JavaScript - Concurrency and Batching]]. Το μέγεθος παρτίδας καθορίζει το βήμα του loop.
