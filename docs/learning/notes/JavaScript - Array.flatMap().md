---
tags:
  - programming/javascript/arrays
---

## Ορισμός

Η flatMap εφαρμόζει μια callback και ισοπεδώνει τα arrays που επιστρέφει κατά ένα επίπεδο.

## Με απλά λόγια

Από ένα στοιχείο μπορώ να κρατήσω κανένα, ένα ή περισσότερα αποτελέσματα.

## Παράδειγμα

```js
// Κρατάω μία τιμή για κάθε μη κενή είσοδο.
const values = ["a", "", "b"];
console.log(values.flatMap(x => x ? [x] : [])); // ["a", "b"]
```

Το [] συνεισφέρει μηδέν στοιχεία. Με [x] κρατάω ένα.

## Μηδέν, ένα ή περισσότερα αποτελέσματα

Διαβάζω το αποτέλεσμα της callback σαν μικρή λίστα. Με `[record]` κρατάω μία εγγραφή και με `[]` παραλείπω την είσοδο. Με `[first, second]` κρατάω δύο. Αν επιστρέψω ένα array μέσα σε άλλο array, μένει ένα εσωτερικό array, επειδή το flatten σταματά στο πρώτο επίπεδο.

## Συνηθισμένα λάθη

> [!WARNING]
> Το undefined μπαίνει στη λίστα ως στοιχείο. Για παράλειψη επιστρέφω [].

## Εφαρμογή στο Portfolio

Ο κατάλογος κρατά μόνο τις επιτυχημένες περιλήψεις και μετρά ξεχωριστά τις αποτυχίες.

- [Κώδικας Portfolio — lib/essays.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essays.ts#L207-L223)

## Πηγές

- [ECMAScript — array.prototype.flatmap](https://tc39.es/ecma262/multipage/indexed-collections.html#sec-array.prototype.flatmap)

## Σχετικές σημειώσεις

- [[JavaScript - map() και εμφάνιση λίστας στο React]]

## Σχετικές γνώσεις

- **Εναλλακτική.** [[JavaScript - Array.filter()]]. Με filter κρατάω το αρχικό στοιχείο. Με flatMap μπορώ ταυτόχρονα να αλλάξω τη μορφή του.
