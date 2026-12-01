---
tags:
  - devops/git
---

## Με απλά λόγια

Το --force-with-lease ελέγχει την αναμενόμενη τιμή ενός remote ref πριν επιτρέψει αλλαγή του ref.

Όταν συζητάμε αλλαγή ήδη δημοσιευμένου ιστορικού, θέλω να ξέρω ποια ακριβώς remote έκδοση υποθέτω.

## Παράδειγμα

```sh
git ls-remote origin refs/heads/main
# Εκπαιδευτικό παράδειγμα ανάγνωσης του τρέχοντος remote ref.
```

Με ρητό expected hash η lease συγκρίνει την τιμή του remote ref με εκείνη που περιμένω. Χωρίς ρητή τιμή η συνήθης μορφή βασίζεται στον remote-tracking ref.

## Ποια αναφορά συγκρίνει η lease

Σκέφτομαι το remote branch ως ref που δείχνει σε SHA Α. Η lease με ρητή αναμενόμενη τιμή ζητά να είναι ακόμη Α πριν από ενημέρωση. Αν στο μεταξύ έγινε Β, το Git δεν εκτελεί την αλλαγή. Εξετάζω τον λόγο που κινήθηκε το ref πριν από δεύτερη προσπάθεια.

## Συνηθισμένα λάθη

> [!WARNING]
> Ένα background fetch μπορεί να ενημερώσει τον remote-tracking ref. Η lease επίσης δεν αντικαθιστά branch protection.

## Εφαρμογή στο Portfolio

Το workflow αντιδρά σε push στο main. Η lease είναι συμπληρωματική γνώση για τη διαχείριση refs και δεν αποτελεί βήμα του CI.

- [Κώδικας Portfolio — .github/workflows/ci.yml](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/.github/workflows/ci.yml#L3-L7)

## Πηγές

- [Git — Documentation/git push.txt   force with lease](https://git-scm.com/docs/git-push#Documentation/git-push.txt---force-with-lease)

## Σχετικές γνώσεις

- **Προαπαιτούμενο.** [[Git - References and Commit History]]. Ο διαχωρισμός ονόματος branch και hash εξηγεί τι ελέγχει η lease.
