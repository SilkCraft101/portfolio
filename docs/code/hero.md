# Hero

Το `components/hero.tsx` αποτελεί την εισαγωγή της αρχικής σελίδας.
Παρουσιάζω την ιδιότητα μου ως Indie Developer, Artist και Writer,
το εκπαιδευτικό μου υπόβαθρο και τα ενδιαφέροντα μου.

## Δομή

- Το όνομα μου είναι το `h1`. Ο επόμενος τίτλος είναι `h2` και το `Hobbies` εμφανίζεται κάτω από την εισαγωγή.
- Το `Flex` τοποθετεί το όνομα και την ιδιότητα δίπλα στην κυκλική εικόνα προφίλ.
- Το κουμπί **My Portfolio** οδηγεί στο `/works`. Το `Button` με `asChild` εφαρμόζει τα styles στο `Link`.
- Τα responsive props χρησιμοποιούν `base` και `md`.
- Τα χρώματα προέρχονται από τα Semantic Tokens, με `accent/10` στο φόντο του χαιρετισμού.

## Profile Pictures

Η προσωπική οπτική ταυτότητα ακολουθεί την ιαπωνική αισθητική Sumi-e και Washi, με κεντρικό στοιχείο το παραδοσιακό φανάρι Chōchin.

- Light Mode: Ημερήσια εκδοχή.
- Dark Mode: Νυχτερινή εκδοχή με θερμή λάμψη.

### Τεχνικές αποφάσεις

- Χρήση δύο `next/image` components.
- Εναλλαγή εικόνων μέσω Conditional Styling του Chakra UI.
- Χρήση `display` και `_dark` στους γονείς `Box`.
- Διατήρηση του Hero ως Server Component χωρίς πρόσθετο React Hook.
- Αρχικές διαστάσεις 144 × 144 px.
- Κυκλική εμφάνιση μέσω του κοινού `imageStyle`.
- Κατακόρυφη μετατόπιση 20 px μέσω `translateY()`.
- Εναλλακτικό κείμενο για προσβασιμότητα.
- Φιλοξενία στο Cloudinary, επιτρεπόμενη μέσω `remotePatterns`.

### Βελτιστοποίηση εικόνων

Οι εικόνες προέλευσης μετατρέπονται σε WebP με ανάλυση 384 × 384 px μέσω Cloudinary URL Transformations.

| Εικόνα | Αρχικό μέγεθος | Τελικό μέγεθος | Μείωση |
| ------ | -------------: | -------------: | -----: |
| Light  |       3,08 MiB |      25,92 KiB | 99,18% |
| Dark   |       2,71 MiB |      18,45 KiB | 99,33% |

## Σχετικά αρχεία και πηγές

- [hero.tsx](../../components/hero.tsx)
- [Hobbies](hobbies.md)
- [Ρυθμίσεις Next.js](next-config.md)
- [Μαθησιακή τεκμηρίωση](../learning/README.md)
- [Chakra UI — Dark Mode](https://chakra-ui.com/docs/styling/dark-mode)
