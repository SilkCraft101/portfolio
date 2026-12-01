---
tags:
  - programming/javascript
---

## Ορισμός

Το batching χωρίζει τη δουλειά σε παρτίδες. Το όριο concurrency ορίζει πόσα αιτήματα επιτρέπω μαζί.

## Με απλά λόγια

Ξεκινάω λίγες αναγνώσεις και περιμένω να τελειώσουν πριν ξεκινήσω τις επόμενες.

## Παράδειγμα

```js
// Καλώ τις συναρτήσεις μόνο για την τρέχουσα παρτίδα.
const tasks = [1, 2, 3].map(n => () => Promise.resolve(n));
for (let i = 0; i < tasks.length; i += 2) {
  await Promise.allSettled(tasks.slice(i, i + 2).map(run => run()));
}
```

Οι συναρτήσεις δημιουργούν τα promises όταν τις καλώ. Το await βάζει το όριο ανάμεσα στις παρτίδες.

## Πότε ξεκινά πράγματι το αίτημα

Με 9 αρχεία και όριο 4 δημιουργώ πρώτα 4 υποσχέσεις, περιμένω, δημιουργώ τις επόμενες 4 και στο τέλος μία. Ακόμη κι αν η πρώτη παρτίδα έχει μία αργή ανάγνωση, η επόμενη αρχίζει όταν τελειώσει και αυτή. Το σταθερό batch είναι απλό, ενώ μια ουρά με θέσεις εργασίας θα μπορούσε να γεμίζει κάθε θέση μόλις αδειάσει.

## Συνηθισμένα λάθη

> [!WARNING]
> Αν δημιουργήσω όλα τα promises πριν από το loop, τα αιτήματα έχουν ήδη ξεκινήσει.

## Εφαρμογή στο Portfolio

Ο κατάλογος δοκιμίων ορίζει MAX_METADATA_READS σε 4 και διαβάζει τα metadata σε batches.

- [Κώδικας Portfolio — lib/essays.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essays.ts#L187-L205)

## Πηγές

- [ECMAScript — promise.allsettled](https://tc39.es/ecma262/multipage/control-abstraction-objects.html#sec-promise.allsettled)

## Σχετικές σημειώσεις

- [[JavaScript - for Loop]]

## Σχετικές γνώσεις

- **Προαπαιτούμενο.** [[JavaScript - Promise.allSettled()]]. Περιμένω ολόκληρη την παρτίδα και κρατάω τόσο επιτυχίες όσο και αποτυχίες.
