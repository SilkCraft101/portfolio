# Project Architecture

**Αρχείο:** `components/project-architecture.tsx`

## Σκοπός

Παρουσίαση της αρχιτεκτονικής και των τεχνολογιών κάθε έργου μέσω τεσσάρων ανεξάρτητων καρτών.

## Δομή

- Technology Stack: Συμπαγής παρουσίαση βασικών τεχνολογιών, εικονιδίων και του ρόλου τους.
- System Architecture: Αρχιτεκτονικό διάγραμμα.
- Data Flow: Διάγραμμα ροής δεδομένων.
- Implementation Highlights: Επιλεγμένα αποσπάσματα κώδικα και τεχνικές επεξηγήσεις.

## Responsive Design

Χρησιμοποιώ το `SimpleGrid` του Chakra UI για την προσαρμογή της διάταξης στο διαθέσιμο πλάτος.

| Breakpoint | Στήλες |
| ---------- | ------ |
| base       | 1      |
| md         | 2      |
| xl         | 4      |

Οι κάρτες διατηρούν φυσικό ύψος χωρίς υποχρεωτική εξίσωση των διαστάσεών τους.

## Technology Stack

Οι βασικές τεχνολογίες ανακτώνται δυναμικά από το προαιρετικό property `technologyHighlights` του μοντέλου `Project`.

Κάθε εγγραφή παρουσιάζει:

- Το εικονίδιο της τεχνολογίας.
- Το όνομα της τεχνολογίας.
- Τον τεχνικό της ρόλο.

Η παρουσίαση πραγματοποιείται δυναμικά μέσω της μεθόδου `.map()`.

### Dynamic Icon Mapping

Τα εικονίδια ανακτώνται από το αντικείμενο `technologyIcons` του `lib/technology-icons.ts` μέσω Bracket Notation.

Ο συνδυασμός των `keyof` και `typeof` εξασφαλίζει ότι τα αναγνωριστικά των εικονιδίων αντιστοιχούν στα διαθέσιμα κλειδιά.

Το επιλεγμένο React Icon αποδίδεται ως JSX child του Chakra UI `Icon`, αποφεύγοντας τη μεταβίβαση μη υποστηριζόμενων αναφορών συναρτήσεων μεταξύ Server και Client Components.

### Technology Stack Dialog

Οι αναλυτικές αρχιτεκτονικές κατηγορίες διατηρούνται στο property `architecture`.

Το κουμπί "Όλες οι τεχνολογίες" ανοίγει το `TechnologyStackDialog`, το οποίο παρουσιάζει τις αρχιτεκτονικές κατηγορίες, τις ευθύνες τους και τις αντίστοιχες τεχνολογίες.

Το Dialog αποτελεί ανεξάρτητο Client Component, ενώ το `ProjectArchitecture` παραμένει Server Component.

## Color Mode

Οι κάρτες και το Technology Stack Dialog χρησιμοποιούν τα Semantic Tokens του Chakra UI για τη διατήρηση της οπτικής συνέπειας με το υπόλοιπο Portfolio.

## Αιτιολόγηση σχεδιασμού

- Συμπαγής παρουσίαση τεχνικών πληροφοριών.
- Διαχωρισμός διαφορετικών κατηγοριών περιεχομένου.
- Responsive διάταξη.
- Δυναμική ανάκτηση δεδομένων.
- Κεντρική αντιστοίχιση εικονιδίων.
- Type Safety.
- Αποφυγή επαναλαμβανόμενων δεδομένων.
- Διαχωρισμός Server και Client Components.
- Επαναχρησιμοποίηση σε διαφορετικά έργα.
- Κοινή απόσταση μεταξύ καρτών (`gap={4}`), εσωτερικό περιθώριο (`p={5}`) και στρογγυλοποίηση (`lg`).
- Προσαρμογή των εσωτερικών αποστάσεων ανάλογα με το περιεχόμενο και την αναγνωσιμότητα.

## Έλεγχοι λειτουργίας

Για την κάρτα Technology Stack έχουν επιβεβαιωθεί:

- Δυναμική απόδοση των εικονιδίων.
- Άνοιγμα και κλείσιμο του Dialog.
- Desktop και Mobile διάταξη.
- Light και Dark Mode.
- Πλοήγηση μέσω πληκτρολογίου.
- Κλείσιμο μέσω Escape.
- Focus Trap.
- Focus Restoration.

## Τρέχουσα κατάσταση

Η νέα διάταξη και η κάρτα Technology Stack έχουν υλοποιηθεί, συμπεριλαμβανομένων του Dynamic Icon Mapping και του Technology Stack Dialog.

Οι κάρτες System Architecture, Data Flow και Implementation Highlights εμφανίζουν προσωρινά μήνυμα υπό ανάπτυξη.

Η προηγούμενη υποδομή Mermaid έχει αρχειοθετηθεί και αφαιρεθεί από την ενεργή εφαρμογή.

Η κάρτα System Architecture δεν εξαρτάται πλέον από το property `architectureDiagram` και παραμένει διαθέσιμη ως placeholder μέχρι την υλοποίηση των νέων διαγραμμάτων React και SVG.

## Εκκρεμότητες

- Δημιουργία υποδομής διαγραμμάτων React και SVG.
- Επανασχεδιασμός αρχιτεκτονικού διαγράμματος.
- Υποστήριξη Zoom και Pan.
- Διάγραμμα ροής δεδομένων.
- Παρουσίαση αποσπασμάτων κώδικα.
- Τελικός έλεγχος Responsive Design και Accessibility ολόκληρης της ενότητας.

## Σχετική τεχνική τεκμηρίωση

- [Project Data Model](project-lib.md)
- [Project Dynamic Route](project-dynamic-route.md)
- [Technology Icon Mapping](technology-icons.md)
- [Technology Stack Dialog](technology-stack-dialog.md)

### Προηγούμενες υλοποιήσεις

- [Mermaid — Public Archive](../../archive/mermaid/README.md)
