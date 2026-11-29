# Βοηθητικές συναρτήσεις δοκιμίων

## Ρόλος

Ο τύπος `EssayCategory` περιορίζει τις επιτρεπόμενες κατηγορίες της Γραφής:

- `learning` — Πώς Μαθαίνουμε.
- `philosophy` — Φιλοσοφία.
- `neurodiversity` — Νευροδιαφορετικότητα.
- `intentional-living` — Συνειδητή Ζωή.

Το `lib/essay-utils.ts` περιέχει καθαρές συναρτήσεις για τη μορφή slug/pathname, deduplication, περιορισμένη παράλληλη εργασία και pagination. Οι συναρτήσεις ελέγχονται χωρίς πρόσβαση σε Vercel.

- `isValidEssaySlug` δέχεται πεζά λατινικά, αριθμοί και μονές παύλες ανάμεσα σε τμήματα.
- `slugFromBlobPathname` δέχεται μόνο ακριβές prefix κατηγορίας και flat filename `.md`.
- `selectBlobEssayEntries` κρατά ένα entry ανά slug και δέχεται slugs που υπερισχύουν από τοπική πηγή.
- `mapSettledBatches` εκτελεί mapper σε batches και επιστρέφει `PromiseSettledResult`, άρα μεμονωμένη απόρριψη δεν ακυρώνει τα άλλα αποτελέσματα.
- `collectPages` ακολουθεί `cursor` όσο `hasMore` και απορρίπτει αν λείπει ή επαναλαμβάνεται cursor.

## Σχετικά αρχεία και πηγές

Τα [υπάρχοντα tests](../../tests/essay-utils.test.mts) καλύπτουν path validation, deduplication, τερματισμό pagination και μέγιστο concurrency.

- [essay-utils.ts](../../lib/essay-utils.ts)
- [Ανάκτηση δοκιμίων](essays-lib.md)
- [MDN Promise.allSettled](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)
- [Vercel Blob SDK, list](https://vercel.com/docs/vercel-blob/using-blob-sdk#list)
