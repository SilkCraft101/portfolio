# Project Technologies

## Σκοπός

Το `components/project-technologies.tsx` παρουσιάζει τις τεχνολογίες κάθε έργου ως ξεχωριστά tags κάτω από το Project Metadata.

## Δεδομένα

Οι τεχνολογίες προέρχονται από το πεδίο `project.technologies` τύπου `string[]`.

Η μέθοδος `map()` δημιουργεί δυναμικά ένα `Badge` για κάθε τεχνολογία, χρησιμοποιώντας το όνομά της ως React key.

## Διάταξη και εμφάνιση

- Χρήση `Badge` του Chakra UI.
- Χρήση `Wrap` για αυτόματη αναδίπλωση των tags.
- Στρογγυλεμένο περίγραμμα μέσω `borderRadius="full"`.
- Χρήση του Semantic Token `accent` για το περίγραμμα.
- Συμβατότητα με Light και Dark Mode.

## Επαναχρησιμοποίηση

Το component λαμβάνει το αντικείμενο `Project` μέσω props και δεν περιέχει στατικά δεδομένα τεχνολογιών.

## Σχετικά αρχεία

- [project-technologies.tsx](../../components/project-technologies.tsx)
- [Δεδομένα έργων](project-lib.md)
- [Δυναμική διαδρομή έργου](project-dynamic-route.md)
