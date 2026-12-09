# Project Technologies

## Σκοπός

Το `components/project-technologies.tsx` παρουσιάζει τις τεχνολογίες κάθε έργου ως ξεχωριστά tags μέσα στο Project Hero, αμέσως μετά το Project Metadata.

## Δεδομένα

Οι τεχνολογίες προέρχονται από το πεδίο `project.technologies` τύπου `string[]`.

Η μέθοδος `map()` δημιουργεί δυναμικά ένα `Badge` για κάθε τεχνολογία, χρησιμοποιώντας το όνομά της ως React key.

## Διάταξη και εμφάνιση

- Χρήση `Badge` του Chakra UI με `variant="outline"`.
- Χρήση `Wrap` για αυτόματη αναδίπλωση των tags.
- Διακριτικό περίγραμμα μέσω `borderWidth="1px"`.
- Χρήση του Semantic Token `border` για το περίγραμμα.
- Χρήση του Semantic Token `fg` για ενισχυμένη αναγνωσιμότητα του κειμένου.
- Στρογγυλοποίηση μέσω `borderRadius="md"`.
- Συμπαγής εμφάνιση μέσω `px={3}` και `py={1}`.
- Τυπογραφία με `fontSize="xs"` και `fontWeight="medium"`.
- Συμβατότητα με Light και Dark Mode.

## Επαναχρησιμοποίηση

Το component λαμβάνει το αντικείμενο `Project` μέσω props και δεν περιέχει στατικά δεδομένα τεχνολογιών.

## Σχετικά αρχεία

- [project-technologies.tsx](../../components/project-technologies.tsx)
- [Δεδομένα έργων](project-lib.md)
- [Δυναμική διαδρομή έργου](project-dynamic-route.md)
