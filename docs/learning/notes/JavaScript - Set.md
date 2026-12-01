---
tags:
  - programming/javascript
---

## Με απλά λόγια

Το Set κρατά μοναδικές τιμές.

Πριν προσθέσω ένα slug στη λίστα, κοιτάζω αν το έχω συναντήσει.

## Παράδειγμα

```js
const seen = new Set(["learning"]);
seen.add("learning");
console.log(seen.size); // 1
```

Το add επιστρέφει το ίδιο Set. Με has ελέγχω την παρουσία και με size βλέπω πόσες τιμές κρατάει.

## Τι κρατάω στο Set και με ποια σειρά

Ο constructor δέχεται ένα iterable. Με `new Set(["intro", "notes", "intro"])` παίρνω δύο εγγραφές, με σειρά πρώτης εισαγωγής. Η `size` είναι ιδιότητα, ενώ η `has("intro")` δίνει boolean. Αν προσθέσω ξανά το ίδιο string, η θέση δεν αλλάζει. Αν πρώτα το διαγράψω και μετά το προσθέσω, μπαίνει στο τέλος.

### Αφαίρεση, καθάρισμα και iteration

```js
// Τα διπλά slugs συγχωνεύονται κατά τη δημιουργία.
const seenSlugs = new Set(["intro", "notes", "intro"]);
console.log(seenSlugs.has("notes")); // true

// Η delete αναφέρει αν βρήκε τιμή για διαγραφή.
console.log(seenSlugs.delete("intro")); // true
console.log(seenSlugs.delete("intro")); // false
seenSlugs.add("intro");

for (const slug of seenSlugs) {
  console.log(slug); // Πρώτα notes, μετά intro.
}

seenSlugs.clear();
console.log(seenSlugs.size); // 0
```

Η `add()` επιστρέφει το ίδιο Set, οπότε μπορώ να γράψω `seenSlugs.add("a").add("b")`. Η `clear()` αδειάζει όλο το Set και επιστρέφει `undefined`. Αν χρειάζομαι array για τις επόμενες λειτουργίες, το `[...seenSlugs]` αντιγράφει τις τιμές με τη σειρά της εισαγωγής.

### Γιατί χρησιμοποιώ δύο διαφορετικά Set στο Portfolio

Στον κατάλογο, το `seenSlugs` ξεκινά από τα slugs που πρέπει ήδη να αποκλειστούν. Αν βρω δεύτερη καταχώρηση για το ίδιο slug, την παραλείπω. Στη `collectPages()` το `seenCursors` καλύπτει άλλη περίπτωση. Αν μια υπηρεσία επιστρέψει ξανά cursor που έχει ήδη χρησιμοποιηθεί για συνέχεια, απορρίπτω τη σελιδοποίηση. Η ίδια ιδιότητα της μοναδικότητας δίνει διαφορετική απόφαση ανάλογα με το τι σημαίνει η τιμή.

Δοκιμή. Αν αφαιρέσω τη γραμμή `seenSlugs.add("intro")` μετά τις διαγραφές, τι θα εμφανίσει το loop πριν από το clear;

- [ECMAScript — Set constructor](https://tc39.es/ecma262/multipage/keyed-collections.html#sec-set-constructor)
- [ECMAScript — add](https://tc39.es/ecma262/multipage/keyed-collections.html#sec-set.prototype.add)
- [ECMAScript — has](https://tc39.es/ecma262/multipage/keyed-collections.html#sec-set.prototype.has)
- [ECMAScript — delete](https://tc39.es/ecma262/multipage/keyed-collections.html#sec-set.prototype.delete)
- [ECMAScript — clear](https://tc39.es/ecma262/multipage/keyed-collections.html#sec-set.prototype.clear)
- [ECMAScript — size](https://tc39.es/ecma262/multipage/keyed-collections.html#sec-get-set.prototype.size)
- [ECMAScript — iteration](https://tc39.es/ecma262/multipage/keyed-collections.html#sec-set.prototype-@@iterator)

## Συνηθισμένα λάθη

> [!WARNING]
> Δύο αντικείμενα με τα ίδια πεδία είναι διαφορετικές αναφορές. Για τα δοκίμια αποθηκεύω το string του slug.

## Εφαρμογή στο Portfolio

Η selectBlobEssayEntries ξεκινά με τα αποκλειόμενα slugs και καταγράφει κάθε slug που περνά τους ελέγχους. Η collectPages χρησιμοποιεί άλλο Set για τους cursors.

- [Κώδικας Portfolio — lib/essay-utils.ts](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/lib/essay-utils.ts#L29-L44)

## Πηγές

- [ECMAScript — set objects](https://tc39.es/ecma262/multipage/keyed-collections.html#sec-set-objects)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[JavaScript - Συγκέντρωση αποτελεσμάτων με cursor]]. Το Set των cursors προστατεύει το loop από επανάληψη σελίδων.
