---
tags:
  - frontend/nextjs
---

## Ορισμός

Το Webpack είναι bundler. Συγκεντρώνει modules και δημιουργεί τα αρχεία που χρειάζεται η εφαρμογή.

## Με απλά λόγια

Στο Portfolio η επιλογή του bundler φαίνεται στα npm scripts.

## Παράδειγμα

```sh
next dev --webpack
next build --webpack
```

Στο Next.js 16 η σημαία επιλέγει ρητά Webpack. Το dev και το build είναι διαφορετικές υποεντολές.

## Πού φαίνεται η επιλογή bundler

Στο `npm run build` κοιτάζω την εντολή του `package.json`, επειδή αυτή περνά το `--webpack`. Τα ίδια scripts χρησιμοποιεί το CI. Αν εξετάζω πρόβλημα με το παραγόμενο chunk, κρατάω πρώτα την έκδοση Next.js, την εντολή και το πραγματικό μήνυμα.

## Συνηθισμένα λάθη

> [!WARNING]
> Η επιλογή bundler δεν εξηγεί από μόνη της μια αποτυχία φόρτωσης chunk. Για διάγνωση χρειάζομαι το πραγματικό μήνυμα και τις συνθήκες.

## Εφαρμογή στο Portfolio

Τα scripts dev και build περνούν και τα δύο --webpack. Το start σερβίρει το build.

- [Κώδικας Portfolio — package.json](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/package.json#L5-L13)

## Πηγές

- [Next.js — turbopack by default](https://nextjs.org/docs/app/guides/upgrading/version-16#turbopack-by-default)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Next.js - CLI]]. Το CLI είναι το σημείο όπου το Portfolio επιλέγει Webpack.
