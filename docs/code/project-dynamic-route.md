# Δυναμική διαδρομή έργου

Το `app/works/[slug]/page.tsx` χρησιμοποιεί μία κοινή σελίδα για όλα τα έργα.

## Λειτουργία

- Ανάκτηση του `slug` μέσω των `params`.
- Αναζήτηση του έργου στον πίνακα `projects`.
- Κλήση του `notFound()` για άγνωστο slug.

## Δομή σελίδας

Πλέον, το περιεχόμενο αποδίδεται μέσα σε `Container` με `maxW="full"`, ώστε να αξιοποιείται ολόκληρο το πλάτος της σελίδας. Το responsive `px` διατηρεί κατάλληλα οριζόντια περιθώρια στα breakpoints `base`, `md` και `lg`.

- `ProjectHero`: Εισαγωγική παρουσίαση του έργου με responsive διάταξη, διακοσμητική ζωγραφιά, συνδέσμους και ενσωμάτωση των `ProjectMetadata` και `ProjectTechnologies`.
- `ProjectSection`: Κοινή δομή αριθμημένων ενοτήτων με υποστήριξη προσωρινής ένδειξης «Υπό ανάπτυξη» μέσω του prop `underDevelopment`.
- Επισκόπηση έργου: Χρήση του `ProjectOverview` για την παρουσίαση του κειμένου και της προαιρετικής εικόνας σε responsive διάταξη.
- Πρόβλημα και στόχοι: Χρήση του `ProjectProblemGoals` για την παρουσίαση του προβλήματος και τη δυναμική εμφάνιση των στόχων σε δύο διακριτές responsive κάρτες.
- Λύση και βασικές λειτουργίες: Χρήση του `ProjectFeatures` για τη δυναμική παρουσίαση των λειτουργιών του έργου σε responsive κάρτες, με επιλογή εικονιδίων μέσω του Dynamic Icon Mapping.
- Αρχιτεκτονική και τεχνολογίες: Χρήση του `ProjectArchitecture` για την παρουσίαση τεσσάρων ανεξάρτητων responsive καρτών: Technology Stack, System Architecture, Data Flow και Implementation Highlights. Η κάρτα Technology Stack υποστηρίζει δυναμική παρουσίαση εικονιδίων και Dialog αναλυτικής παρουσίασης τεχνολογιών. Οι υπόλοιπες κάρτες παραμένουν προσωρινά υπό ανάπτυξη.
- Engineering Challenges: Δυναμική παρουσίαση των τεχνικών προκλήσεων και των αντίστοιχων λύσεων.
- Results: Δυναμική παρουσίαση επαληθευμένων τεχνικών αποτελεσμάτων σε ενιαία responsive κάρτα με checkmarks, υποστήριξη Light/Dark Mode και προαιρετικό σύνδεσμο προς την τεχνική τεκμηρίωση.
- Limitations & Next Steps: Δυναμική παρουσίαση των περιορισμών και των μελλοντικών βελτιώσεων σε δύο ανεξάρτητες responsive κάρτες, μέσω των προαιρετικών properties `limitations` και `nextSteps`. Χρήση της `map()` για την απόδοση των καταχωρίσεων και σταθερών `keys` για την αναγνώρισή τους. Απόδοση υπό συνθήκη (Conditional Rendering) κάθε κάρτας και ολόκληρης της ενότητας, ώστε να αποφεύγεται η εμφάνιση κενού περιεχομένου.

Τα components λαμβάνουν το ίδιο αντικείμενο `project` μέσω props.

Νέα έργα προστίθενται στον πίνακα `projects` χωρίς τη δημιουργία ξεχωριστών route files.

Μέχρι την ολοκλήρωση του Engineering Case Study Template, οι ενότητες 01–07 εμφανίζουν προσωρινά την ένδειξη «Υπό ανάπτυξη», διατηρώντας την υπάρχουσα υλοποίηση και τα δεδομένα.

## Σχετικά αρχεία

- [Δυναμική διαδρομή](../../app/works/%5Bslug%5D/page.tsx)
- [Δεδομένα έργων](project-lib.md)
- [Project Hero](project-hero.md)
- [Project Metadata](project-metadata.md)
- [Project Technologies](project-technologies.md)
- [Project Section](project-section.md)
- [Project Overview](project-overview.md)
- [Project Problem & Goals](project-problem-goals.md)
- [Project Features](project-features.md)
- [Project Icons](project-icons.md)
- [Project Architecture](project-architecture.md)
