# Δεδομένα έργων

Το `lib/projects.ts` αποτελεί την κεντρική πηγή δεδομένων για τα έργα του Portfolio.

## Δομή δεδομένων

Ο τύπος `Project` περιλαμβάνει:

| Πεδίο                  | Περιεχόμενο                                                                  |
| ---------------------- | ---------------------------------------------------------------------------- |
| `slug`                 | Μοναδικό αναγνωριστικό                                                       |
| `title`                | Τίτλος                                                                       |
| `description`          | Περιγραφή                                                                    |
| `overview`             | Αναλυτική παρουσίαση του έργου                                               |
| `problem`              | Πρόβλημα ή ανάγκη που αντιμετωπίζει το έργο                                  |
| `goals`                | Στόχοι του έργου                                                             |
| `features`             | Λειτουργίες του έργου με τίτλο, περιγραφή και αναγνωριστικό εικονιδίου       |
| `architecture`         | Κατηγορίες αρχιτεκτονικών ευθυνών, τεχνολογίες και περιγραφές                |
| `architectureDiagram`  | Προαιρετικός ορισμός αρχιτεκτονικού διαγράμματος Mermaid                     |
| `technologyHighlights` | Προαιρετική συλλογή βασικών τεχνολογιών, ρόλων και αναγνωριστικών εικονιδίων |
| `challenges`           | Τεχνικές προκλήσεις, προβλήματα και λύσεις                                   |
| `results`              | Αποτελέσματα του έργου με τίτλο και περιγραφή                                |
| `thumbnail`            | Εικόνα κάρτας έργου (1:1)                                                    |
| `heroImage`            | Εικόνα αναλυτικής παρουσίασης (16:9)                                         |
| `overviewImage`        | Προαιρετική εικόνα επισκόπησης έργου                                         |
| `technologies`         | Τεχνολογίες                                                                  |
| `status`               | Κατάσταση                                                                    |
| `startDate`            | Ημερομηνία έναρξης                                                           |
| `role`                 | Ρόλος στην ανάπτυξη                                                          |
| `type`                 | Τύπος έργου                                                                  |
| `links`                | Προαιρετικοί σύνδεσμοι GitHub και Live Demo                                  |

Ο πίνακας `projects` τροφοδοτεί τις σελίδες `/works` και `/works/[slug]`.

Το `slug` πρέπει να είναι μοναδικό.

Κάθε έργο διαθέτει δύο βασικές εικόνες, το `thumbnail` για την κάρτα και το `heroImage` για την αναλυτική παρουσίαση. Το προαιρετικό `overviewImage` χρησιμοποιείται στην ενότητα επισκόπησης του έργου.

Οι εικόνες φιλοξενούνται στο Cloudinary, στον φάκελο `portfolio/works`. Τα δημόσια URLs αποθηκεύονται στο `lib/projects.ts`, ενώ τα τοπικά αρχεία διατηρούνται στο `public/images/`, το οποίο εξαιρείται από το Git μέσω του `.gitignore`.

> [!NOTE]
> Οι εικόνες παρουσίασης του Portfolio δημιουργούνται με τη βοήθεια AI, χρησιμοποιώντας πραγματικά screenshots της εφαρμογής ως οπτικές αναφορές.

## Dynamic Icon Mapping

Κάθε αντικείμενο του πίνακα `features` περιλαμβάνει τρία υποχρεωτικά properties:

- `title`: Τίτλος της λειτουργίας.
- `description`: Περιγραφή της λειτουργίας.
- `icon`: Αναγνωριστικό του αντίστοιχου εικονιδίου.

Το property `icon` χρησιμοποιεί τον τύπο `ProjectIconKey`, ο οποίος εισάγεται από το `lib/project-icons.ts`.

```typescript
features: {
  title: string;
  description: string;
  icon: ProjectIconKey;
}
[];
```

Με αυτόν τον τρόπο, η TypeScript περιορίζει τις επιτρεπόμενες τιμές του `icon` στα διαθέσιμα κλειδιά του αντικειμένου `projectIcons`.

Το μοντέλο δεδομένων αποθηκεύει μόνο τα αναγνωριστικά των εικονιδίων. Η επιλογή και η απόδοση των αντίστοιχων React Components πραγματοποιείται στο `ProjectFeatures`.

Έτσι διατηρείται ο διαχωρισμός των δεδομένων από την παρουσίαση.

## Αρχιτεκτονική και διαγράμματα

Το property `architecture` περιλαμβάνει τις κατηγορίες αρχιτεκτονικών ευθυνών, τις αντίστοιχες τεχνολογίες και τις περιγραφές τους.

```typescript
architecture: {
    layer: string;
    technologies: string[];
    description: string;
}[];
```

Κάθε εγγραφή περιλαμβάνει:

- `layer`: Ονομασία αρχιτεκτονικής κατηγορίας.
- `technologies`: Πίνακας τεχνολογιών της κατηγορίας.
- `description`: Περιγραφή των αρχιτεκτονικών ευθυνών.

Το προαιρετικό property `architectureDiagram` επιτρέπει σε κάθε έργο να διαθέτει ανεξάρτητο αρχιτεκτονικό διάγραμμα.

```typescript
architectureDiagram?: string;
```

Οι ορισμοί των διαγραμμάτων αποθηκεύονται στο `lib/project-diagrams.ts`, ενώ η αντιστοίχισή τους στα έργα πραγματοποιείται στο `lib/projects.ts`.

Η υπάρχουσα υποδομή Mermaid διατηρείται προσωρινά μέχρι την αντικατάστασή της από διαγράμματα React και SVG.

## Technology Highlights

Το προαιρετικό property `technologyHighlights` περιλαμβάνει τις βασικές τεχνολογίες που παρουσιάζονται στη συμπαγή κάρτα Technology Stack.

```typescript
technologyHighlights?: {
    name: string;
    role: string;
    icon: technologyIconKey;
}[];
```

Κάθε εγγραφή περιλαμβάνει:

- `name`: Όνομα τεχνολογίας.
- `role`: Σύντομη περιγραφή του ρόλου της στο έργο.
- `icon`: Αναγνωριστικό του αντίστοιχου εικονιδίου.

Το property `icon` χρησιμοποιεί τον τύπο `technologyIconKey`, ο οποίος εισάγεται από το `lib/technology-icons.ts`.

Ο τύπος παράγεται από τα διαθέσιμα κλειδιά του αντικειμένου `technologyIcons` μέσω του συνδυασμού `keyof typeof`.

```typescript
export type technologyIconKey = keyof typeof technologyIcons;
```

Η TypeScript περιορίζει τις επιτρεπόμενες τιμές του `icon` στα διαθέσιμα αναγνωριστικά, αποτρέποντας τη χρήση ανύπαρκτων κλειδιών κατά το Type Checking.

Το μοντέλο δεδομένων αποθηκεύει μόνο τα αναγνωριστικά. Η δυναμική επιλογή και απόδοση των αντίστοιχων εικονιδίων πραγματοποιείται στο `ProjectArchitecture`.

## Διαχωρισμός αρχιτεκτονικών δεδομένων

Το property `architecture` διατηρεί τις αναλυτικές αρχιτεκτονικές κατηγορίες, τις τεχνολογίες και τις περιγραφές τους.

Το property `technologyHighlights` χρησιμοποιείται για τη συμπαγή παρουσίαση επιλεγμένων τεχνολογιών.

Με αυτόν τον διαχωρισμό διατηρώ την αναλυτική πληροφορία χωρίς να επιβαρύνω την αρχική παρουσίαση της ενότητας.

## Technology Stack Dialog

Το `TechnologyStackDialog` χρησιμοποιεί τα υπάρχοντα δεδομένα του property `architecture` για την αναλυτική παρουσίαση των τεχνολογιών και των αρχιτεκτονικών ευθυνών.

Ο τύπος των δεδομένων που δέχεται προκύπτει από τον τύπο `Project` μέσω Indexed Access Type.

```typescript
type TechnologyStackDialogProps = {
  architecture: Project["architecture"];
};
```

Με αυτόν τον τρόπο:

- Διατηρείται η συνέπεια με το κεντρικό μοντέλο δεδομένων.
- Αποφεύγεται η επαναλαμβανόμενη δήλωση τύπων.
- Μεταβιβάζονται μόνο τα δεδομένα που χρειάζεται το Dialog.
- Δεν δημιουργείται δεύτερη ανεξάρτητη συλλογή αρχιτεκτονικών δεδομένων.

Τα αρχιτεκτονικά δεδομένα αποτελούνται από strings, arrays και plain objects, τα οποία υποστηρίζονται από τον μηχανισμό serialization της React κατά τη μεταβίβασή τους από Server σε Client Components.

## Σχετικά αρχεία

- [projects.ts](../../lib/projects.ts)
- [Works Page](works-page.md)
- [Project Metadata](project-metadata.md)
- [Δυναμική διαδρομή έργου](project-dynamic-route.md)
- [Project Icons](project-icons.md)
- [Project Features](project-features.md)
- [Project Architecture](project-architecture.md)
- [Project Diagrams](project-diagrams.md)
- [Technology Icon Mapping](technology-icons.md)
- [Technology Stack Dialog](technology-stack-dialog.md)
