# Works Page

Στο `/works` παρουσιάζω τα τεχνικά έργα μου και τη μαθησιακή διαδικασία πίσω από αυτά. Το `app/works/page.tsx` ορίζει τα metadata και χρησιμοποιεί `main#main-content` ως στόχο του skip link.

Μετά την εισαγωγή, το `SimpleGrid` εμφανίζει μία στήλη στο `base` και δύο από το `md`. Οι κάρτες παράγονται από το `projects.map()`, με το `slug` ως React key και ως αναγνωριστικό του συνδέσμου προς `/works/[slug]`. Προς το παρόν ο κατάλογος περιέχει το Portfolio.

Η καταχώρηση νέου έργου γίνεται στο `lib/projects.ts`. Η ίδια καταχώρηση τροφοδοτεί την κάρτα και τη σελίδα του έργου.

## Σχετικά αρχεία

- [Works route](../../app/works/page.tsx)
- [Δεδομένα έργων](project-lib.md)
- [Κάρτα έργου](work-grid-item.md)
- [Δυναμική διαδρομή έργου](project-dynamic-route.md)

## Πηγές

- [Next.js Metadata and OG images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)
- [Chakra UI SimpleGrid](https://chakra-ui.com/docs/components/simple-grid)
- [Chakra UI Responsive Design](https://chakra-ui.com/docs/styling/responsive-design)
- [Next.js Linking and Navigating](https://nextjs.org/docs/app/getting-started/linking-and-navigating)
