---
tags:
- portfolio
- typescript
- types
- dev
---

## Ορισμός

Το `typeof` σε Type Context είναι ένας Type Operator της TS που επιτρέπει την αναφορά στον τύπο μιας υπάρχουσας μεταβλητής ή ιδιότητας.

## Με απλά λόγια

Αν έχω ήδη ένα αντικείμενο, μπορώ να χρησιμοποιήσω τον τύπο του χωρίς να χρειάζεται να τον ορίσω χειροκίνητα.

## Παράδειγμα

```ts
const computer = {
	cpu: "Apple M4",
	ram: 16,
};

// Χρησιμοποιώ τον τύπο του υπάρχοντος αντικειμένου computer.
type Computer = typeof computer;
```

Ο τύπος Computer είναι ισοδύναμος με:

```ts
type Computer = {
	cpu: string;
	ram: number;
};
```

## Ανάλυση

- Το computer είναι ένα πραγματικό αντικείμενο.
- Το typeof computer αναφέρεται στον τύπο του.
- Το Computer είναι ένας Type Alias.

Αν προσθέσω μια νέα ιδιο΄τητα στο αρχικό αντικείμενο, ενημερώνεται αντίστοιχα και ο παραγόμενος τύπος.

## Συνδυασμός keyof και typeof

```ts
const computer = {
	cpu: "Apple M4",
	ram: 16,
};

// Ανακτώ τον τύπο του αντικειμένω και περιορίζω τις αποδεκτές τιμές στα κλειδιά του.
type ComputerKey = keyof typeof computer;
```

Η σειρά είναι:

1. Το typeof αναφέρεται στον τύπο του computer.
2. Το keyof δημιουργεί έναν τύπο από τα κλειδιά του.

Το αποτέλεσμα είναι:

```typescript
type ComputerKey = "cpu" | "ram";
```

## JavaScript και TypeScript

Το typeof έχει διαφορετικό σκοπό ανάλογα με το context στο οποίο χρησιμοποιείται.

```typescript
// Expression Context — Runtime.
console.log(typeof computer);
// "object"

// Type Context — Type System.
type Computer = typeof computer;
```

## Σημαντικές λεπτομέρειες

- Δεν εκτελεί κώδικα όταν χρησιμοποιείται
  σε Type Context.
- Αποφεύγει την επανάληψη δηλώσεων τύπων.
- Επιτρέπει τη δημιουργία τύπων από
  υπάρχουσες μεταβλητές και ιδιότητες.
- Δεν επιτρέπει την απευθείας χρήση
  κλήσεων συναρτήσεων σε Type Context.

## Συνηθισμένα λάθη

> [!WARNING]
> Ένα αντικείμενο και ο τύπος του δεν είναι το ίδιο πράγμα.
>
> Χρησιμοποιώ το typeof όταν χρειάζομαι τον τύπο μιας υπάρχουσας τιμής.

## Εφαρμογή στο Portfolio

Στο Dynamic Icon Mapping θέλω να δημιουργήσω ένα αντικείμενο που θα αντιστοιχίζει αναγνωριστικά σε εικονίδια.

Ο συνδυασμός keyof και typeof θα μου επιτρέψει να δημιουργήσω έναν τύπο με τα έγκυρα αναγνωριστικά εικονιδίων, χωρίς να τα δηλώνω δεύτερη φορά.

## Σύνδεση με προηγούμενη γνώση

- Property Accessors: Ανακτώ τιμές.
- typeof: Αναφέρομαι στον τύπο μιας τιμής.
- keyof: Δημιουργώ έναν τύπο από κλειδιά.

## Σχετικές σημειώσεις

- [[JavaScript - Property Accessors]]
- [[TypeScript - Keyof Type Operator]]
- [[Typescript - Object Types]]
- [[TypeScript - Indexed Access Types]]

## Πηγές

- [TypeScript Handbook — Typeof Type Operator](https://www.typescriptlang.org/docs/handbook/2/typeof-types.html#the-typeof-type-operator)
- [TypeScript Handbook — Limitations](https://www.typescriptlang.org/docs/handbook/2/typeof-types.html#limitations)