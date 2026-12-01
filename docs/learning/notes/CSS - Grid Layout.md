---
tags:
  - frontend/css/layout
---

## Ορισμός

Το CSS Grid χωρίζει τον διαθέσιμο χώρο σε tracks στηλών και γραμμών.

## Με απλά λόγια

Σχεδιάζω δύο στήλες για κείμενο και εικόνα και αφήνω τα άμεσα παιδιά να πάρουν θέση στο πλέγμα.

## Παράδειγμα

```css
/* Ο γονέας αποφασίζει τα πλάτη των στηλών. */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  gap: 1rem;
}
```

Το gap είναι χωριστός χώρος ανάμεσα στα tracks. Οι δηλώσεις στηλών ανήκουν στον γονέα.

## Μετράω άμεσα παιδιά

Αν έχω δύο wrappers ως άμεσα παιδιά, το Grid τοποθετεί δύο items, ακόμη κι αν το πρώτο περιέχει τρεις παραγράφους. Για να μπουν αυτές οι παράγραφοι σε εσωτερικό Grid, ορίζω Grid και στον δικό τους γονέα.

## Συνηθισμένα λάθη

> [!WARNING]
> Μόνο τα άμεσα παιδιά του grid container γίνονται grid items. Ένα εσωτερικό wrapper ομαδοποιεί τα περιεχόμενα στη δική του θέση.

## Εφαρμογή στο Portfolio

Το Grid του Chakra μεταφέρει τους κανόνες του templateColumns στο CSS. Στο base το Hero χρησιμοποιεί ένα track.

- [Κώδικας Portfolio — components/project-hero.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/components/project-hero.tsx#L25-L34)

## Πηγές

- [W3C — grid containers](https://www.w3.org/TR/css-grid-1/#grid-containers)

## Σχετικές σημειώσεις

- [[CSS - minmax() and fr Units]]
- [[Chakra - SimpleGrid]]

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Chakra - Grid]]. Το Chakra component περιγράφει τον ίδιο CSS μηχανισμό μέσω props.
