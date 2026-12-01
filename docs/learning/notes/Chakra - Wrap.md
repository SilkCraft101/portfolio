---
tags:
  - frontend/chakra-ui/layout
---

## Με απλά λόγια

Το Wrap οργανώνει στοιχεία με flex wrapping.

Αν οι ετικέτες ξεπερνούν το διαθέσιμο πλάτος, οι επόμενες κατεβαίνουν σε νέα γραμμή.

## Παράδειγμα

```tsx
<Wrap gap={2}>
  <Badge>React</Badge>
  <Badge>TypeScript</Badge>
  <Badge>Chakra UI</Badge>
</Wrap>
```

Το gap ορίζει την απόσταση και στην αλλαγή γραμμής. Το πλήθος ανά γραμμή προκύπτει από τον διαθέσιμο χώρο.

## Τι συμβαίνει όταν στενέψει η σειρά

Αν χωρούν μόνο δύο από τις τρεις ετικέτες, η τρίτη προχωρά στη νέα γραμμή με το δικό της πλάτος. Αν θέλω αναγκαστικά δύο ισόποσες στήλες ανεξάρτητα από το μήκος, το Wrap δεν προσφέρει αυτόν τον κανόνα.

## Συνηθισμένα λάθη

> [!WARNING]
> Για ίσο πλήθος στηλών ανά breakpoint χρησιμοποιώ Grid ή SimpleGrid.

## Εφαρμογή στο Portfolio

Το Wrap περιβάλλει τα Technology Badges και τους αφήνει να αναδιπλωθούν στο διαθέσιμο πλάτος.

- [Κώδικας Portfolio — components/project-technologies.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/components/project-technologies.tsx#L13-L30)

## Πηγές

- [Chakra UI — usage](https://chakra-ui.com/docs/components/wrap#usage)

## Σχετικές γνώσεις

- **Εναλλακτική.** [[Chakra - SimpleGrid]]. Το SimpleGrid είναι εναλλακτική όταν ορίζω εγώ το πλήθος στηλών.
