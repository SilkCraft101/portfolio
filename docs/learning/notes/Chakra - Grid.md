---
tags:
  - frontend/chakra-ui/layout
---

## Ορισμός

Το Grid είναι component που εκθέτει το CSS Grid μέσα από Chakra props.

## Με απλά λόγια

Ορίζω τις στήλες στο ίδιο σημείο όπου βάζω το κείμενο και την εικόνα.

## Παράδειγμα

```tsx
<Grid templateColumns={{ base: "1fr", md: "2fr 3fr" }} gap={4}>
  <Box>Κείμενο</Box><Box>Εικόνα</Box>
</Grid>
```

Το templateColumns παίρνει CSS τιμή. Το responsive object επιτρέπει διαφορετική διάταξη ανά breakpoint.

## Από το prop στις CSS στήλες

Το `templateColumns` εφαρμόζει `grid-template-columns` στον γονέα. Στο base το κείμενο και η εικόνα μπαίνουν σε διαδοχικά rows. Από md γίνονται δύο tracks στην ίδια γραμμή, εφόσον δεν υπάρχει άλλος κανόνας τοποθέτησης.

## Συνηθισμένα λάθη

> [!WARNING]
> Το SimpleGrid είναι βολικό για ίσες στήλες. Όταν θέλω αναλογία 2 προς 3, γράφω ρητά τα tracks.

## Εφαρμογή στο Portfolio

Το Hero έχει μία στήλη στο base και δυο άνισες στήλες από md.

- [Κώδικας Portfolio — components/project-hero.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/components/project-hero.tsx#L25-L34)

## Πηγές

- [Chakra UI — usage](https://chakra-ui.com/docs/components/grid#usage)

## Σχετικές σημειώσεις

- [[Chakra - SimpleGrid]]
- [[CSS - Grid Layout]]

## Σχετικές γνώσεις

- **Προαπαιτούμενο.** [[CSS - minmax() and fr Units]]. Εξηγεί γιατί το Hero χρησιμοποιεί δύο διαφορετικά fr και ελάχιστο 0.
