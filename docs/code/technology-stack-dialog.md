# Technology Stack Dialog

Το `components/technology-stack-dialog.tsx` αναλαμβάνει την αναλυτική παρουσίαση των τεχνολογιών και των αρχιτεκτονικών ευθυνών ενός έργου μέσω ενός διαδραστικού Dialog.

## Λειτουργία

Το `TechnologyStackDialog` χρησιμοποιεί το Dialog του Chakra UI και δηλώνεται ως Client Component μέσω της οδηγίας `"use client"`.

Το κουμπί "Όλες οι τεχνολογίες" ενεργοποιεί τον μηχανισμό ανοίγματος μέσω του `Dialog.Trigger`.

Το `Portal` επιτρέπει την απόδοση του Dialog έξω από τη φυσική δομή DOM της αρχικής κάρτας, αποφεύγοντας τους περιορισμούς της διάταξής της.

## Μοντέλο δεδομένων

Το component δέχεται αποκλειστικά τα αρχιτεκτονικά δεδομένα που χρειάζεται.

```typescript
type TechnologyStackDialogProps = {
  architecture: Project["architecture"];
};
```

Ο τύπος του property `architecture` προκύπτει από τον υπάρχοντα τύπο `Project` μέσω Indexed Access Type.

Η συγκεκριμένη προσέγγιση:

- Αποφεύγει τη μεταβίβαση ολόκληρου του αντικειμένου `Project`.
- Αποφεύγει την επαναλαμβανόμενη δήλωση τύπων.
- Διατηρεί τη συνέπεια με το υπάρχον μοντέλο δεδομένων.

## Δυναμική παρουσίαση

Οι αρχιτεκτονικές κατηγορίες παρουσιάζονται δυναμικά μέσω της μεθόδου `.map()`.

Κάθε κατηγορία περιλαμβάνει:

- Την ονομασία του αρχιτεκτονικού επιπέδου.
- Την περιγραφή των ευθυνών του.
- Τις αντίστοιχες τεχνολογίες.

Μια δεύτερη `.map()` χρησιμοποιείται για την απόδοση των τεχνολογιών ως Chakra UI Tags.

Δεν διατηρείται ξεχωριστή λίστα τεχνολογιών στο component. Τα δεδομένα προέρχονται από το `architecture` property του έργου.

## Responsive διάταξη

Το Dialog προσαρμόζεται στο διαθέσιμο μέγεθος οθόνης.

- Mobile: Fullscreen Dialog και μία στήλη.
- Desktop: Κεντρικό Dialog μεγέθους `xl` και δύο στήλες.
- Εσωτερική κύλιση μέσω του `scrollBehavior="inside"`.
- Αυτόματη αναδίπλωση των Tags μέσω του `Wrap`.

Η responsive διάταξη των αρχιτεκτονικών κατηγοριών υλοποιείται μέσω του `SimpleGrid`.

## Design System

Χρησιμοποιούνται τα υπάρχοντα semantic tokens του Portfolio:

- `bg`
- `fg`
- `fg.muted`
- `border.subtle`
- `accent`

Η χρήση semantic tokens διατηρεί τη συνέπεια με το υπάρχον Design System και υποστηρίζει την εμφάνιση σε Light και Dark Mode.

## Προσβασιμότητα

Η διαχείριση της διαδραστικότητας και της εστίασης του πληκτρολογίου πραγματοποιείται από το Dialog του Chakra UI.

Το component χρησιμοποιεί:

- `Dialog.Title` για τον τίτλο του Dialog.
- `Dialog.Trigger` για το άνοιγμα.
- `Dialog.CloseTrigger` για το κλείσιμο.
- `aria-label="Κλείσιμο"` για την προσβάσιμη ονομασία του κουμπιού κλεισίματος.

## Έλεγχοι λειτουργίας

Κατά την υλοποίηση πραγματοποιήθηκαν χειροκίνητοι έλεγχοι:

- Άνοιγμα και κλείσιμο του Dialog.
- Desktop και Mobile διάταξη.
- Light και Dark Mode.
- Πλοήγηση μέσω πληκτρολογίου.
- Κλείσιμο μέσω του πλήκτρου Escape.
- Περιορισμός της εστίασης εντός του Dialog (Focus Trap).
- Επαναφορά της εστίασης στο αρχικό κουμπί (Focus Restoration).

Όλοι οι παραπάνω έλεγχοι ολοκληρώθηκαν επιτυχώς.

## Περιορισμοί

Το component αναλαμβάνει αποκλειστικά την παρουσίαση των αρχιτεκτονικών δεδομένων.

Δεν πραγματοποιεί ανεξάρτητη ανάκτηση, τροποποίηση ή επικύρωση δεδομένων κατά το runtime.

## Σχετικά αρχεία και πηγές

- [Technology Stack Dialog](../../components/technology-stack-dialog.tsx)
- [Project Architecture Component](../../components/project-architecture.tsx)
- [Project Data Model](../../lib/projects.ts)
- [Chakra UI Dialog](https://chakra-ui.com/docs/components/dialog)
- [Chakra UI Portal](https://chakra-ui.com/docs/components/portal)
- [Chakra UI SimpleGrid](https://chakra-ui.com/docs/components/simple-grid)
- [Chakra UI Wrap](https://chakra-ui.com/docs/components/wrap)
- [Chakra UI Tag](https://chakra-ui.com/docs/components/tag)
- [TypeScript Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [React Rendering Lists](https://react.dev/learn/rendering-lists)
- [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
