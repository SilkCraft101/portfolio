---
tags:
  - devops/github-actions
---

## Ορισμός

Ένα workflow ορίζει πότε τρέχει η αυτοματοποίηση και ποια jobs περιλαμβάνει.

## Με απλά λόγια

Με ενδιαφέρει ποιο συμβάν ξεκινά τους ελέγχους και ποια εντολή εκτελείται σε κάθε βήμα.

## Παράδειγμα

```yaml
on:
  pull_request:
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - run: node --version
```

Το on ορίζει το trigger, το job επιλέγει runner και τα steps εκτελούνται με τη δηλωμένη σειρά.

## Από το trigger μέχρι το βήμα

Το pull request ενεργοποιεί το workflow και το verify ορίζει τον runner. Το checkout φέρνει τα αρχεία. Το setup-node επιλέγει Node, και μετά ακολουθούν εγκατάσταση και εντολές του package.json. Αν αποτύχει η εγκατάσταση, κοιτάζω πρώτα το βήμα του npm προτού εξετάσω assertions.

## Συνηθισμένα λάθη

> [!WARNING]
> Για εντολές που χρειάζονται τα αρχεία του repository προηγείται checkout. Το παράδειγμα node --version δεν χρειάζεται αυτά τα αρχεία.

## Εφαρμογή στο Portfolio

Το CI ξεκινά σε pull request και σε push στο main. Το verify εγκαθιστά dependencies και τρέχει τους ελέγχους.

- [Κώδικας Portfolio — .github/workflows/ci.yml](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/.github/workflows/ci.yml#L1-L44)

## Πηγές

- [GitHub — workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[npm - Clean Install (npm ci)]]. Το βήμα εγκατάστασης ελέγχει ότι το package.json συμφωνεί με το lockfile.
