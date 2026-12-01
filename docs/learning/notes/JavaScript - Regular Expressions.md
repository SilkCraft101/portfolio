---
tags:
  - programming/javascript
---

## Με απλά λόγια

Το regular expression περιγράφει ένα pattern κειμένου.

Για ένα slug ορίζω πώς επιτρέπεται να σχηματίζονται οι ομάδες και πού επιτρέπεται η παύλα.

## Παράδειγμα

```js
// Επιτρέπω ομάδες αλφαριθμητικών με μία παύλα ανάμεσα.
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
console.log(slug.test("how-we-learn")); // true
console.log(slug.test("how--we-learn")); // false
```

Τα ^ και $ οριοθετούν το pattern. Το + απαιτεί τουλάχιστον ένα γράμμα ή ψηφίο και το * επιτρέπει μηδέν ή περισσότερες επαναλήψεις της ομάδας.

## Διαβάζω το pattern κομμάτι κομμάτι

Ξεκινάω με `[a-z0-9]+`, δηλαδή μία υποχρεωτική ομάδα. Το `(?:-[a-z0-9]+)*` επιτρέπει να επαναλάβω `παύλα + ομάδα`. Το `a-2-b` περνά. Το `a-` αποτυγχάνει επειδή μετά την παύλα δεν υπάρχει ομάδα. Το `?:` ομαδοποιεί χωρίς να αποθηκεύει ξεχωριστή αντιστοιχία.

## Συνηθισμένα λάθη

> [!WARNING]
> Προσέχω πού τοποθετώ την παύλα. Μέσα σε character class μπορεί να δηλώνει εύρος.

## Εφαρμογή στο Portfolio

Η isValidEssaySlug χρησιμοποιεί ακριβώς αυτό το pattern. Στον parser το /\r?\n/ καλύπτει LF και CRLF.

- [Κώδικας Portfolio — lib/essay-utils.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-utils.ts#L1-L9)

## Πηγές

- [ECMAScript — patterns](https://tc39.es/ecma262/multipage/text-processing.html#sec-patterns)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Next.js - Slug Validation]]. Η σελίδα ανάγνωσης και ο κατάλογος χρησιμοποιούν τον ίδιο έλεγχο για τα slugs.
