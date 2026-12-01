---
tags:
- portfolio
- javascript
- objects
- dev
---


## Με απλά λόγια

Οι Property Accessors επιτρέπουν την πρόσβαση στις ιδιότητες ενός JavaScrtipt αντικειμένου.

Ένα αντικείμενο μπορεί να λειτουργήσει ως πίνακας αντιστοίχισης μεταξύ κλειδιών και τιμών.

Υπάρχουν δύο βασικοί τρόποι πρόσβασης:
- Dot Notation.
- Bracket Notation

## Dot Notation

Χρησιμοποιώ την τελεία όταν γνωρίζω εκ των προτέρων το όνομα της ιδιότητας.

```js
const computer = {
	cpu: "Apple M4",
	ram: 16,
};

console.log(computer.cpu);
// Apple M4
```

Το `cpu` είναι το συγκεκριμένο όνομα της ιδιότητας που θέλω.

## Bracket Notation

Χρησιμοποιώ αγκύλες όταν θέλω να προσπελάσω μια ιδιότητα μέσω μιας JavaScript έκφρασης.

```js
const computer = {
	cpu: "Apple M4",
	ram: 16,
};

const key = "cpu";

console.log(computer[key]);
//Apple M4
```

### Πώς λειτουργεί

1. Η JavaScript αξιολογεί τη μεταβλητή `key`.
2. Η τιμή της είναι `"cpu"`.
3. Αναζητά την αντίστοιχη ιδιότητα του αντικειμένου.
4. Ανακτά την τιμή `"Apple M4"`.

Επομένως, οι ακόλουθες εκφράσεις είναι ισοδύναμες:

```js
computer.cpu;
computer["cpu"];
computer[key];
```

## Ανάγνωση και τροποποίηση

Και οι δύο τρόποι επιτρέπουν την ανάγνωση και την αλλαγή μιας ιδιότητας.

```js
computer.ram = 32;

computer["ram"] = 64;
```

## Ονόματα ιδιοτήτων

Τα property keys είναι strings ή Symbols.

Η Bracket Notation επιτρέπει επίσης ονόματα που δεν αποτελούν έγκυρα αναγνωριστικά JavaScript.

```js
const computer = {
	"cpu model": "Apple M4",
};

console.log(computer["cpu model"]);
```

## Συνηθισμένα λάθη

> [!WARNING]
> Το `computer.key` αναζητά μια ιδιότητα
> με όνομα `key`.
>
> Το `computer[key]` χρησιμοποιεί την τιμή
> της μεταβλητής `key`.

Αν μια ιδιότητα δεν υπάρχει, η ανάγνωσή της
από ένα συνηθισμένο object επιστρέφει
`undefined`.

Χρειάζεται επίσης προσοχή όταν τα κλειδιά
προέρχονται από μη έμπιστη εξωτερική είσοδο.

## Εφαρμογή στο Portfolio

Στο Engineering Case Study θέλω να εμφανίζω
διαφορετικά εικονίδια ανάλογα με τη λειτουργία
κάθε έργου.

Η Bracket Notation μου επιτρέπει να επιλέγω
μια τιμή από ένα αντικείμενο αντιστοίχισης
χρησιμοποιώντας ένα δυναμικό αναγνωριστικό.

Αυτός είναι ο βασικός μηχανισμός που θα
χρησιμοποιήσω για το Dynamic Icon Mapping.

## Σχετικές σημειώσεις

- [[JavaScript - Variables (const & let)]]
- [[Typescript - Object Types]]
- [[TypeScript - Indexed Access Types]]
- [[React - Icons]]

> [!NOTE]
> Τα Property Accessors προσπελαύνουν τιμές
> κατά την εκτέλεση.
>
> Τα Indexed Access Types λειτουργούν στο
> σύστημα τύπων της TypeScript.

## Πηγές

- [MDN — Syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors#syntax)
- [MDN — Dot notation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors#dot_notation)
- [MDN — Bracket notation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors#bracket_notation)
- [MDN — Property names](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors#property_names)