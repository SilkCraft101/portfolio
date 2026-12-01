---
tags:
  - frontend/css
  - web/accessibility
---

## Ορισμός

Το prefers-reduced-motion διαβάζει την προτίμηση του χρήστη για λιγότερη κίνηση.

## Με απλά λόγια

Κρατάω την ένδειξη αλληλεπίδρασης, αλλά μπορώ να αφαιρέσω τη μετατόπιση και το zoom.

## Παράδειγμα

```css
/* Αφαιρώ τη μετατόπιση αν ζητείται μειωμένη κίνηση. */
@media (prefers-reduced-motion: reduce) {
  .card, .card:hover { transition: none; transform: none; }
}
```

Το reduce ενεργοποιεί τους κανόνες όταν το περιβάλλον ζητά περιορισμό κίνησης. Ελέγχω ξεχωριστά τον γονέα και την εικόνα.

## Μικρή κίνηση και ορατή ένδειξη

Στη ρύθμιση reduce η κάρτα μπορεί να κρατήσει το περίγραμμα focus χωρίς να σηκώνεται ή να μεγεθύνει την εικόνα. Ελέγχω χωριστά hover και πληκτρολόγιο, επειδή οι κανόνες τους ενεργοποιούνται από διαφορετικές ενέργειες.

## Συνηθισμένα λάθη

> [!WARNING]
> Η αφαίρεση του transform δεν αφαιρεί μόνη της άλλα transitions. Κρατάω το focus ορατό.

## Εφαρμογή στο Portfolio

Η κάρτα ορίζει ειδικούς κανόνες για reduce και ακυρώνει τους μετασχηματισμούς της κάρτας και της εικόνας.

- [Κώδικας Portfolio — components/work-grid-item.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/components/work-grid-item.tsx#L49-L65)

## Πηγές

- [W3C — prefers reduced motion](https://www.w3.org/TR/mediaqueries-5/#prefers-reduced-motion)

## Σχετικές γνώσεις

- **Σχετική έννοια.** [[CSS - Transform]]. Η media query ακυρώνει τις συγκεκριμένες μετατοπίσεις και κλίμακες.
