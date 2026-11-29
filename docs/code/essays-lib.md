# Ανάκτηση δοκιμίων

Το `lib/essays.ts` είναι `server-only` και συγκεντρώνει την πρόσβαση στα τοπικά Markdown και στο Vercel Blob.

Ο κοινός μηχανισμός ανάκτησης εξυπηρετεί τις τέσσερις θεματικές ενότητες της Γραφής: `learning`, `philosophy`, `neurodiversity` και `intentional-living`. Η προσθήκη των νέων κατηγοριών δεν απαιτεί αλλαγή στον loader, καθώς το Blob prefix προκύπτει δυναμικά από την παράμετρο `category`.

## Κατάλογος

Το `getEssayCatalog(category)` διαβάζει πρώτα το συγκεκριμένο τοπικό δοκίμιο του Learning. Το slug του εξαιρείται από τα αποτελέσματα Blob ακόμη και όταν αποτύχει η τοπική ανάγνωση.

Η λίστα των Blobs διαβάζεται με pagination και prefix ανά κατηγορία. Κρατάω μία έγκυρη εγγραφή ανά slug και διαβάζω μέχρι τέσσερα αρχεία παράλληλα για τα metadata. Τα `blobUnavailable`, `localUnavailable` και `failedEntries` επιτρέπουν στις σελίδες να δείχνουν τις διαθέσιμες εγγραφές μαζί με ένδειξη προβλήματος.

## Μεμονωμένο δοκίμιο

Το `getEssay(category, slug)` ελέγχει το slug και χρησιμοποιεί React `cache` ώστε η σελίδα και τα metadata να μοιράζονται το αποτέλεσμα. Για το τοπικό Learning δοκίμιο δοκιμάζει Blob fallback μόνο όταν λείπει το τοπικό αρχείο (`ENOENT`). Η επαφή με το Blob γίνεται μέσω του ακριβούς pathname και με `access: "public"`.

## Όρια και χειρισμός σφαλμάτων

- Ο τίτλος δέχεται έως 200 χαρακτήρες και έχει fallback το slug. Ο υπότιτλος δέχεται έως 500 χαρακτήρες και έχει fallback κενό string.
- Το όριο 1 MiB ελέγχεται στο μέγεθος του αρχείου ή του Blob και ξανά στο κείμενο ως UTF-8. Η ανάγνωση metadata απαιτεί ολόκληρο το Markdown ανά εγγραφή.
- Τα logs για αποτυχία του Blob listing αποκρύπτουν γνωστές τιμές ευαίσθητων μεταβλητών περιβάλλοντος.

Για τοπική ανάπτυξη, αν το Vercel CLI αναφέρει ότι λείπουν τα Blob credentials σε συνδεδεμένο project, ανανεώνω το `.env.local` με `npx vercel env pull .env.local` και επανεκκινώ τον development server. Έτσι ανανεώνεται το τοπικό OIDC token.

## Σχετικά αρχεία και πηγές

- [essays.ts](../../lib/essays.ts)
- [Έλεγχοι slug και pagination](essay-utils.md)
- [YAML Frontmatter parser](essay-parser.md)
- [Vercel Blob SDK](https://vercel.com/docs/vercel-blob/using-blob-sdk)
- [MDN Response.text()](https://developer.mozilla.org/en-US/docs/Web/API/Response/text)
- [Node.js fsPromises.readFile()](https://nodejs.org/api/fs.html#fspromisesreadfilepath-options)
- [Node.js process.cwd()](https://nodejs.org/api/process.html#processcwd)
- [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
