# Πώς Μαθαίνουμε

Στο `/essays/learning` συγκεντρώνω τα δοκίμια μου για τη μάθηση, τη μνήμη και τη γνωστική ψυχολογία. Το `force-dynamic` επιτρέπει στο `getEssayCatalog("learning")` να ανακτά τον κατάλογο σε κάθε νέο request.

Το δοκίμιο `i-techni-tou-na-mathaineis` διαβάζεται από το repo και έχει προτεραιότητα στον κατάλογο. Τα υπόλοιπα προέρχονται από το Vercel Blob. Κάθε διαθέσιμη εγγραφή εμφανίζει τίτλο και προαιρετικό υπότιτλο, με σύνδεσμο προς `/essays/learning/<slug>`. Το grid έχει μία, δύο και τρεις στήλες στα `base`, `md` και `lg`.

Μερική αποτυχία ανάκτησης εμφανίζει μήνυμα με `role="status"` και διατηρεί τις διαθέσιμες κάρτες. Όταν δεν απομένει καμία εγγραφή, εμφανίζεται και μήνυμα κενού καταλόγου.

Ο σύνδεσμος "Πίσω στη Γραφή" επιστρέφει στην κεντρική σελίδα `/essays`. Η ελληνική ονομασία χρησιμοποιείται στον τίτλο της σελίδας και στα metadata, χωρίς αλλαγή του υπάρχοντος URL.

## Σχετικά αρχεία και πηγές

- [Learning route](../../app/essays/learning/page.tsx)
- [Τοπικό δοκίμιο](../../content/essays/learning/i-techni-tou-na-mathaineis.md)
- [Ανάκτηση δοκιμίων](essays-lib.md)
- [Δημοσίευση δοκιμίων](publishing-essays.md)
- [React Conditional Rendering](https://react.dev/learn/conditional-rendering)
- [Vercel Blob SDK](https://vercel.com/docs/vercel-blob/using-blob-sdk)
