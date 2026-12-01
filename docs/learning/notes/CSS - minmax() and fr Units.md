---
tags:
  - frontend/css/layout
---

## Με απλά λόγια

Η minmax ορίζει ελάχιστο και μέγιστο μέγεθος track. Η μονάδα fr συμμετέχει στη μοιρασιά του διαθέσιμου χώρου.

Με 2fr και 3fr δίνω περισσότερη θέση στην εικόνα και με ελάχιστο 0 αφήνω τη στήλη να μικρύνει.

## Παράδειγμα

```css
/* Το κείμενο παίρνει 2 μέρη και η εικόνα 3. */
.hero { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); }
```

Στην απλή περίπτωση με διαθέσιμο χώρο και χωρίς άλλους περιορισμούς, τα tracks μοιράζονται τον χώρο μετά το gap σε 2/5 και 3/5.

## Υπολογίζω πρώτα το gap

Με διαθέσιμο πλάτος 1.020px και gap 20px μένουν 1.000px. Στο `2fr 3fr` μία μονάδα είναι 200px, άρα οι στήλες παίρνουν 400px και 600px αν δεν παρεμβαίνουν ελάχιστα μεγέθη. Με συνολικό πλάτος 520px και ίδιο gap μένουν 500px, δηλαδή 200px και 300px.

### Όταν με δεσμεύει ένα ελάχιστο πλάτος

Σε grid 520px με gap 20px και `minmax(300px, 2fr) minmax(0, 3fr)`, η πρώτη στήλη δεν χωρά στα 200px του αρχικού υπολογισμού. Κρατάει τα 300px και μένουν 200px για τη δεύτερη. Αν τα ελάχιστα πλάτη ξεπεράσουν συνολικά τον χώρο, μπορεί να υπάρξει overflow.

Στο Hero χρησιμοποιώ `minmax(0, 2fr) minmax(0, 3fr)` ώστε η πρώτη στήλη να μπορεί να μικρύνει κάτω από το πλάτος που θα ζητούσε ένα μακρύ περιεχόμενο. Μια αδιάσπαστη συμβολοσειρά μπορεί πάλι να ξεχειλίσει μέσα στο track. Τότε εξετάζω αν χρειάζεται wrapping ή οριζόντια κύλιση στο συγκεκριμένο στοιχείο.

```css
/* Μία στήλη μέχρι να υπάρχει χώρος για δύο. */
.hero { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
@media (min-width: 768px) {
  .hero { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); }
}
```

Το breakpoint εδώ είναι εκπαιδευτικό παράδειγμα CSS. Στο Portfolio το Chakra prop χρησιμοποιεί το `md` του θέματος.

- [CSS Grid — Υπολογισμός flexible tracks](https://www.w3.org/TR/css-grid-1/#algo-flex-tracks)

## Συνηθισμένα λάθη

> [!WARNING]
> Το ελάχιστο 0 δεν κάνει το περιεχόμενο μικρότερο από μόνο του. Μπορεί να χρειάζομαι wrapping ή overflow για πολύ μακριές λέξεις.

## Εφαρμογή στο Portfolio

Το Hero χρησιμοποιεί minmax(0, ...) στις responsive στήλες. Το Overview χρησιμοποιεί ισόποσα tracks όταν υπάρχει εικόνα.

- [Κώδικας Portfolio — components/project-hero.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/components/project-hero.tsx#L25-L34)

## Πηγές

- [W3C — track sizing](https://www.w3.org/TR/css-grid-1/#track-sizing)
- [W3C — fr unit](https://www.w3.org/TR/css-grid-1/#fr-unit)

## Σχετικές γνώσεις

- **Προαπαιτούμενο.** [[CSS - Grid Layout]]. Η μοιρασιά fr εφαρμόζεται στα tracks του γονέα.
