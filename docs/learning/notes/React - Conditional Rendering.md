---
tags:
  - frontend/react
---

## Ορισμός

Το conditional rendering επιλέγει ποιο JSX θα επιστρέψει ένα component.

## Με απλά λόγια

Μια προαιρετική εικόνα εμφανίζεται μόνο όταν υπάρχει η αντίστοιχη τιμή.

## Παράδειγμα

```tsx
// Όταν λείπει ο τίτλος, το component επιστρέφει null.
function Preview({ title }: { title?: string }) {
  return title ? <p>{title}</p> : null;
}
```

Το null αφήνει το σημείο κενό. Για δύο ορατές εκβάσεις μπορώ να βάλω JSX και στους δύο κλάδους.

## Η ίδια τιμή σε δύο αποφάσεις

Στο Overview η ύπαρξη εικόνας επηρεάζει το JSX και τις στήλες. Όταν λείπει η τιμή, αφαιρώ το στοιχείο εικόνας και κρατάω μία στήλη. Αν άλλαζα μόνο το JSX, θα μπορούσε να μείνει αχρησιμοποίητο το δεύτερο track.

## Συνηθισμένα λάθη

> [!WARNING]
> Σε συνθήκη όπως count && <Badge />, το 0 μπορεί να εμφανιστεί. Χρησιμοποιώ count > 0 όταν αυτή είναι η πρόθεση.

## Εφαρμογή στο Portfolio

Το ProjectOverview ελέγχει την προαιρετική overviewImage και προσαρμόζει τόσο την εικόνα όσο και τις στήλες.

- [Κώδικας Portfolio — components/project-overview.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/components/project-overview.tsx#L15-L41)

## Πηγές

- [React — conditionally including jsx](https://react.dev/learn/conditional-rendering#conditionally-including-jsx)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Chakra - Grid]]. Η πληροφορία για την προαιρετική εικόνα φτάνει μέχρι το templateColumns.
