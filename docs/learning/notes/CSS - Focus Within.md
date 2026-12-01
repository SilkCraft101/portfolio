---
tags:
  - frontend/css
  - web/accessibility
---

## Ορισμός

Το :focus-within ταιριάζει όταν το στοιχείο ή κάποιος απόγονος έχει focus.

## Με απλά λόγια

Δίνω ορατό περίγραμμα στην κάρτα όταν ο σύνδεσμος μέσα στην κάρτα επιλέγεται με Tab.

## Παράδειγμα

```css
/* Το περίγραμμα εφαρμόζεται στον γονέα. */
.card:focus-within { outline: 2px solid currentColor; }
```

Το focus μένει στον σύνδεσμο. Ο γονέας αλλάζει εμφάνιση επειδή περιέχει το focused στοιχείο.

## Το focus ακολουθεί τον σύνδεσμο

Πατάω Tab και ο σύνδεσμος μέσα στην κάρτα έχει focus. Το περίγραμμα στον γονέα παραμένει ορατό. Με `.card:focus` ο κανόνας θα χρειαζόταν focus στον ίδιο τον γονέα, που εδώ δεν είναι το στοιχείο αλληλεπίδρασης.

## Συνηθισμένα λάθη

> [!WARNING]
> Ο selector δεν κάνει το div focusable. Η αλληλεπίδραση ανήκει σε σύνδεσμο ή κουμπί.

## Εφαρμογή στο Portfolio

Το Chakra _focusWithin δίνει ορατή ένδειξη στην κάρτα όταν το εσωτερικό link έχει focus.

- [Κώδικας Portfolio — components/work-grid-item.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/components/work-grid-item.tsx#L31-L44)

## Πηγές

- [W3C — the focus within pseudo](https://www.w3.org/TR/selectors-4/#the-focus-within-pseudo)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Portfolio - Έλεγχος πλοήγησης με πληκτρολόγιο]]. Η ίδια δοκιμή με Tab επιτρέπει να επαληθεύσω την ορατή εστίαση.
