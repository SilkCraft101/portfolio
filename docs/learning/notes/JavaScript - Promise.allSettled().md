---
tags:
  - programming/javascript
---

## Ορισμός

Η Promise.allSettled περιμένει όλα τα promises και επιστρέφει τη συνολική λίστα των εκβάσεων.

## Με απλά λόγια

Μπορώ να κρατήσω όσα αιτήματα πέτυχαν ακόμη κι αν άλλα απέτυχαν.

## Παράδειγμα

```js
// Κρατάω την έκβαση και των δύο promises.
const results = await Promise.allSettled([
  Promise.resolve("δοκίμιο"),
  Promise.reject(new Error("ανάγνωση")),
]);
console.log(results.map(result => result.status)); // ["fulfilled", "rejected"]
```

Η σειρά είναι ίδια με την είσοδο. Το fulfilled έχει value, ενώ το rejected έχει reason.

## Σειρά εισόδου και αποτυχία

Αν το δεύτερο promise τελειώσει πρώτο, η έκβαση του δεύτερου promise μένει στη δεύτερη θέση. Αν το πρώτο απορριφθεί, παίρνω `results[0].status === "rejected"`. Στο Portfolio αντιστοιχίζω τη θέση πίσω στο `batch[resultIndex]` για να βρω ποιο Blob απέτυχε.

## Συνηθισμένα λάθη

> [!WARNING]
> Η allSettled δεν βάζει όριο ταυτόχρονων αιτημάτων. Περιορίζω πόσα promises δημιουργώ κάθε φορά.

## Εφαρμογή στο Portfolio

Η mapSettledBatches περιμένει τη λίστα αποτελεσμάτων κάθε batch. Ο κατάλογος αξιοποιεί τη σειρά για να ταυτοποιήσει αποτυχίες.

- [Κώδικας Portfolio — lib/essay-utils.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-utils.ts#L47-L61)

## Πηγές

- [ECMAScript — promise.allsettled](https://tc39.es/ecma262/multipage/control-abstraction-objects.html#sec-promise.allsettled)

## Σχετικές σημειώσεις

- [[JavaScript - async και await]]

## Σχετικές γνώσεις

- **Επέκταση.** [[TypeScript - Discriminated Unions]]. Το status καθορίζει αν η εγγραφή έχει value ή reason.
