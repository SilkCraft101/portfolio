---
tags:
  - programming/typescript
  - security/validation
---

## Ορισμός

Ένα type predicate γράφεται ως value is Type και δίνει στο TypeScript τον τύπο που αντιστοιχεί στο true.

## Με απλά λόγια

Βάζω τον έλεγχο εξωτερικών δεδομένων σε συνάρτηση και χρησιμοποιώ το αποτέλεσμα για narrowing.

## Παράδειγμα

```ts
// Ο έλεγχος πρέπει να δικαιολογεί τον τύπο της επιστροφής.
function isText(value: unknown): value is string {
  return typeof value === "string";
}
const values = [1, "δοκίμιο"].filter(isText); // string[]
```

Το σώμα κάνει τον runtime έλεγχο. Η υπογραφή μεταφέρει το αποτέλεσμα στο σύστημα τύπων.

## Τι υπόσχεται η υπογραφή

Στο `isText(value: unknown): value is string` το όνομα πριν από το `is` είναι παράμετρος. Όταν ο έλεγχος επιστρέψει true, η TypeScript επιτρέπει μεθόδους string. Το body εκτελεί τον runtime έλεγχο. Η υπογραφή παρέχει πληροφορία στον compiler και δεν επαληθεύει ότι το body είπε την αλήθεια.

### Από το unknown στο πεδίο που χρειάζομαι

```ts
type PaintingInput = { width: number };

function hasWidth(input: unknown): input is PaintingInput {
  // Κάθε έλεγχος δίνει πληροφορία για τον επόμενο.
  return (
    typeof input === "object" &&
    input !== null &&
    "width" in input &&
    typeof input.width === "number" &&
    Number.isInteger(input.width) &&
    input.width > 0
  );
}

function readWidth(input: unknown) {
  if (!hasWidth(input)) return null;
  // Από εδώ μπορώ να διαβάσω το width ως number.
  return input.width;
}
```

Το παράδειγμα ελέγχει μόνο το πλάτος. Η πραγματική `isPainting()` έχει περισσότερες απαιτήσεις, μεταξύ άλλων διαστάσεις, αναγνωριστικό και κατάλληλο URL. Η `isRecord()` βοηθά να διαβαστούν τα fields πριν γίνει αυτός ο έλεγχος.

> [!WARNING]
> Αν υποσχεθώ `input is PaintingInput` και επιστρέφω true για κάθε object, η TypeScript επιτρέπει το `input.width` ακόμη και όταν το πεδίο λείπει. Δοκιμάζω και αντίθετες περιπτώσεις, όπως `null`, `{}` και `{ width: "500" }`.

Ένα predicate μπορεί επίσης να περιορίσει τον τύπο στον κλάδο false. Στο παράδειγμα το όνομα `hasWidth` αφορά έγκυρο θετικό πλάτος. Όταν ξεκινάω από ήδη γνωστό union, χρειάζεται να προσέξω αν ο έλεγχος αντιστοιχεί ακριβώς στον τύπο που υπόσχομαι. Ένα αντικείμενο με αρνητικό number αποτυγχάνει εδώ, αλλά εξακολουθεί να ταιριάζει στο απλό σχήμα `{ width: number }`. Για τέτοιον έλεγχο από `unknown` χρησιμοποιώ τον θετικό κλάδο. Όταν χρειάζομαι αξιόπιστο narrowing και στους δύο κλάδους, κρατάω το predicate για τη μορφή και τον έλεγχο εύρους χωριστά.

- [TypeScript — Type predicates](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates)

## Συνηθισμένα λάθη

> [!WARNING]
> Η TypeScript εμπιστεύεται το ρητό predicate. Ελέγχω κάθε υποχρεωτικό πεδίο πριν επιστρέψω true.

## Εφαρμογή στο Portfolio

Οι isRecord και isPainting περιορίζουν τις τιμές που διαβάζει η gallery από το Cloudinary.

- [Κώδικας Portfolio — app/paintings/page.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/app/paintings/page.tsx#L40-L75)

## Πηγές

- [TypeScript — using type predicates](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Software Engineering - Runtime Validation]]. Το predicate μεταφέρει στον compiler το αποτέλεσμα του ελέγχου των πραγματικών δεδομένων.
