---
tags:
  - web/performance
---

## Με απλά λόγια

Το LCP μετρά τον χρόνο από την έναρξη της πλοήγησης μέχρι την απόδοση του μεγαλύτερου κατάλληλου υποψήφιου στοιχείου μέσα στο viewport.

Αν καθυστερεί το μεγάλο ορατό περιεχόμενο, εξετάζω πότε έγινε διαθέσιμο και πότε εμφανίστηκε.

## Παράδειγμα

```js
// Παρακολουθώ υποψήφιες εγγραφές LCP στον browser.
new PerformanceObserver(list => {
  for (const entry of list.getEntries()) console.log(entry.startTime);
}).observe({ type: "largest-contentful-paint", buffered: true });
```

Ο observer δίνει υποψήφιες εγγραφές σε browser που υποστηρίζει αυτόν τον τύπο. Ο υποψήφιος μπορεί να αλλάξει όσο φορτώνεται η σελίδα.

## Τι θα κατέγραφα σε πραγματική δοκιμή

Αρχικά καταγράφω τη σελίδα, το viewport και αν υπήρχε ζεστή cache. Καθώς η σελίδα φορτώνεται, ένα κείμενο μπορεί να είναι αρχικός υποψήφιος και να ακολουθήσει η μεγάλη εικόνα. Για να ερμηνεύσω την τιμή, χρειάζομαι τον τελικό κατάλληλο υποψήφιο και τις συνθήκες της δοκιμής.

## Συνηθισμένα λάθη

> [!WARNING]
> Δεν βγάζω αριθμό από το loading="eager". Χρειάζομαι πραγματική μέτρηση με συγκεκριμένη σελίδα και συνθήκες.

## Εφαρμογή στο Portfolio

Η μεγάλη εικόνα του Hero φορτώνεται eager και έχει sizes. Πρόκειται για σημείο που θα εξέταζα σε μέτρηση LCP.

- [Κώδικας Portfolio — components/project-hero.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/components/project-hero.tsx#L130-L145)

## Πηγές

- [W3C — largest contentful paint interface](https://www.w3.org/TR/largest-contentful-paint/#sec-largest-contentful-paint-interface)

## Σχετικές γνώσεις

- **Σχετική έννοια.** [[Next.js - Image]]. Τα loading και sizes επηρεάζουν την επιλογή και τη φόρτωση της εικόνας, χωρίς να δίνουν από μόνα τους τιμή LCP.
