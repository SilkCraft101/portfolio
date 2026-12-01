---
tags:
  - security/data-protection
---

## Ορισμός

Η αρχή του ελάχιστου προνομίου δίνει σε κάθε διαδικασία μόνο τα δικαιώματα που χρειάζεται.

## Με απλά λόγια

Για CI που διαβάζει κώδικα και εκτελεί ελέγχους, ξεκινάω με πρόσβαση ανάγνωσης.

## Παράδειγμα

```yaml
permissions:
  contents: read
```

Το contents αφορά την πρόσβαση του GITHUB_TOKEN στα περιεχόμενα του repository. Το checkout έχει χωριστή ρύθμιση για την αποθήκευση credentials.

## Αναγνωρίζω δύο χωριστές ρυθμίσεις

Το `permissions: contents: read` ορίζει πόσο μπορεί να κάνει το token στο repository. Το `persist-credentials: false` στο checkout αφορά αν μένει ρυθμισμένο credential για επόμενες Git εντολές. Διαβάζω και τις δύο γραμμές για να καταλάβω τι επιτρέπεται στη συνέχεια.

## Συνηθισμένα λάθη

> [!WARNING]
> Αν ένα νέο job χρειάζεται εγγραφή, εξετάζω δικαιώματα για το συγκεκριμένο job πριν διευρύνω ολόκληρο το workflow.

## Εφαρμογή στο Portfolio

Το CI δηλώνει contents: read και το checkout έχει persist-credentials: false.

- [Κώδικας Portfolio — .github/workflows/ci.yml](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/.github/workflows/ci.yml#L9-L23)

## Πηγές

- [GitHub — permissions](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#permissions)

## Σχετικές γνώσεις

- **Σχετική έννοια.** [[GitHub Actions - SHA Pinning]]. Ο περιορισμός δικαιωμάτων συμπληρώνει τον έλεγχο της έκδοσης εξωτερικού κώδικα.
