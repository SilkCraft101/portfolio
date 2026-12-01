# WorkGridItem

Το `components/work-grid-item.tsx` εμφανίζει μια κάρτα έργου με εικόνα, τίτλο και περιγραφή. Δέχεται `id`, `title`, `thumbnail` και `children` τύπου `ReactNode`. Ολόκληρη η κάρτα είναι ένα `Link` προς `/works/${id}`.

## Εικόνα και αλληλεπίδραση

Το `next/image` χρησιμοποιεί τον τίτλο ως `alt`. Η εικόνα εμφανίζεται τετράγωνη με `aspectRatio: "1 / 1"` και `objectFit: "cover"`. Το `overflow="hidden"` κρατά τη μεγέθυνση του hover μέσα στο πλαίσιο.
Το `thumbnail` προέρχεται από το Cloudinary και είναι ανεξάρτητο από τη Hero Image της αναλυτικής παρουσίασης του έργου.

Η κάρτα μετακινείται ελαφρά στο hover και έχει ορατό περίγραμμα στο `focus-within`. Το `prefers-reduced-motion: reduce` απενεργοποιεί τις μεταβάσεις και τις μετακινήσεις.

Το thumbnail χρησιμοποιεί `loading="eager"`, καθώς η υπάρχουσα κάρτα βρίσκεται στο αρχικό ορατό τμήμα της σελίδας.

Με την προσθήκη περισσότερων έργων, το Eager Loading θα πρέπει να περιοριστεί στις αρχικά ορατές κάρτες.

## Σχετικά αρχεία και πηγές

- [work-grid-item.tsx](../../components/work-grid-item.tsx)
- [Works Page](works-page.md)
- [devaslife WorkGridItem, βάση της προσαρμογής](https://github.com/craftzdog/craftzdog-homepage/blob/master/components/grid-item.js)
- [Next.js Link](https://nextjs.org/docs/app/api-reference/components/link)
- [Next.js Image](https://nextjs.org/docs/app/api-reference/components/image)
- [Chakra UI Conditional Styles](https://chakra-ui.com/docs/styling/conditional-styles)
- [MDN prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
