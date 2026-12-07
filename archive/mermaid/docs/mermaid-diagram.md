# Mermaid Diagram

**Αρχείο:** [mermaid-diagram.tsx.txt](../components/mermaid-diagram.tsx.txt)

## Σκοπός

Επαναχρησιμοποιήσιμο React Component για την παρουσίαση διαγραμμάτων Mermaid σε μορφή SVG.

## Πηγή έμπνευσης (Inspiration & Credits)

Η γνωριμία μου με το Mermaid και η απόφαση ενσωμάτωσης του στο Portfolio προέκυψαν από το ακόλουθο βίντεο του devaslife (Takuya Matsuyama).

Η χρήση του Mermaid για την οπτική αναπαράσταση της αρχιτεκτονικής των έργων αποτελεί άμεση έμπνευση από το περιεχόμενο του.

- [devaslife - YouTube Video](https://www.youtube.com/watch?v=ou4BYmY8Dq0)

## Props

Το component δέχεται το property `definition` τύπου `string`, το οποίο περιέχει τη σύνταξη του διαγράμματος.

## Λειτουργία

1. Ανακτώ το ενεργό Color Mode μέσω του `useTheme()`.
2. Επαληθεύω ότι το θέμα είναι `light` ή `dark`.
3. Αναθέτω την παραγωγή του SVG στη συνάρτηση `renderMermaid()`.
4. Εισάγω το παραγόμενο SVG στο DOM μέσω του `useRef()`.

## React Lifecycle

Χρησιμοποιώ το `useEffect()` για τον συγχρονισμό του component με την εξωτερική βιβλιοθήκη Mermaid.

Το Effect επανεκτελείται όταν αλλάζει ο ορισμός του διαγράμματος ή το ενεργό Color Mode.

```tsx
}, [definition, colorMode]);
```

## Type Narrowing

Μετά την επαλήθευση του Color Mode, αποθηκεύω την τιμή του σε τοπική σταθερά.

```tsx
const activeColorMode = colorMode;
```

Έτσι διατηρώ τον περιορισμένο τύπο για χρήση μέσα στην ασύγχρονη συνάρτηση.

## Cleanup

Χρησιμοποιώ τη μεταβλητή `cancelled` ώστε να αποφεύγω την εμφάνιση παλαιότερων ασύγχρονων αποτελεσμάτων.

Το cleanup δεν ακυρώνει το rendering αλλά αποτρέπει την εισαγωγή ενός μη έγκυρου πλέον αποτελέσματος στο DOM.

## Error Handling

Σε περίπτωση αποτυχίας του rendering:

- Καταγράφω το σφάλμα στην κονσόλα.
- Εμφανίζω ενημερωτικό μήνυμα στον επισκέπτη.

## Ασφάλεια

Το SVG εισάγεται μέσω του `innerHTML`.

Η υποδομή προορίζεται αποκλειστικά για έμπιστους ορισμούς διαγραμμάτων που περιλαμβάνονται στον πηγαίο κώδικα του έργου.

Η διαμόρφωση ασφαλείας του Mermaid πραγματοποιείται στον κεντρικό renderer.

## Αιτιολόγηση σχεδιασμού

- Διαχωρισμός rendering και παρουσίασης.
- Επαναχρησιμοποίηση του component.
- Αυτόματη προσαρμογή στο Color Mode.
- Διαχείριση ασύγχρονων αποτελεσμάτων.
- Ανεξάρτητη διαχείριση σφαλμάτων.

## Εκκρεμότητες

- Αναγνωσιμότητα σε κινητές συσκευές.
- Κεντρική στοίχιση.
- Υποστήριξη μεγέθυνσης.
- Επαλήθευση προσβασιμότητας μέσω screen reader.

## Σχετική τεχνική τεκμηρίωση

- [Mermaid Renderer](mermaid-renderer.md)
- [Mermaid Theme](mermaid-theme.md)
- [Project Diagrams](project-diagrams.md)
- [Project Architecture](../../../docs/code/project-architecture.md)
