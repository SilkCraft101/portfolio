# Separators

Χρησιμοποιώ το `Separator` του Chakra UI απευθείας στις σελίδες όπου αλλάζει η ενότητα. Το `border.subtle` κρατά διακριτικό τον διαχωρισμό σε Light και Dark Mode. Το `my` ρυθμίζει το κατακόρυφο κενό όπου χρειάζεται και το `w="full"` καταλαμβάνει το διαθέσιμο πλάτος του γονικού στοιχείου.

| Χρήση                                            | Σελίδες                                                                                                                                                                                                                                                  |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ανάμεσα σε Hero και About                        | [Αρχική](../../app/page.tsx)                                                                                                                                                                                                                             |
| Πριν από την ενότητα για τον αυτισμό και τη ΔΕΠΥ | [About](../../app/about/page.tsx)                                                                                                                                                                                                                        |
| Μετά την εισαγωγή, πριν από το grid              | [Works](../../app/works/page.tsx), [Essays](../../app/essays/page.tsx), [Learning](../../app/essays/learning/page.tsx), [Philosophy](../../app/essays/philosophy/page.tsx), [Music](../../app/music/page.tsx), [Paintings](../../app/paintings/page.tsx) |
| Μετά τον τίτλο και τον προαιρετικό υπότιτλο      | [Δοκίμιο](../../app/essays/%5Bcategory%5D/%5Bslug%5D/page.tsx)                                                                                                                                                                                           |
| Πριν από τον BandLab player                      | [Drill Beats](../../app/music/old_music/page.tsx), [Lo-Fi και Liminal](../../app/music/current_music/page.tsx)                                                                                                                                           |

## Πηγές

- [Chakra UI Separator, Usage](https://chakra-ui.com/docs/components/separator)
- [Chakra UI Spacing](https://chakra-ui.com/docs/styling/style-props/spacing)

## Navbar Separator

Διατηρώ το κάτω περίγραμμα του Navbar μέσω του Semantic Token `border.subtle`.

Ενσωματώνω τη διακοσμητική γιρλάντα Sakura μέσω του ανεξάρτητου component `SakuraSeparator`.

- Χρησιμοποιώ absolute positioning σε σχέση με το Navbar.
- Ευθυγραμμίζω το κεντρικό κλαδί με τη γραμμή του Separator μέσω `translateY(-30%)`.
- Παρακολουθώ το διαθέσιμο πλάτος μέσω ResizeObserver.
- Υπολογίζω δυναμικά τον απαιτούμενο αριθμό SVG instances.
- Διατηρώ τις αρχικές αναλογίες κάθε SVG instance.
- Αποτρέπω την οριζόντια υπερχείλιση μέσω `overflow="hidden"`.
- Διατηρώ τη διακοσμητική λειτουργία ανεξάρτητη από τη λειτουργία πλοήγησης.
- Αποτρέπω την παρεμβολή στις αλληλεπιδράσεις του χρήστη μέσω `pointerEvents="none"`.

Η δυναμική επανάληψη επιτρέπει στη γιρλάντα να καλύπτει ολόκληρο το πλάτος του Separator, ανεξάρτητα από τις διαστάσεις του viewport.

## Σχετική τεχνική τεκμηρίωση

- [Navbar](navbar.md)
- [Sakura Garland](sakura-garland.md)
