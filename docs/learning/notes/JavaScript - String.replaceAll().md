---
tags:
  - programming/javascript/strings
---

## Ορισμός

Η replaceAll δημιουργεί νέο string με αντικατάσταση όλων των αντιστοιχιών.

## Με απλά λόγια

Όταν η ίδια τιμή εμφανίζεται δύο φορές σε ένα μήνυμα, χρειάζομαι δύο αντικαταστάσεις.

## Παράδειγμα

```js
// Αντικαθιστώ και τις δύο εμφανίσεις της δοκιμαστικής τιμής.
const message = "DEMO εμφανίστηκε ξανά: DEMO";
console.log(message.replaceAll("DEMO", "[REDACTED]"));
```

Με string ως πρώτο όρισμα η αναζήτηση είναι κυριολεκτική. Κρατάω την επιστρεφόμενη τιμή.

## Γιατί ξαναγράφω τη μεταβλητή

Η `message.replaceAll(value, "[REDACTED]")` δίνει νέο string. Αν αφήσω την κλήση μόνη της, η `message` κρατά την προηγούμενη τιμή. Στο loop αποθηκεύω το αποτέλεσμα για να περάσει στην επόμενη επανάληψη με τις προηγούμενες αντικαταστάσεις.

## Συνηθισμένα λάθη

> [!WARNING]
> Αν περάσω regular expression, πρέπει να έχει το flag g.

## Εφαρμογή στο Portfolio

Η getSafeErrorMessage αντικαθιστά όλες τις εμφανίσεις κάθε επιλεγμένης τιμής πριν γράψει μήνυμα για αποτυχία του Blob listing.

- [Κώδικας Portfolio — lib/essays.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essays.ts#L51-L69)

## Πηγές

- [ECMAScript — string.prototype.replaceall](https://tc39.es/ecma262/multipage/text-processing.html#sec-string.prototype.replaceall)

## Σχετικές σημειώσεις

- [[JavaScript - split(), pop() και replace()]]
- [[Web Security - Sensitive Data Redaction]]

## Σχετικές γνώσεις

- **Προαπαιτούμενο.** [[JavaScript - Object.entries()]]. Το loop χρειάζεται ταυτόχρονα το όνομα και την τιμή της μεταβλητής περιβάλλοντος.
