---
tags:
  - engineering/testing
---

## Ορισμός

Το node:assert/strict ελέγχει μια υπόθεση και ρίχνει AssertionError όταν η συνθήκη δεν ισχύει.

## Με απλά λόγια

Συγκρίνω το αποτέλεσμα που πήρα με το αποτέλεσμα που περίμενα.

## Παράδειγμα

```js
// Ελέγχω λίστα και απόρριψη με διαφορετικές μεθόδους.
import assert from "node:assert/strict";
assert.deepEqual(["a", "b"], ["a", "b"]);
await assert.rejects(async () => { throw new Error("cursor"); }, /cursor/);
```

Το deepEqual στο strict module συγκρίνει δομές αυστηρά. Το rejects περιμένει αποτυχία ενός async αποτελέσματος.

## Διαλέγω assertion από το είδος της τιμής

Για πλήθος εγγραφών συγκρίνω αριθμούς με `equal`. Για λίστα cursors χρησιμοποιώ `deepEqual`, ώστε να ελεγχθούν περιεχόμενο και σειρά. Για ασύγχρονη απόρριψη γράφω `await assert.rejects(...)` ώστε το αποτέλεσμα να ανήκει στο ίδιο test.

## Συνηθισμένα λάθη

> [!WARNING]
> Για σύγχρονο throw χρησιμοποιώ throws. Για promise περιμένω το rejects με await.

## Εφαρμογή στο Portfolio

Τα tests των helpers χρησιμοποιούν assertions για να ελέγξουν τιμές και απορρίψεις.

- [Κώδικας Portfolio — tests/essay-utils.test.mts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/tests/essay-utils.test.mts)

## Πηγές

- [Node.js — strict assertion mode](https://nodejs.org/api/assert.html#strict-assertion-mode)
- [Node.js — assertrejectsasyncfn error message](https://nodejs.org/api/assert.html#assertrejectsasyncfn-error-message)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Node.js - Regression tests του Portfolio]]. Τα tests των δοκιμίων δείχνουν τις τρεις χρήσεις με πραγματικές περιπτώσεις.
