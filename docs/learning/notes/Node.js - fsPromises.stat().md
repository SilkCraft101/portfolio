---
tags:
  - backend/nodejs
---

## Με απλά λόγια

Η stat επιστρέφει πληροφορίες για το αρχείο ή τον στόχο του symbolic link.

Πριν φορτώσω ένα μεγάλο αρχείο, μπορώ να ελέγξω το μέγεθος από τα μεταδεδομένα του filesystem.

## Παράδειγμα

```js
// Διαβάζω μεταδεδομένα πριν φορτώσω το περιεχόμενο.
import { stat } from "node:fs/promises";
const info = await stat("example.md");
console.log(info.size);
// Το example.md χρειάζεται να υπάρχει στον φάκελο εργασίας.
```

Η size δίνει bytes για κανονικό αρχείο. Το await περιμένει τα metadata, χωρίς να διαβάσει το κείμενο.

## Πριν και μετά την ανάγνωση

Αν το αρχείο έχει 2 MiB και το όριο είναι 1 MiB, μπορώ να σταματήσω πριν από το readFile. Το αρχείο μπορεί να αλλάξει ανάμεσα στις δύο λειτουργίες, άρα ο parser κρατά δικό του έλεγχο στο κείμενο που πράγματι παρέλαβε.

## Συνηθισμένα λάθη

> [!WARNING]
> Το αρχείο μπορεί να αλλάξει μεταξύ stat και readFile. Διατηρώ και έλεγχο του περιεχομένου μετά την ανάγνωση.

## Εφαρμογή στο Portfolio

Πριν από readFile στον κατάλογο, ο κώδικας ελέγχει τη size σε σχέση με MAX_ESSAY_BYTES.

- [Κώδικας Portfolio — lib/essays.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essays.ts#L145-L162)

## Πηγές

- [Node.js — fspromisesstatpath options](https://nodejs.org/api/fs.html#fspromisesstatpath-options)

## Σχετικές γνώσεις

- **Σχετική έννοια.** [[Node.js - Buffer.byteLength()]]. Ο δεύτερος έλεγχος εφαρμόζεται στα bytes του αποκωδικοποιημένου κειμένου.
