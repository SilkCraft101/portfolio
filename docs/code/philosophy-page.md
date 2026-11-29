# Φιλοσοφία

Στο `/essays/philosophy` συγκεντρώνω τα φιλοσοφικά δοκίμια μου. Η σελίδα χρησιμοποιεί `force-dynamic` και καλεί `getEssayCatalog("philosophy")` για τις δημοσιεύσεις στο Vercel Blob.

Κάθε κάρτα αντιστοιχεί σε ένα δοκίμιο και οδηγεί στο `/essays/philosophy/<slug>`. Ο τίτλος και ο προαιρετικός υπότιτλος προέρχονται από τον κοινό loader. Το responsive grid έχει μία στήλη στο `base`, δύο στο `md` και τρεις στο `lg`.

Οι διαθέσιμες κάρτες παραμένουν ορατές αν αποτύχει η ανάκτηση άλλων εγγραφών. Το `role="status"` χρησιμοποιείται για μήνυμα μερικής αποτυχίας και για μήνυμα κενού καταλόγου.

Ο σύνδεσμος "Πίσω στη Γραφή" επιστρέφει στην κεντρική σελίδα `/essays`. Η ελληνική ονομασία χρησιμοποιείται στον τίτλο της σελίδας και στα metadata, χωρίς αλλαγή του υπάρχοντος URL.

## Σχετικά αρχεία και πηγές

- [Philosophy route](../../app/essays/philosophy/page.tsx)
- [Ανάκτηση δοκιμίων](essays-lib.md)
- [Δυναμική διαδρομή δοκιμίου](essay-dynamic-route.md)
- [Vercel Blob](https://vercel.com/docs/vercel-blob)
- [React Conditional Rendering](https://react.dev/learn/conditional-rendering)
- [Chakra UI SimpleGrid](https://chakra-ui.com/docs/components/simple-grid)
