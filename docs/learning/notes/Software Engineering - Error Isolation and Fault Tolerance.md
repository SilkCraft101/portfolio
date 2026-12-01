---
tags:
  - engineering/architecture
---

## Με απλά λόγια

Το error isolation περιορίζει την έκταση μιας αποτυχίας. Το fault tolerance επιτρέπει σε χρήσιμα μέρη να συνεχίσουν.

Αν ένα δοκίμιο δεν διαβαστεί, μπορώ να κρατήσω όσα δοκίμια διαβάστηκαν.

## Παράδειγμα

```js
// Κρατάω τα αποτελέσματα που ολοκληρώθηκαν.
const results = await Promise.allSettled(reads);
const visible = results.flatMap(result =>
  result.status === "fulfilled" ? [result.value] : [],
);
```

Το settled αποτέλεσμα διατηρεί την έκβαση κάθε ανάγνωσης. Το UI μπορεί να εμφανίσει διαθέσιμα στοιχεία και ενημέρωση για όσα λείπουν.

## Διαβάζω τα τρία επίπεδα αποτυχίας

Ένα τοπικό αρχείο μπορεί να λείπει, το Blob listing να αποτύχει ή να χαλάσει μόνο η ανάγνωση μιας εγγραφής. Στον κατάλογο οι δύο διαθεσιμότητες έχουν χωριστά flags και οι αποτυχίες εγγραφής μετριούνται. Έτσι μπορώ να εμφανίσω όσα βρέθηκαν και διαφορετικό μήνυμα για το μέρος που απέτυχε.

## Συνηθισμένα λάθη

> [!WARNING]
> Αν παρουσιάσω μια μερική λίστα σαν να είναι πλήρης, ο χρήστης δεν ξέρει ότι υπήρξε πρόβλημα.

## Εφαρμογή στο Portfolio

Η getEssayCatalog καταγράφει χωριστά αποτυχία του listing και αποτυχίες εγγραφών. Αν υπάρχουν επιτυχημένες εγγραφές, παραμένουν στον κατάλογο.

- [Κώδικας Portfolio — lib/essays.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essays.ts#L175-L227)

## Πηγές

- [ECMAScript — promise.allsettled](https://tc39.es/ecma262/multipage/control-abstraction-objects.html#sec-promise.allsettled)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[JavaScript - Promise.allSettled()]]. Η settled λίστα δίνει ανά εγγραφή το αποτέλεσμα που χρειάζεται ο κατάλογος.
