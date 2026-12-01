---
tags:
  - devops/github-actions
---

## Ορισμός

Το SHA pinning αναφέρεται σε action μέσω του πλήρους hash ενός commit.

## Με απλά λόγια

Μπορώ να δω ποια συγκεκριμένη έκδοση κώδικα της action θα εκτελεστεί.

## Παράδειγμα

```yaml
uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6
```

Το hash είναι η πραγματική αναφορά. Το σχόλιο v6 βοηθά να διαβάσω σε ποια σειρά έκδοσης ανήκει.

## Διαβάζω την αναφορά που εκτελείται

Το πλήρες SHA αποφασίζει ποιος κώδικας εκτελείται. Το `# v6` είναι σχόλιο για τον αναγνώστη. Σε αλλαγή έκδοσης εξετάζω τις αλλαγές της action και επιβεβαιώνω ότι το SHA ανήκει στο επίσημο repository της.

## Συνηθισμένα λάθη

> [!WARNING]
> Όταν αναβαθμίζω action, ελέγχω το νέο πλήρες SHA και την πηγή της αλλαγής. Το σχόλιο δεν επηρεάζει τι εκτελείται.

## Εφαρμογή στο Portfolio

Το checkout και το setup-node είναι δεμένα σε πλήρη SHA.

- [Κώδικας Portfolio — .github/workflows/ci.yml](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/.github/workflows/ci.yml#L19-L29)

## Πηγές

- [GitHub — using third party actions](https://docs.github.com/en/actions/reference/security/secure-use#using-third-party-actions)

## Σχετικές γνώσεις

- **Σχετική έννοια.** [[Web Security - Principle of Least Privilege]]. Ακόμη και όταν η action είναι καρφιτσωμένη σε commit, δίνω στο job μόνο τα δικαιώματα που χρειάζεται.
