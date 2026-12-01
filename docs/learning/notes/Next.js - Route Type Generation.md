---
tags:
  - frontend/nextjs/routing
---

## Με απλά λόγια

Το Next.js δημιουργεί τύπους για τις διαδρομές της εφαρμογής, μεταξύ άλλων τον global helper PageProps.

Γράφω το μοτίβο της διαδρομής και παίρνω τύπο για τα params που αντιστοιχούν σε αυτό.

## Παράδειγμα

```ts
// Περιμένω τα params πριν διαβάσω το slug.
type Props = PageProps<"/essays/[category]/[slug]">;
async function readSlug({ params }: Props) {
  const { slug } = await params;
  return slug;
}
```

Με next typegen δημιουργώ τους route types πριν τον έλεγχο με tsc. Στον App Router αυτής της έκδοσης τα params είναι Promise.

## Βάζω τον τύπο στο σωστό στάδιο

Πρώτα παράγω τύπους με `next typegen`. Έπειτα ο `tsc` μπορεί να αναγνωρίσει το `PageProps<"/essays/[category]/[slug]">`. Αφού κάνω `await params`, εξακολουθώ να ελέγχω ότι η κατηγορία ανήκει στις τέσσερις αποδεκτές τιμές.

## Συνηθισμένα λάθη

> [!WARNING]
> Ο τύπος ξέρει ότι υπάρχει category. Οι επιτρεπόμενες τιμές category συνεχίζουν να χρειάζονται runtime έλεγχο.

## Εφαρμογή στο Portfolio

Η route των δοκιμίων έχει PageProps με literal path. Το typecheck του package.json εκτελεί next typegen πριν από το tsc.

- [Κώδικας Portfolio — app/essays/[category]/[slug]/page.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/app/essays/%5Bcategory%5D/%5Bslug%5D/page.tsx#L14-L28)

## Πηγές

- [Next.js — page props helper](https://nextjs.org/docs/app/api-reference/file-conventions/page#page-props-helper)
- [Next.js — next typegen options](https://nextjs.org/docs/app/api-reference/cli/next#next-typegen-options)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Next.js - Slug Validation]]. Ο generated τύπος περιγράφει τη δομή της διαδρομής, ενώ ο validator ελέγχει τις εισερχόμενες τιμές.
