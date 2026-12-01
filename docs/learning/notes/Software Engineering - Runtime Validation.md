---
tags:
  - engineering/design-principles
---

## Ορισμός

Το runtime validation ελέγχει την πραγματική μορφή και τις τιμές των δεδομένων την ώρα της εκτέλεσης.

## Με απλά λόγια

Πριν δείξω μια εικόνα, ελέγχω ότι οι διαστάσεις που πήρα έχουν νόημα.

## Παράδειγμα

```ts
// Η πραγματική τιμή πρέπει να είναι θετικός ακέραιος.
function isPositiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value > 0;
}
```

Ο έλεγχος καλύπτει τόσο τον τύπο όσο και τον πρακτικό κανόνα θετικής διάστασης.

## Σε ποιο σημείο εμπιστεύομαι μια τιμή

Διαβάζω την απόκριση ως unknown. Ελέγχω αν είναι αντικείμενο, αν το resources είναι array και μετά αν κάθε στοιχείο έχει τις ιδιότητες που χρειάζεται η gallery. Ένα cast πριν από αυτούς τους ελέγχους θα έκρυβε το όριο όπου μπορεί να έρθει λάθος τιμή.

## Συνηθισμένα λάθη

> [!WARNING]
> Η δήλωση μιας μεταβλητής ως number δεν διορθώνει ένα string που ήρθε από εξωτερική υπηρεσία.

## Εφαρμογή στο Portfolio

Η gallery ελέγχει τη μορφή της απάντησης και τις τιμές κάθε εγγραφής πριν τη χρησιμοποιήσει.

- [Κώδικας Portfolio — app/paintings/page.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/app/paintings/page.tsx#L40-L75)

## Πηγές

- [TypeScript — using type predicates](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates)

## Σχετικές γνώσεις

- **Σχετική έννοια.** [[Web Security - Input Validation]]. Οι έλεγχοι βάζουν όρια τόσο στη μορφή όσο και στις τιμές.
