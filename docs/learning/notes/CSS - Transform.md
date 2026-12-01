---
tags:
  - frontend/css
---

## Με απλά λόγια

Η transform αλλάζει την οπτική θέση ή μορφή ενός στοιχείου.

Στο hover σηκώνω λίγο την κάρτα χωρίς να αλλάξω τη θέση των γειτονικών καρτών στη διάταξη.

## Παράδειγμα

```css
/* Μετακινώ οπτικά την κάρτα όταν έχει hover. */
.card { transition: transform 0.4s; }
.card:hover { transform: translateY(-3px); }
```

Το translateY μετακινεί στον κατακόρυφο άξονα. Το scale μεγεθύνει γύρω από το transform-origin.

## Θέση στο layout και θέση στην οθόνη

Με `translateY(-3px)` βλέπω την κάρτα τρία pixels πιο πάνω. Ο χώρος της στο Grid παραμένει εκεί που ήταν. Με `scale(1.03)` η εικόνα μεγαλώνει οπτικά γύρω από το κέντρο και ο wrapper την κόβει στα άκρα.

## Συνηθισμένα λάθη

> [!WARNING]
> Ο μετασχηματισμός μπορεί να αλλάξει το ορατό overflow. Αν κάνω scale στην εικόνα, ελέγχω τα όρια του wrapper.

## Εφαρμογή στο Portfolio

Η κάρτα σηκώνεται κατά 3px στο hover και η εικόνα μεγεθύνεται ελαφρά.

- [Κώδικας Portfolio — components/work-grid-item.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/components/work-grid-item.tsx#L32-L47)

## Πηγές

- [W3C — transform property](https://www.w3.org/TR/css-transforms-1/#transform-property)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[CSS - Overflow]]. Ο κανόνας overflow στον wrapper κρατά το zoom μέσα στη μικρογραφία.
