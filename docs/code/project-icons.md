# Project Icons

**Αρχείο:** `lib/project-icons.ts`

## Σκοπός

Το αρχείο αποτελεί το κεντρικό σημείο αντιστοίχισης των αναγνωριστικών εικονιδίων με τα αντίστοιχα React Components.

## Λειτουργία

Το αντικείμενο `projectIcons` αντιστοιχεί κάθε αναγνωριστικό σε ένα εικονίδιο της βιβλιοθήκης React Icons.

Ο τύπος `ProjectIconKey` δημιουργείται μέσω του συνδυασμού `keyof` και `typeof`.

```typescript
export type ProjectIconKey = keyof typeof projectIcons;
```

Με αυτόν τον τρόπο, τα επιτρεπόμενα αναγνωριστικά προκύπτουν αυτόματα από τα κλειδιά του αντικειμένου.

## Σύνδεση με την εφαρμογή

- Το `lib/projects.ts` χρησιμοποιεί τον τύπο `ProjectIconKey` για τον έλεγχο του property `icon` κάθε feature.
- Το `components/project-features.tsx` χρησιμοποιεί το αντικείμενο `projectIcons` για τη δυναμική επιλογή του αντίστοιχου εικονιδίου.

## Αιτιολόγηση σχεδιασμού

Η ανεξάρτητη διαχείριση των εικονιδίων επιτρέπει:

- Την αποφυγή επαναλαμβανόμενων αντιστοιχίσεων.
- Τον διαχωρισμό των δεδομένων από την παρουσίαση.
- Τον αυτόματο έλεγχο των επιτρεπόμενων αναγνωριστικών μέσω TypeScript.
- Την εύκολη προσθήκη νέων εικονιδίων.

## Μαθησιακές σημειώσεις

- [JavaScript - Property Accessors](../learning/notes/JavaScript%20-%20Property%20Accessors.md)
- [TypeScript - Keyof Type Operator](../learning/notes/TypeScript%20-%20Keyof%20Type%20Operator.md)
- [TypeScript - Typeof Type Operator](../learning/notes/TypeScript%20-%20Typeof%20Type%20Operator.md)
- [React - Dynamic Components](../learning/notes/React%20-%20Dynamic%20Components.md)
- [React - Dynamic Icon Mapping](../learning/notes/React%20-%20Dynamic%20Icon%20Mapping.md)
