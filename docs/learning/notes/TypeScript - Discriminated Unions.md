---
tags:
  - programming/typescript
---

## Ορισμός

Ένα discriminated union έχει κοινή ιδιότητα με διαφορετική literal τιμή σε κάθε παραλλαγή.

## Με απλά λόγια

Από την κατάσταση ξέρω ποια πεδία μπορώ να διαβάσω.

## Παράδειγμα

```ts
// Ελέγχω status πριν διαβάσω value ή reason.
type Result = { status: "ok"; value: string }
  | { status: "error"; reason: Error };
function describe(result: Result) {
  return result.status === "ok" ? result.value : result.reason.message;
}
```

Με τον έλεγχο status το TypeScript περιορίζει τον τύπο στο κατάλληλο μέλος του union.

## Ποιο πεδίο χρησιμοποιώ σε κάθε κλάδο

Αρχίζω με `result.status`. Αν είναι `"rejected"`, χειρίζομαι το σφάλμα και επιστρέφω. Μετά το early return έχει απομείνει μόνο η περίπτωση `"fulfilled"`, οπότε μπορώ να διαβάσω `value` χωρίς assertion.

## Συνηθισμένα λάθη

> [!WARNING]
> Κρατάω διαφορετική literal τιμή για κάθε περίπτωση. Το γενικό string δεν περιγράφει μόνο του αυτή τη σχέση.

## Εφαρμογή στο Portfolio

Το rejected δίνει reason. Μετά το early return ο κώδικας ξέρει ότι μπορεί να διαβάσει το value του fulfilled αποτελέσματος.

- [Κώδικας Portfolio — lib/essays.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essays.ts#L207-L223)

## Πηγές

- [TypeScript — discriminated unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[JavaScript - Promise.allSettled()]]. Ο runner της παρτίδας παρέχει τις δύο πραγματικές παραλλαγές.
