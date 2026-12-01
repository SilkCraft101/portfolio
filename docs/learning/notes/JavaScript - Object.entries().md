---
tags:
  - programming/javascript
---

## Ορισμός

Η Object.entries επιστρέφει ζεύγη κλειδιού και τιμής από τις δικές του enumerable ιδιότητες με string κλειδιά.

## Με απλά λόγια

Όταν χρειάζομαι μαζί όνομα και τιμή, παίρνω τα δύο στοιχεία κάθε ζεύγους με destructuring.

## Παράδειγμα

```js
// Διαβάζω όνομα και τιμή από το ίδιο ζεύγος.
for (const [name, value] of Object.entries({ MODE: "dev" })) {
  console.log(name, value); // MODE dev
}
```

Κάθε εγγραφή είναι array δύο θέσεων. Μπορώ να χρησιμοποιήσω for...of για να τις διαβάσω με τη σειρά.

## Τι κρατάω από κάθε ζεύγος

Με `[name, value]` παίρνω το όνομα και την τιμή σε διαφορετικές μεταβλητές. Αν θέλω να διαλέξω μόνο συγκεκριμένες μεταβλητές βάσει ονόματος, η `Object.values()` θα μου έκρυβε το στοιχείο που χρειάζεται ο έλεγχος.

## Συνηθισμένα λάθη

> [!WARNING]
> Οι κληρονομημένες ιδιότητες και τα Symbol keys μένουν εκτός.

## Εφαρμογή στο Portfolio

Η getSafeErrorMessage εξετάζει το όνομα κάθε environment variable και χρησιμοποιεί επιλεγμένες τιμές για απόκρυψη στα μηνύματα.

- [Κώδικας Portfolio — lib/essays.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essays.ts#L51-L69)

## Πηγές

- [ECMAScript — object.entries](https://tc39.es/ecma262/multipage/fundamental-objects.html#sec-object.entries)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Web Security - Sensitive Data Redaction]]. Ο κώδικας εξετάζει το όνομα πριν χρησιμοποιήσει την τιμή για απόκρυψη.
