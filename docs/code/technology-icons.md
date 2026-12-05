# Technology Icon Mapping

Το `lib/technology-icons.ts` αναλαμβάνει την αντιστοίχιση των αναγνωριστικών τεχνολογιών στα αντίστοιχα React Icon components.

## Λειτουργία

Το αντικείμενο `technologyIcons` αντιστοιχίζει κάθε αναγνωριστικό τεχνολογίας στο αντίστοιχο component της βιβλιοθήκης React Icons.

Υποστηρίζονται:

- `nextjs`
- `react`
- `typescript`
- `chakraui`
- `mermaid`
- `vercel`

Η κεντρική αντιστοίχιση αποφεύγει τη χειροκίνητη επιλογή εικονιδίων μέσα στα components παρουσίασης.

## Type Safety

Ο τύπος `technologyIconKey` παράγεται από τα κλειδιά του αντικειμένου `technologyIcons`.

```typescript
export type technologyIconKey = keyof typeof technologyIcons;
```

Ο συνδυασμός των `keyof` και `typeof` εξασφαλίζει ότι ο τύπος παραμένει συνεπής με τα διαθέσιμα αναγνωριστικά, χωρίς να απαιτείται ξεχωριστή δήλωση Union Type.

Το `lib/projects.ts` χρησιμοποιεί τον συγκεκριμένο τύπο στο property `icon` του `technologyHighlights`, ώστε να απορρίπτονται ανύπαρκτα αναγνωριστικά κατά το Type Checking.

## Δυναμική απόδοση

Το `components/project-architecture.tsx` χρησιμοποιεί Bracket Notation για την ανάκτηση του αντίστοιχου component εικονιδίου.

```tsx
const TechnologyIcon = technologyIcons[technology.icon];
```

Το επιλεγμένο component αποδίδεται δυναμικά ως JSX element.

```tsx
<Icon>
  <TechnologyIcon />
</Icon>
```

Η απόδοση ως JSX child αποφεύγει τη μεταβίβαση της αναφοράς της συνάρτησης μέσω του `as` prop στο Client Component του Chakra UI, η οποία προκαλούσε σφάλμα serialization.

## Περιορισμοί

Η αντιστοίχιση περιορίζεται στα εικονίδια που έχουν δηλωθεί στο αντικείμενο `technologyIcons`.

Η προσθήκη νέας τεχνολογίας απαιτεί την εισαγωγή του αντίστοιχου React Icon component και την καταχώρισή του στο αντικείμενο.

Το Type Safety αφορά τον στατικό έλεγχο τύπων και δεν αποτελεί μηχανισμό επικύρωσης εξωτερικών δεδομένων κατά το runtime.

## Σχετικά αρχεία και πηγές

- [Technology Icons](../../lib/technology-icons.ts)
- [Project Data Model](../../lib/projects.ts)
- [Project Architecture Component](../../components/project-architecture.tsx)
- [React Icons](https://react-icons.github.io/react-icons/)
- [TypeScript keyof Type Operator](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html)
- [TypeScript typeof Type Operator](https://www.typescriptlang.org/docs/handbook/2/typeof-types.html)
- [MDN Property Accessors](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors)
- [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Chakra UI Icon](https://chakra-ui.com/docs/components/icon)
