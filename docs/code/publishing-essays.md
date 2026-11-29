# Δημοσίευση νέων δοκιμίων

Γράφω τα δοκίμια στο Obsidian και τα αποθηκεύω ως Markdown. Τα Properties γράφουν τον τίτλο και τον προαιρετικό υπότιτλο σε YAML Frontmatter στην αρχή του αρχείου.

```yaml
---
title: "Τίτλος δοκιμίου"
subtitle: "Υπότιτλος δοκιμίου"
---
```

Η σελίδα εμφανίζει ήδη τον τίτλο και τον υπότιτλο, οπότε δεν χρειάζεται να τους επαναλάβω στο σώμα.

## Ανέβασμα στο Vercel Blob

Κάθε δοκίμιο δημοσιεύεται στην αντίστοιχη θεματική ενότητα της Γραφής.

| Κατηγορία            | Blob pathname                         |
| -------------------- | ------------------------------------- |
| Πώς Μαθαίνουμε       | `essays/learning/<slug>.md`           |
| Φιλοσοφία            | `essays/philosophy/<slug>.md`         |
| Νευροδιαφορετικότητα | `essays/neurodiversity/<slug>.md`     |
| Συνειδητή Ζωή        | `essays/intentional-living/<slug>.md` |

1. Επιλέγω μοναδικό slug με πεζά λατινικά γράμματα, αριθμούς και μονές παύλες ανάμεσα στα τμήματα.
2. Ανεβάζω το Markdown από το Vercel Dashboard στο συνδεδεμένο public Blob Store, χρησιμοποιώντας το ακριβές pathname της κατηγορίας, χωρίς επιπλέον υποφακέλους ή αυτόματο suffix μετά το slug.
3. Ανοίγω τον αντίστοιχο κατάλογο και τη διαδρομή `/essays/<category>/<slug>` για να ελέγξω τίτλο, υπότιτλο και περιεχόμενο.

## Σχετικά αρχεία και πηγές

- [Ανάκτηση δοκιμίων](essays-lib.md)
- [Δυναμική διαδρομή δοκιμίου](essay-dynamic-route.md)
- [Obsidian Properties](https://help.obsidian.md/properties)
- [Vercel Blob SDK](https://vercel.com/docs/vercel-blob/using-blob-sdk)
