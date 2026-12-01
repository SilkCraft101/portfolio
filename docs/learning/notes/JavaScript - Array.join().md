---
tags:
  - programming/javascript/arrays
---

## Με απλά λόγια

Η join συνθέτει ένα string από τα στοιχεία ενός array με διαχωριστικό.

Εμφανίζω μια λίστα τεχνολογιών στο ίδιο κείμενο.

## Παράδειγμα

```js
// Βάζω κόμμα και κενό ανάμεσα στις τεχνολογίες.
console.log(["React", "TypeScript"].join(", ")); // React, TypeScript
```

Το όρισμα μπαίνει ανάμεσα στα στοιχεία. Ένα κενό array δίνει κενό string.

## Επιλογή διαχωριστικού

Το `["React", "TypeScript"].join(" / ")` δίνει `"React / TypeScript"`. Με `join("")` οι τιμές ενώνονται χωρίς διαχωριστικό. Η αρχική λίστα μένει διαθέσιμη για επόμενη εμφάνιση, για παράδειγμα ως ξεχωριστά Badges.

## Συνηθισμένα λάθη

> [!WARNING]
> Αν παραλείψω το διαχωριστικό, μπαίνει κόμμα χωρίς κενό.

## Εφαρμογή στο Portfolio

Οι τεχνολογίες κάθε στοιχείου στην ενότητα Architecture & Tech Stack ενώνονται με κόμμα και κενό.

- [Κώδικας Portfolio — app/works/[slug]/page.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/app/works/%5Bslug%5D/page.tsx#L93-L100)

## Πηγές

- [ECMAScript — array.prototype.join](https://tc39.es/ecma262/multipage/indexed-collections.html#sec-array.prototype.join)

## Σχετικές γνώσεις

- **Εναλλακτική.** [[Chakra - Badge]]. Τα ίδια δεδομένα μπορούν να εμφανιστούν ως μία γραμμή κειμένου ή ως χωριστές ετικέτες.
