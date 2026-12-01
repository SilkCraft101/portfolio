---
tags:
  - security/validation
---

## Με απλά λόγια

Κατά το ασφαλές parsing περιορίζω τη μορφή που δέχομαι και ελέγχω το αποτέλεσμα πριν χρησιμοποιήσω δεδομένα.

Για το Frontmatter θέλω YAML metadata σε μορφή αντικειμένου.

## Παράδειγμα

```js
// Ζητώ YAML αφού έχει ελεγχθεί η γραμμή ανοίγματος.
const result = matter(source, { language: "yaml" });
if (result.data === null || typeof result.data !== "object" || Array.isArray(result.data)) {
  throw new Error("Μη έγκυρα metadata");
}
```

Η επιλογή parser και ο έλεγχος του αποτελέσματος απαντούν σε διαφορετικές ερωτήσεις. Στα πεδία χρειάζομαι επιπλέον ελέγχους.

## Το όριο εμπιστοσύνης είναι πριν από το parsing

Από Markdown του Blob παίρνω ένα string με Frontmatter που μπορεί να έχει απρόσμενη πρώτη γραμμή ή metadata άλλης μορφής. Πριν καλέσω gray-matter, περιορίζω το μέγεθος, καθαρίζω το αρχικό BOM και επιτρέπω μόνο την ακριβή γραμμή ανοίγματος που περιμένει ο parser του Portfolio.

### Οι έλεγχοι που προστατεύει το test

Η gray-matter υποστηρίζει περισσότερες μορφές και μπορεί να αναγνωρίζει γλώσσα από την αρχική γραμμή. Για το Portfolio αυτή η επιλογή πρέπει να μένει στον κώδικα. Η `parseEssay` ελέγχει πρώτα την πραγματική γραμμή ανοίγματος και μόνο αφού βρει οριοθέτη κλεισίματος ζητά `language: "yaml"`. Έτσι το αρχείο του δοκιμίου περιορίζεται στον ρόλο των δεδομένων.

```ts
// Αβλαβές δείγμα με το σχήμα που δέχεται η εφαρμογή.
const markdown = "---\ntitle: Μάθηση\n---\nΠεριεχόμενο";
const { data, content } = parseEssay(markdown);
console.log(data.title); // Μάθηση
console.log(content); // Περιεχόμενο
```

Στα regression tests ελέγχω διαφορετικές υποθέσεις. Το έγκυρο YAML δίνει τίτλο και σώμα. Το BOM και το CRLF δεν εμποδίζουν σωστό YAML. Δηλώσεις άλλης γλώσσας, κακοσχηματισμένο YAML και YAML tags που θα ζητούσαν εκτέλεση απορρίπτονται. Ένα ακόμη test ελέγχει ότι αν μεταβάλω το αποτέλεσμα μιας κλήσης, η επόμενη ανάλυση του ίδιου κειμένου δίνει πάλι καθαρά metadata.

> [!IMPORTANT]
> Ένα αποδεκτό YAML mapping μπορεί να έχει `title` άλλου τύπου. Στο επόμενο στάδιο η `toSummary` ελέγχει ξεχωριστά τον τύπο και το μήκος πριν αποφασίσει τι θα εμφανίσει.

- [Portfolio — Έγκυρα metadata και απόρριψη γλώσσας](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/tests/essay-parser.test.mts#L5-L31)
- [Portfolio — BOM, CRLF και έλεγχοι YAML](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/tests/essay-parser.test.mts#L75-L139)
- [gray-matter — Επιλογή γλώσσας](https://github.com/jonschlinkert/gray-matter#user-content-optionslanguage)

## Συνηθισμένα λάθη

> [!WARNING]
> Η επιτυχία του parsing δεν εγγυάται ότι ο τίτλος είναι string ή ότι έχει λογικό μήκος.

## Εφαρμογή στο Portfolio

Η parseEssay βάζει όριο bytes, εξετάζει την πρώτη γραμμή και χρησιμοποιεί YAML για αποδεκτό Frontmatter.

- [Κώδικας Portfolio — lib/essay-parser.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-parser.ts#L11-L56)

## Πηγές

- [MITRE CWE — Input Validation](https://cwe.mitre.org/data/definitions/20.html)
- [gray-matter — user content optionslanguage](https://github.com/jonschlinkert/gray-matter#user-content-optionslanguage)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Node.js - Regression tests του Portfolio]]. Τα tests ελέγχουν αποδοχή YAML και απόρριψη μη επιτρεπόμενης μορφής.
