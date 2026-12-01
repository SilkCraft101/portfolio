---
tags:
- portfolio
- javascript
- typescript
- react
- components
- dev
---

## Ορισμός

Το Dynamic Icon Mapping είναι μια τεχνική δυναμικής επιλογής εικονιδίων μέσω ενός αντικειμένου αντιστοίχισης (Lookup Object).

Κάθε κλειδί αντιστοιχεί σε ένα συγκεκριμένο React Component.

## Με απλά λόγια

Αντί να δημιουργώ διαφορετικά components για κάθε εικονίδιο, δημιουργώ ένα αντικείμενο που αντιστοιχίζει ονόματα σε εικονίδια.

Το ίδιο component επιλέγει ποιο εικονίδιο θα εμφανίσει ανάλογα με τα δεδομένα του.

## Πρακτικό παράδειγμα

```tsx
import { LuShieldCheck, LuZap, LuLayers }
  from "react-icons/lu";

// Αντιστοιχίζω αναγνωριστικά σε αναφορές
// πραγματικών React Components.
const icons = {
  security: LuShieldCheck,
  performance: LuZap,
  architecture: LuLayers,
};

// Δημιουργώ έναν τύπο που επιτρέπει
// μόνο τα υπάρχοντα κλειδιά του icons.
type IconKey = keyof typeof icons;

type Feature = {
  title: string;
  icon: IconKey;
};

const feature: Feature = {
  title: "Ασφάλεια",
  icon: "security",
};

export default function App() {
  // Ανακτώ το αναγνωριστικό του εικονιδίου.
  const key = feature.icon;

  // Χρησιμοποιώ το αναγνωριστικό ως κλειδί
  // για να ανακτήσω το αντίστοιχο component.
  const SelectedIcon = icons[key];

  // Αναθέτω στη React την εμφάνιση
  // του επιλεγμένου component.
  return <SelectedIcon />;
}
```

## Ανάλυση

### 1. Lookup Object

Το αντικείμενο icons λειτουργεί ως πίνακας αντιστοίχισης.

| Key | Value |
| --- | --- |
| security | LuShieldCheck |
| performance | LuZap |
| architecture | LuLayers |

Οι τιμές δεν είναι strings.

Είναι αναφορές σε React Components.

### 2. Type Safety

```typescript
type IconKey = keyof typeof icons;
```

Το typeof αναφέρεται στον τύπο του icons.

Το keyof δημιουργεί έναν τύπο από τα κλειδιά του.

Επομένως, το IconKey είναι ισοδύναμο με:

```typescript
type IconKey =
  | "security"
  | "performance"
  | "architecture";
```

Δεν χρειάζεται να δηλώσω χειροκίνητα τα ίδια κλειδιά δεύτερη φορά.

### 3. Δυναμική ανάκτηση

```tsx
const key = feature.icon;
const SelectedIcon = icons[key];
```

Η σειρά αξιολόγησης είναι:

1. Το feature.icon επιστρέφει "security".
2. Η μεταβλητή key αποκτά αυτή την τιμή.
3. Το icons[key] ανακτά το LuShieldCheck.
4. Το SelectedIcon αναφέρεται πλέον στο συγκεκριμένο React Component.

### 4. Rendering

```tsx
return <SelectedIcon />;
```

Η React εμφανίζει το component στο οποίο αναφέρεται η μεταβλητή SelectedIcon.

## Ροή δεδομένων

```mermaid
flowchart TD
    A["feature.icon"] --> B["security"]
    B --> C["icons[key]"]
    C --> D["LuShieldCheck"]
    D --> E["SelectedIcon"]
    E --> F["React Rendering"]
```

## Επαναχρησιμοποίηση

Αν αλλάξω τα δεδομένα:

```tsx
const feature: Feature = {
  title: "Απόδοση",
  icon: "performance",
};
```

Το component θα εμφανίσει το LuZap, χωρίς να τροποποιήσω τη λογική του rendering.

Αλλάζουν τα δεδομένα, όχι ο μηχανισμός
παρουσίασής τους.

## Σημαντικές λεπτομέρειες

- Το Lookup Object αποθηκεύει αναφορές σε components.
- Το keyof typeof εξασφαλίζει Type Safety.
- Η Bracket Notation επιλέγει δυναμικά το κατάλληλο component.
- Η μεταβλητή SelectedIcon ξεκινά με κεφαλαίο ώστε να χρησιμοποιείται στο JSX.
- Η React αναλαμβάνει το rendering.

## Συνηθισμένα λάθη

> [!WARNING]
> Δεν συγχέω το κλειδί με την τιμή.
>
> Το "security" είναι το κλειδί.
>
> Το LuShieldCheck είναι η τιμή που αντιστοιχεί σε αυτό.

> [!WARNING]
> Δεν εκτελώ απευθείας το component ως συνάρτηση.
>
> Χρησιμοποιώ JSX για την εμφάνισή του.

> [!IMPORTANT]
> Το Type Safety λειτουργεί κατά τον έλεγχο τύπων.
>
> Αν τα αναγνωριστικά προέρχονται από μη έμπιστα εξωτερικά δεδομένα, χρειάζεται και runtime validation.

## Εφαρμογή στο Portfolio

Στο Engineering Case Study κάθε έργο διαθέτει διαφορετικές βασικές λειτουργίες.

Με το Dynamic Icon Mapping μπορώ:

- Να αποθηκεύω αναγνωριστικά εικονιδίων μαζί με τα δεδομένα κάθε λειτουργίας.
- Να χρησιμοποιώ ένα κοινό component παρουσίασης για όλα τα έργα.
- Να προσθέτω νέα εικονίδια χωρίς επανάληψη της λογικής παρουσίασης.
- Να εντοπίζω μη έγκυρα αναγνωριστικά μέσω της TypeScript.

Σε περιβάλλον Server Components διατηρώ τα αναγνωριστικά ως strings στα δεδομένα και πραγματοποιώ την αντιστοίχιση στο component παρουσίασης.

Αποφεύγω έτσι τη μεταφορά function references ως props προς Client Components.

## Σύνδεση των γνώσεων

| Concept | Ρόλος |
| --- | --- |
| Property Accessors | Ανάκτηση τιμών |
| typeof | Αναφορά στον τύπο μιας τιμής |
| keyof | Προσδιορισμός έγκυρων κλειδιών |
| Dynamic Components | Εμφάνιση του επιλεγμένου component |
| Dynamic Icon Mapping | Συνδυασμός όλων των παραπάνω |

## Σχετικές σημειώσεις

- [[JavaScript - Property Accessors]]
- [[TypeScript - Keyof Type Operator]]
- [[TypeScript - Typeof Type Operator]]
- [[React - Dynamic Components]]
- [[React - Icons]]

## Πηγές

- [MDN — Bracket Notation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors#bracket_notation)
- [TypeScript — Keyof Type Operator](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html)
- [TypeScript — Typeof Type Operator](https://www.typescriptlang.org/docs/handbook/2/typeof-types.html)
- [React — createElement](https://react.dev/reference/react/createElement#parameters)
- [React — React calls Components and Hooks](https://react.dev/reference/rules/react-calls-components-and-hooks)