---
tags:
- portfolio
- react
- components
- dev
---

## Ορισμός

Η δυναμική επιλογή components είναι μια τεχνική που επιτρέπει την επιλογή του React Component που θα εμφανιστεί, ανάλογα με τα δεδομένα της εφαρμογής.

## Με απλά λόγια

Ένα React Function Component είναι μια JS συνάρτση.

Όπως συμβαίνει με άλλες συναρτήσεις, μπόρώ να αποθηκεύσω μια αναφορά σε αυτό μέσα σε μια μεταβλητή.

Στη συνέχεια μπορώ να χρησιμοποιήσω αυτή τη μεταβλητή μέσα στο JSX.

## Παράδειγμα

```tsx
function Welcome() {
	return <h2>Καλώς ήρθες!</h2>;
}

function Goodbye() {
	return <h2>Αντίο!</h2>;
}

export default function App() {
	// Αποθηκεύω μια αναφορά στο Welcome.
	const SelectedComponent = Welcome;

	// Ζητώ από τη React να εμφανίσει το επιλεγμένο component.
	return <SelectedComponent />;
}
```

## Ανάλυση

Η εντολή:

```tsx
const SelectedComponent = Welcome;
```

δεν εκτελεί τη συνάρτηση Welcome.

Αποθηκεύει μια αναφορά στη συνάρτηση μέσα στη μεταβλητή SelectedComponent.

Η έκφραση:

```tsx
<SelectedComponent />
```

δημιουργεί ένα React element με τύπο το component στο οποίο αναφέρεται η μεταβλητή.

Η React αναλαμβάνει το rendering.

## Δυναμική επιλογή

```tsx
export default function App() {
  const isLoggedIn = true;

  // Επιλέγω component ανάλογα
  // με την τιμή του isLoggedIn.
  const SelectedComponent = isLoggedIn
    ? Welcome
    : Goodbye;

  return <SelectedComponent />;
}
```

Αν αλλάξει η συνθήκη, αλλάζει το component που επιλέγεται κατά την επόμενη εκτέλεση του App.

Η δομή του JSX παραμένει ίδια.

## Σημαντικές λεπτομέρειες

### Κεφαλαίο πρώτο γράμμα

Η μεταβλητή που χρησιμοποιώ ως JSX component πρέπει να ξεκινά με κεφαλαίο.

```tsx
const SelectedComponent = Welcome;

return <SelectedComponent />;
```

Τα JSX tags που ξεκινούμ με πεζό γράμμα αντιμετωπίζονται ως ονόματα εγγενών στοιχείων και όχι ως αναφορές σε δικά μου components.

### Component και Element

```tsx
const SelectedComponent = Welcome;
const element = <Welcome />;
```

Το SelectedComponent περιέχει μια αναφορά στο component.

Το element περιέχει ένα React element που δημιουργήθηκε μέσω JSX.

Δεν είναι το ίδιο πράγμα.

## Συνηθισμένα λάθη

> [!WARNING]
> Δεν καλώ απευθείας τη συνάρτηση του component για να τα εμφανίσω.
>
> Χρησιμοποιώ JSX και αφήνω τη React να διαχειριστεί το rendering.

```tsx
// Λανθασμένη προσέγγιση.
const SelectedComponent = Welcome();

// Σωστή προσέγγιση.
const SelectedComponent = Welcome;
```

## Εφαρμογή στο Portfolio

Τα React Icons είναι React Components.

Επομένως, μπορώ να αποθηκεύσω αναφορές σε διαφορετικά εικονίδια και να επιλέγω ποιο θα εμφανιστεί ανάλογα με τα δεδομένα κάθε λειτουργίας του έργου.

Έτσι, δεν χρειάζομαι διαφορετικό component παρουσίασης για κάθε λειτουργία του Portfolio.

## Σύνδεση με προηγούμενη γνώση

- Property Accessors:
  Δυναμική ανάκτηση τιμών.

- typeof:
  Αναφορά στον τύπο μιας υπάρχουσας τιμής.

- keyof:
  Περιορισμός των επιτρεπόμενων κλειδιών.

- Dynamic Components:
  Εμφάνιση του επιλεγμένου component
  μέσω JSX.

## Σχετικές σημειώσεις

- [[JavaScript - Property Accessors]]
- [[TypeScript - Keyof Type Operator]]
- [[TypeScript - Typeof Type Operator]]
- [[React - Icons]]

## Πηγές

- [React — Your First Component](https://react.dev/learn/your-first-component#defining-a-component)
- [React — createElement, Parameters](https://react.dev/reference/react/createElement#parameters)
- [React — createElement, Caveats](https://react.dev/reference/react/createElement#caveats)
- [React — React calls Components and Hooks](https://react.dev/reference/rules/react-calls-components-and-hooks)