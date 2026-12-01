---
tags:
  - programming/javascript
---

## Ορισμός

Ο conditional (ternary) operator διαλέγει μία από δύο εκφράσεις με βάση μια συνθήκη.

## Με απλά λόγια

Όταν χρειάζομαι μία τιμή για ένα prop, γράφω την επιλογή δίπλα στο prop.

## Παράδειγμα

```js
// Η εικόνα στη θέση 0 ζητά eager φόρτωση.
const index = 0;
const loading = index === 0 ? "eager" : "lazy";
console.log(loading); // eager
```

Υπολογίζεται μόνο η πλευρά που αντιστοιχεί στο αποτέλεσμα της συνθήκης.

## Μία τιμή εκεί όπου τη χρειάζομαι

Στο `loading={index === 0 ? "eager" : "lazy"}` το prop παίρνει πάντα μία τιμή. Αν χρειαστεί να ελέγξω έπειτα και τον τύπο της εικόνας, μπορώ να υπολογίσω το `loading` πριν το JSX ώστε να διαβάζεται εύκολα.

## Συνηθισμένα λάθη

> [!WARNING]
> Όταν οι εμφωλευμένες επιλογές δυσκολεύουν την ανάγνωση, βγάζω τον υπολογισμό πριν από το JSX.

## Εφαρμογή στο Portfolio

Η πρώτη εικόνα στη gallery παίρνει eager και οι υπόλοιπες lazy.

- [Κώδικας Portfolio — app/paintings/page.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/app/paintings/page.tsx#L194-L205)

## Πηγές

- [ECMAScript — conditional operator](https://tc39.es/ecma262/multipage/ecmascript-language-expressions.html#sec-conditional-operator)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[React - Conditional Rendering]]. Ο ίδιος τελεστής μπορεί να επιλέξει στοιχείο JSX ή τιμή ενός prop.
