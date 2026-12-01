---
tags:
  - frontend/chakra-ui
---

## Ορισμός

Το Separator δίνει ορατό διαχωρισμό ανάμεσα σε μέρη μιας σελίδας.

## Με απλά λόγια

Βάζω μια γραμμή ανάμεσα στην εισαγωγή και στη λίστα.

## Παράδειγμα

```tsx
<Separator borderColor="border.subtle" my={6} w="full" />
```

Το borderColor χρησιμοποιεί το token του θέματος και το my προσθέτει κενό πάνω και κάτω.

## Πού βάζω τη γραμμή

Στο Works η γραμμή χωρίζει εισαγωγή και κάρτες. Το `my` δίνει απόσταση από τις γειτονικές περιοχές. Αν η νέα περιοχή χρειάζεται τίτλο για πλοήγηση ή για ανάγνωση, κρατάω και πραγματικό heading.

## Συνηθισμένα λάθη

> [!WARNING]
> Ο διαχωρισμός δεν αντικαθιστά έναν τίτλο ενότητας όταν ο αναγνώστης χρειάζεται να ξέρει τι ακολουθεί.

## Εφαρμογή στο Portfolio

Στο Works ο Separator βρίσκεται ακριβώς πριν από το SimpleGrid των καρτών.

- [Κώδικας Portfolio — app/works/page.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/app/works/page.tsx#L44-L53)

## Πηγές

- [Chakra UI — usage](https://chakra-ui.com/docs/components/separator#usage)

## Σχετικές γνώσεις

- **Σχετική έννοια.** [[HTML - Sections και Headings]]. Ο τίτλος ενότητας δίνει δομή που δεν δίνει μια οπτική γραμμή.
