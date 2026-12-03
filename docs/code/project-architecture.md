# Project Architecture

**Αρχείο:** `components/project-architecture.tsx`

## Σκοπός

Το component αναλαμβάνει την παρουσίαση της αρχιτεκτονικής και των τεχνολογιών κάθε έργου.

## Λειτουργία

Δέχεται ως prop ένα αντικείμενο τύπου `Project` και παρουσιάζει δυναμικά:

- Κατηγορίες αρχιτεκτονικών ευθυνών.
- Περιγραφές των κατηγοριών.
- Τεχνολογίες μέσω Technology Tags.
- Προαιρετικό αρχιτεκτονικό διάγραμμα Mermaid.

## Responsive Design

Χρησιμοποιώ το `SimpleGrid` του Chakra UI για την προσαρμογή της διάταξης των καρτών.

| Breakpoint | Στήλες |
| ---------- | -----: |
| base       |      1 |
| md         |      2 |
| lg         |      3 |

Το `Wrap` επιτρέπει την αυτόματη αναδίπλωση των Technology Tags όταν δεν επαρκεί το διαθέσιμο πλάτος.

## Dynamic Architecture Diagram

Το αρχιτεκτονικό διάγραμμα παρέχεται μέσω του προαιρετικού property `architectureDiagram` του μοντέλου `Project`.

```tsx
{project.architectureDiagram && (
  <MermaidDiagram definition={project.architectureDiagram} />
)}
```

Χρησιμοποιώ Conditional Rendering ώστε το διάγραμμα να εμφανίζεται μόνο όταν υπάρχει αντίστοιχος ορισμός.

## Color Mode

Οι κάρτες χρησιμοποιούν τα Semantic Tokens του Chakra UI.

Η διαχείριση της χρωματικής εμφάνισης του διαγράμματος πραγματοποιείται από την ανεξάρτητη υποδομή Mermaid.

## Αιτιολόγηση σχεδιασμού

- Διαχωρισμός δεδομένων και παρουσίασης.
- Επαναχρησιμοποίηση σε διαφορετικά έργα.
- Ανεξάρτητη διαχείριση διαγραμμάτων.
- Αποφυγή στατικών εξαρτήσεων από συγκεκριμένο έργο.
- Ευκολότερη συντήρηση της δυναμικής διαδρομής.

## Εκκρεμότητες

- Βελτίωση αναγνωσιμότητας διαγραμμάτων σε Mobile.
- Υποστήριξη μεγέθυνσης διαγραμμάτων.
- Διαγράμματα ροής δεδομένων.
- Υποστήριξη αποσπασμάτων κώδικα.

## Σχετική τεχνική τεκμηρίωση

- [Project Data Model](project-lib.md)
- [Project Dynamic Route](project-dynamic-route.md)
- [Mermaid Diagram](mermaid-diagram.md)
- [Project Diagrams](project-diagrams.md)
- [Mermaid Theme](mermaid-theme.md)
- [Mermaid Renderer](mermaid-renderer.md)
