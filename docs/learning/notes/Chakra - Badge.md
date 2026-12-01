---
tags:
  - frontend/chakra-ui
---

## Με απλά λόγια

Το Badge εμφανίζει μια μικρή ετικέτα με διακριτή οπτική έμφαση.

Χρησιμοποιώ ετικέτες για να διαβάζονται γρήγορα οι τεχνολογίες.

## Παράδειγμα

```tsx
<Badge variant="subtle">TypeScript</Badge>
```

Το variant αλλάζει την παρουσίαση. Το κείμενο μέσα στο Badge δηλώνει τι αναπαριστά.

## Η ετικέτα ξεκινά από τα δεδομένα

Με δύο τιμές στο `project.technologies` βλέπω δύο Badges. Αν μπει τρίτη τιμή, προστίθεται ένα Badge χωρίς επιπλέον JSX. Το περιεχόμενο της ετικέτας παραμένει διαθέσιμο ως κείμενο πέρα από το χρώμα.

## Συνηθισμένα λάθη

> [!WARNING]
> Για κλικ χρειάζομαι κατάλληλο link ή button. Το Badge από μόνο του παρουσιάζει πληροφορία.

## Εφαρμογή στο Portfolio

Το ProjectTechnologies δημιουργεί ένα Badge για κάθε εγγραφή του project.technologies.

- [Κώδικας Portfolio — components/project-technologies.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/components/project-technologies.tsx#L13-L30)

## Πηγές

- [Chakra UI — variants](https://chakra-ui.com/docs/components/badge#variants)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Chakra - Wrap]]. Το Wrap οργανώνει τις ετικέτες όταν η σειρά δεν χωρά.
