---
tags:
  - engineering/testing
---

## Ορισμός

Ο ενσωματωμένος runner του Node.js εκτελεί tests που δηλώνονται με node:test.

## Με απλά λόγια

Γράφω τι πρέπει να συμβεί και το Node εκτελεί τον έλεγχο χωρίς πρόσθετο test framework.

## Παράδειγμα

```js
// Κρατάω μικρό input με σαφές αναμενόμενο αποτέλεσμα.
import { test } from "node:test";
import assert from "node:assert/strict";
test("κρατά μία εγγραφή ανά slug", () => {
  assert.equal(new Set(["intro", "intro"]).size, 1);
});
```

Η περιγραφή εμφανίζεται στο αποτέλεσμα του runner. Ένα assertion που αποτυγχάνει κάνει το test να αποτύχει.

## Τρέχω μία μονάδα συμπεριφοράς

Το test οργανώνεται γύρω από ένα αποτέλεσμα που μπορώ να ελέγξω. Στο παράδειγμα στήνω το input, εκτελώ τη λειτουργία και συγκρίνω την τιμή. Στο Portfolio τα `.test.mts` χρησιμοποιούν μικρά δείγματα Markdown ή ψεύτικη ανάγνωση, οπότε ο runner δεν χρειάζεται να καλέσει το Blob για κάθε test.

## Συνηθισμένα λάθη

> [!WARNING]
> Για async test επιστρέφω ή περιμένω το promise, ώστε η αποτυχία να καταγραφεί στο σωστό test.

## Εφαρμογή στο Portfolio

Το npm test τρέχει τα tests/*.test.mts με --test και την custom condition react-server.

- [Κώδικας Portfolio — package.json](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/package.json#L9-L13)

## Πηγές

- [Node.js — test runner execution model](https://nodejs.org/api/test.html#test-runner-execution-model)

## Σχετικές γνώσεις

- **Προαπαιτούμενο.** [[Node.js - Assert]]. Οι assertions ορίζουν πότε η συμπεριφορά αποκλίνει από το αναμενόμενο.
