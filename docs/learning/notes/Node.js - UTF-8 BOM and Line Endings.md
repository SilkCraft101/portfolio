---
tags:
  - backend/nodejs
---

## Με απλά λόγια

Το UTF-8 BOM μπορεί να αποκωδικοποιηθεί ως U+FEFF στην αρχή του κειμένου. Τα LF και CRLF είναι δύο μορφές τέλους γραμμής.

Θέλω ο parser να αναγνωρίζει το Frontmatter ακόμη κι αν το αρχείο γράφτηκε σε άλλο περιβάλλον.

## Παράδειγμα

```js
// Καθαρίζω το αρχικό BOM και χωρίζω LF ή CRLF.
const text = "\uFEFF---\r\ntitle: Demo\r\n---";
const lines = text.replace(/^\uFEFF+/, "").split(/\r?\n/);
console.log(lines[0]); // ---
```

Αφαιρώ το αρχικό BOM και επιτρέπω προαιρετικό CR πριν το LF. Δεν χρειάζεται να αλλάξω τις παύλες.

## Ακολουθώ τα πρώτα bytes

Με ανοικτό αρχείο σε hex μπορώ να δω `EF BB BF` στην αρχή UTF-8 με BOM και `0D 0A` στο CRLF. Μετά την αποκωδικοποίηση, το παράδειγμα χειρίζεται strings. Η αφαίρεση αγκυρώνεται στην αρχή ώστε ένα U+FEFF μέσα στο περιεχόμενο να μην αφαιρεθεί από τον ίδιο κανόνα.

## Συνηθισμένα λάθη

> [!WARNING]
> Αν χωρίσω μόνο στο LF, η γραμμή μπορεί να τελειώνει ακόμη σε CR και η σύγκριση με "---" να αποτύχει.

## Εφαρμογή στο Portfolio

Η parseEssay αφαιρεί αρχικά BOM και αναγνωρίζει τόσο LF όσο και CRLF στα delimiters.

- [Κώδικας Portfolio — lib/essay-parser.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-parser.ts#L16-L35)

## Πηγές

- [Unicode — BOM](https://www.unicode.org/faq/utf_bom.html#BOM)
- [ECMAScript — line terminators](https://tc39.es/ecma262/multipage/ecmascript-language-lexical-grammar.html#sec-line-terminators)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Node.js - gray-matter]]. Ο parser του Portfolio χειρίζεται αυτά τα σημεία πριν καλέσει τη βιβλιοθήκη.
