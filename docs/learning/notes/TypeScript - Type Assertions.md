---
tags:
  - programming/typescript
---

## Ορισμός

Το value as Type δηλώνει στο TypeScript πώς να αντιμετωπίσει μια τιμή.

## Με απλά λόγια

Χρησιμοποιώ assertion όταν υπάρχει πληροφορία για το αποτέλεσμα που ο compiler δεν μπορεί να συμπεράνει.

## Παράδειγμα

```ts
// Διαβάζω τα πεδία ως unknown μετά τον έλεγχο μορφής.
const input: unknown = { title: "Demo" };
if (typeof input === "object" && input !== null && !Array.isArray(input)) {
  const metadata = input as Record<string, unknown>;
  console.log(metadata.title);
}
```

Ο runtime έλεγχος εξετάζει τη γενική μορφή και η assertion επιτρέπει να διαβάσω κλειδιά ως unknown.

## Τι έχω ελέγξει μέχρι εδώ

Ο έλεγχος για non-null object χωρίς array επιτρέπει να εξετάσω τα πεδία. Το `as Record<string, unknown>` περιγράφει αυτό το ενδιάμεσο στάδιο. Για να κάνω `title.trim()`, χρειάζομαι ακόμη `typeof title === "string"`.

## Συνηθισμένα λάθη

> [!WARNING]
> Η assertion δεν κάνει cast στο runtime. Ελέγχω το title πριν το χρησιμοποιήσω ως string.

## Εφαρμογή στο Portfolio

Η parseEssay αντιμετωπίζει αρχικά το data ως unknown και κάνει assertion για Record μετά τους ελέγχους μορφής.

- [Κώδικας Portfolio — lib/essay-parser.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-parser.ts#L41-L56)

## Πηγές

- [TypeScript — type assertions](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions)

## Σχετικές γνώσεις

- **Σχετική έννοια.** [[TypeScript - Record Utility Type]]. Με unknown ως τύπο τιμής, το metadata παραμένει υπό έλεγχο μέχρι να διαβαστεί συγκεκριμένο πεδίο.
