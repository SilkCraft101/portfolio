---
tags:
  - engineering/architecture
---

## Με απλά λόγια

Ένα module εκθέτει συγκεκριμένες λειτουργίες που άλλα μέρη μπορούν να καλέσουν.

Μπορώ να ελέγξω τη σελιδοποίηση χωρίς να φέρω μαζί το SDK του Blob.

## Παράδειγμα

```js
// Δίνω στη helper μια τεχνητή απάντηση για δοκιμή.
const items = await collectPages(async () => ({
  items: ["δοκίμιο"], hasMore: false,
}));
```

Η helper δέχεται τη συνάρτηση ανάγνωσης ως όρισμα. Το τεστ δίνει μια μικρή ψεύτικη απάντηση.

## Το όριο της helper

Η `collectPages` χρειάζεται μία συνάρτηση που δίνει items, cursor και hasMore. Το SDK μπορεί να ονομάζει τις εγγραφές αλλιώς. Κρατάω τη μετάφραση της απάντησης στη `listAllEssays` ώστε η helper να λειτουργεί και σε test με δύο τεχνητές σελίδες.

## Συνηθισμένα λάθη

> [!WARNING]
> Αν η helper εισάγει απευθείας το SDK και διαβάζει όλη τη ρύθμιση, δυσκολεύω τη δοκιμή με δικά μου δεδομένα.

## Εφαρμογή στο Portfolio

Η collectPages βρίσκεται σε module με helpers. Η listAllEssays στο lib/essays.ts προσαρμόζει την απάντηση του Blob στη μορφή που περιμένει.

- [Κώδικας Portfolio — lib/essay-utils.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-utils.ts#L64-L92)

## Πηγές

- [TypeScript — how javascript modules are defined](https://www.typescriptlang.org/docs/handbook/2/modules.html#how-javascript-modules-are-defined)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[JavaScript - Συγκέντρωση αποτελεσμάτων με cursor]]. Η ίδια helper εφαρμόζει τους κανόνες συνέχειας χωρίς να εξαρτάται από το SDK.
