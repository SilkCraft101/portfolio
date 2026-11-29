# Γραφή

Το `app/essays/page.tsx` είναι η κεντρική σελίδα της Γραφής. Μετά την εισαγωγή, τέσσερις κάρτες οδηγούν στις αντίστοιχες θεματικές ενότητες:

- [Πώς Μαθαίνουμε](learning-page.md)
- [Φιλοσοφία](philosophy-page.md)
- [Νευροδιαφορετικότητα](neurodiversity-page.md)
- [Συνειδητή Ζωή](intentional-living-page.md)

Το `SimpleGrid` εμφανίζει μία στήλη στο `base` και δύο από το `md`. Τα semantic tokens `learningCard` και `philosophyCard` προσαρμόζουν το φόντο των καρτών στο θέμα. Οι κάρτες χρησιμοποιούν `next/link` για την πλοήγηση.

Η σελίδα ορίζει τα δικά της metadata. Η ανάκτηση δοκιμίων γίνεται στους καταλόγους των κατηγοριών.

Διατηρώ το υπάρχον URL `/essays`, ανεξάρτητα από την ελληνική ονομασία της σελίδας.

## Σχετικά αρχεία και πηγές

- [Essays route](../../app/essays/page.tsx)
- [Provider και semantic tokens](provider.md)
- [Δημοσίευση δοκιμίων](publishing-essays.md)
- [Μαθησιακή τεκμηρίωση](../learning/README.md)
