---
tags:
- portfolio
- typescript
- types
- dev
---

## Ορισμός

Το `keyof` είναι ένας Type Operator της TypeScript που δημιουργεί έναν τύπο από τα επιτρεπόμενα κλειδιά ενός Τύπου Αντικειμένου.

## Με απλά λόγια

Με το `keyof` περιορίζω τις αποδεκτές τιμές στα ονόματα των ιδιοτήτων ενός τύπου.

Έτσι, η TypeScript μπορεί να εντοπίσει τη χρήση μη έγκυρων κλειδιών.

## Παράδειγμα

```ts
type Computer = {
	cpu: string;
	ram: number;
	storage: number;
};

// Δημιουργώ έναν τύπο που περιλαμβάνει μόνο τα κλειδιά του τύπου Computer.
type ComputerKey = keyof Computer;
```

Η TypeScript δημιουργεί τον ακόλουθο Τύπο Ένωσης:

```ts
type ComputerKey = "cpu" | "ram" | "storage";
```

## Πρακτική χρήση

```ts
// Επιτρέπεται, επειδή το cpu είναι υπαρκτό κλειδί του Computer.
const key: ComputerKey = "cpu";
```

Αν προσπαθήσω να χρησιμοποιήσω ένα ανύπαρκτο κλειδί:

```ts
const key: ComputerKey = "battery";
```

Η TypeScript θα εμφανίσει σφάλμα.

Το "battery" δεν περιλαμβάνεται στον τύπο ComputerKey.

## Σημαντικές λεπτομέρειες

Το `keyof`:

- Ανακτά τα κλειδιά ενός τύπου.
- Δεν ανακτά τις τιμές των ιδιοτήτων.
- Δημιουργεί έναν νέο τύπο.
- Λειτουργεί στο σύστημα τύπων.
- Δεν εκτελείται κατά το runtime.

Σε τύπους με Index Signatures, το αποτέλεσμα μπορεί να είναι `number` ή `string | number`, αντί για συγκεκριμένα ονόματα ιδιοτήτων.

## Συνηθισμένα λάθη

> [!WARNING]
>  Το keyof δεν επιστρέφει τις τιμές των ιδιοτήτων ενός αντικειμένου.
>
> Περιγράφει τα επιτρεπόμενα κλειδιά στο σύστημα τύπων της TS.

## Εφαρμογή στο Portfolio

Στο Dynamic Icon Mapping θέλω κάθε λειτουργία του έργου να χρησιμοποιεί μόνο έγκυρα αναγνωριστικά εικονιδίων.

Με το keyof μπορώ να περιορίσω τα επιτρεπόμενα κλειδιά, ώστε η TS να εντοπίζει λανθασμένα αναγνωριστικά πριν εκτελεστεί η εφαρμογή.

## Σύνδεση με προηγούμενη γνώση

- Property Accessors: Ανακτώ τιμές.
- keyof: Περιορίζω τα επιτρεπόμενα κλειδιά.

## Σχετικές σημειώσεις

- [[JavaScript - Property Accessors]]
- [[Typescript - Object Types]]
- [[TypeScript - Indexed Access Types]]

## Πηγές

- [TypeScript Handbook — Keyof Type Operator](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html)