# Project Features

**Αρχείο:** `components/project-features.tsx`

## Σκοπός

Το component αναλαμβάνει την παρουσίαση των βασικών λειτουργιών κάθε έργου στην ενότητα Solution & Key Features.

## Λειτουργία

Το component δέχεται ως prop ένα αντικείμενο τύπου `Project` και χρησιμοποιεί τη μέθοδο `map()` για τη δημιουργία μιας κάρτας για κάθε feature.

Κάθε κάρτα περιλαμβάνει:

- Εικονίδιο.
- Τίτλο.
- Περιγραφή.

## Dynamic Icon Mapping

Η επιλογή του εικονιδίου πραγματοποιείται δυναμικά μέσω του αντικειμένου `projectIcons`.

```tsx
const FeatureIcon = projectIcons[feature.icon];
```

Χρησιμοποιώ την τιμή του `feature.icon` ως κλειδί για την πρόσβαση στο αντίστοιχο React Component.

Στη συνέχεια, αποδίδω το component μέσω JSX.

```tsx
<Icon boxSize={7} color="accent" aria-hidden="true">
  <FeatureIcon />
</Icon>
```

Ο τύπος `ProjectIconKey` διασφαλίζει κατά το Type Checking ότι κάθε feature χρησιμοποιεί ένα διαθέσιμο αναγνωριστικό εικονιδίου.

## Responsive Design

Χρησιμοποιώ το `SimpleGrid` του Chakra UI για την προσαρμογή της διάταξης στις διαφορετικές διαστάσεις οθόνης.

| Breakpoint | Στήλες |
| ---------- | -----: |
| base       |      1 |
| md         |      2 |
| lg         |      3 |

## Color Mode

Τα εικονίδια χρησιμοποιούν το semantic token `accent`, ενώ οι περιγραφές χρησιμοποιούν το `fg.muted`.

Με αυτόν τον τρόπο, τα χρώματα προσαρμόζονται αυτόματα στο ενεργό Color Mode.

## Accessibility

Τα εικονίδια έχουν διακοσμητικό χαρακτήρα, καθώς ο τίτλος και η περιγραφή παρέχουν ήδη την απαραίτητη πληροφορία.

Χρησιμοποιώ το `aria-hidden="true"` ώστε να αποφεύγεται η περιττή ανακοίνωση των εικονιδίων από τους screen readers.

## Αιτιολόγηση σχεδιασμού

Ο διαχωρισμός της παρουσίασης των features σε ανεξάρτητο component επιτρέπει:

- Την επαναχρησιμοποίηση του component σε διαφορετικά έργα.
- Τον διαχωρισμό των δεδομένων από την παρουσίαση.
- Την προσθήκη νέων λειτουργιών χωρίς αλλαγή της λογικής παρουσίασης.
- Την ευκολότερη συντήρηση της δυναμικής διαδρομής.

## Σχετική τεχνική τεκμηρίωση

- [Project Icons](project-icons.md)
- [Project Data Model](project-lib.md)
- [Project Dynamic Route](project-dynamic-route.md)

## Μαθησιακές σημειώσεις

- [React - Dynamic Components](../learning/notes/React%20-%20Dynamic%20Components.md)
- [React - Dynamic Icon Mapping](../learning/notes/React%20-%20Dynamic%20Icon%20Mapping.md)
- [React - Component Composition](../learning/notes/React%20-%20Component%20Composition.md)
- [Chakra - SimpleGrid](../learning/notes/Chakra%20-%20SimpleGrid.md)
- [Chakra - Icon](../learning/notes/Chakra%20-%20Icon.md)
