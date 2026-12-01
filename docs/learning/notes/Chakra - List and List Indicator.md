---
tags:
  - frontend/chakra-ui
---

## Ορισμός

Το List δίνει δομή λίστας και το List.Indicator επιτρέπει δικό μου σύμβολο ανά στοιχείο.

## Με απλά λόγια

Κρατάω κάθε στόχο ως στοιχείο λίστας και βάζω checkmark μπροστά στο κείμενο.

## Παράδειγμα

```tsx
<List.Root variant="plain"><List.Item>
  <List.Indicator asChild><LuCheck /></List.Indicator>
  Σαφής στόχος
</List.Item></List.Root>
```

Το σύμβολο βρίσκεται μέσα στο Item. Το asChild χρησιμοποιεί το εικονίδιο ως παιδί του Indicator.

## Πού ανήκει το checkmark

Το `List.Item` κρατά μαζί το σύμβολο και το κείμενο ενός στόχου. Το `asChild` επιτρέπει να χρησιμοποιηθεί το SVG ως στοιχείο του Indicator. Αν το κείμενο περάσει σε δεύτερη γραμμή, παραμένει μέρος του ίδιου στοιχείου λίστας.

## Συνηθισμένα λάθη

> [!WARNING]
> Κρατάω το κείμενο του στόχου δίπλα στο σύμβολο. Το checkmark μόνο του δεν περιγράφει τον στόχο.

## Εφαρμογή στο Portfolio

Το ProjectProblemGoals κάνει map στους στόχους και βάζει ένα List.Indicator σε καθέναν.

- [Κώδικας Portfolio — components/project-problem-goals.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/components/project-problem-goals.tsx#L78-L92)

## Πηγές

- [Chakra UI — icon](https://chakra-ui.com/docs/components/list#icon)

## Σχετικές γνώσεις

- **Προαπαιτούμενο.** [[Chakra - Composition]]. Το asChild εξηγεί πώς ο Indicator συνεργάζεται με το εικονίδιο.
