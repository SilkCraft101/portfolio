# Project Architecture

**Αρχείο:** `components/project-architecture.tsx`

## Σκοπός

Παρουσίαση της αρχιτεκτονικής και των τεχνολογιών κάθε έργου μέσω τεσσάρων ανεξάρτητων καρτών.

## Δομή

- Technology Stack: Συμπαγής παρουσίαση βασικών τεχνολογιών και του ρόλου τους.
- System Architecture: Αρχιτεκτονικό διάγραμμα Mermaid.
- Data Flow: Διάγραμμα ροής δεδομένων.
- Implementation Highlights: Επιλεγμένα αποσπάσματα κώδικα και τεχνικές επεξηγήσεις.

## Responsive Design

Χρησιμοποιώ το `SimpleGrid` του Chakra UI για την προσαρμογή της διάταξης στο διαθέσιμο πλάτος.

| Breakpoint | Στήλες |
| ---------- | ------ |
| base       | 1      |
| md         | 2      |
| xl         | 4      |

Οι κάρτες διατηρούν φυσικό ύψος χωρίς υποχρεωτική εξίσωση των διαστάσεων τους.

## Technology Stack

Οι βασικές τεχνολογίες ανακτώνται δυναμικά από το προαιρετικό property `technologyHighlights` του μοντέλου `Project`.

Κάθε εγγραφή παρουσιάζει το όνομα και τον ρόλο της τεχνολογίας σε οριζόντια διάταξη, με δυνατότητα αυτόματης αναδίπλωσης.

Οι αναλυτικές αρχιτεκτονικές κατηγορίες διατηρούνται στο property `architecture`.

## Color Mode

Οι κάρτες χρησιμοποιούν τα Semantic Tokens του Chakra UI για τη διατήρηση της οπτικής συνέπειας με το υπόλοιπο Portfolio.

## Αιτιολόγηση σχεδιασμού

- Συμπαγής παρουσίαση τεχνικών πληροφοριών.
- Διαχωρισμός διαφορετικών κατηγοριών περιεχομένου.
- Responsive διάταξη.
- Δυναμική ανάκτηση δεδομένων.
- Επαναχρησιμοποίηση σε διαφορετικά έργα.

## Τρέχουσα κατάσταση

Η νέα διάταξη και η συμπαγής παρουσίαση του Technology Stack έχουν υλοποιηθεί.

Οι κάρτες System Architecture, Data Flow και Implementation Highlights εμφανίζουν προσωρινά μήνυμα υπό ανάπτυξη.

Η υπάρχουσα υποδομή Mermaid διατηρείται χωρίς τροποποιήσεις.

## Εκκρεμότητες

- Εικονίδια τεχνολογιών.
- Dialog αναλυτικής παρουσίασης τεχνολογιών.
- Επανασχεδιασμός αρχιτεκτονικού διαγράμματος.
- Υποστήριξη Zoom και Pan.
- Διάγραμμα ροής δεδομένων.
- Παρουσίαση αποσπασμάτων κώδικα.
- Τελικός έλεγχος Responsive Design και Accessibility.

## Σχετική τεχνική τεκμηρίωση

- [Project Data Model](project-lib.md)
- [Project Dynamic Route](project-dynamic-route.md)
- [Mermaid Diagram](mermaid-diagram.md)
- [Project Diagrams](project-diagrams.md)
- [Mermaid Theme](mermaid-theme.md)
- [Mermaid Renderer](mermaid-renderer.md)
