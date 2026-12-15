# Project Problem & Goals

Το `ProjectProblemGoals` είναι ένα επαναχρησιμοποιήσιμο component που παρουσιάζει το πρόβλημα και τους στόχους κάθε έργου.

## Props

| Prop      | Τύπος     | Περιεχόμενο        |
| --------- | --------- | ------------------ |
| `project` | `Project` | Δεδομένα του έργου |

Το component χρησιμοποιεί τα πεδία `project.problem` και `project.goals` από το κεντρικό μοντέλο `Project`.

## Τεχνικές αποφάσεις

- Χρήση `SimpleGrid` με μία στήλη στο mobile και δύο από το breakpoint `md`.
- Χρήση `Stack` και `HStack` για την οργάνωση του περιεχομένου.
- Χρήση του Semantic Token `bg.card` για την κοινή χρωματική επιφάνεια των καρτών ανά Color Mode.
- Αυτόματη προσαρμογή στο Light και Dark Mode.
- Δυναμική δημιουργία της λίστας στόχων μέσω `map()`.
- Χρήση `List.Indicator` και `LuCheck` αντί συμβατικών bullets.
- Διατήρηση της σημασιολογικής δομής της λίστας.
- Διατήρηση του component ως Server Component.
- Κοινή στρογγυλοποίηση (`lg`) και εσωτερικό περιθώριο (`p={5}`) για τις δύο κάρτες.

## Επαλήθευση

Η εμφάνιση ελέγχθηκε επιτυχώς σε:

- Desktop Light Mode.
- Desktop Dark Mode.
- Mobile Light Mode.
- Mobile Dark Mode.

## Σχεδιαστική απόφαση

Το πρόβλημα παρουσιάζεται ως ενιαίο κείμενο αντί αριθμημένης λίστας, διατηρώντας την υπάρχουσα δομή του μοντέλου `Project`.

## Σχετικά αρχεία

- [ProjectProblemGoals](../../components/project-problem-goals.tsx)
- [Project Section](project-section.md)
- [Project Model](project-lib.md)
- [Project Dynamic Route](project-dynamic-route.md)
