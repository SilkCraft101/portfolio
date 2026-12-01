---
tags:
  - devops/git
---

## Ορισμός

Τα refs είναι ονόματα που δείχνουν σε Git objects. Ένα branch συνήθως δείχνει στο τελευταίο commit της γραμμής εργασίας.

## Με απλά λόγια

Με το όνομα branch εντοπίζω πού βρίσκεται τώρα. Με συγκεκριμένο hash ανατρέχω στο ίδιο στιγμιότυπο.

## Παράδειγμα

```sh
git rev-parse HEAD
git show --no-patch fdfdc4733652b19afd999bf02e1226b0cda31470
```

Το HEAD συνήθως δείχνει συμβολικά στο τρέχον branch. Σε detached HEAD δείχνει απευθείας σε commit.

## Πότε χρησιμοποιώ branch και πότε hash

Για την τελευταία έκδοση του έργου μπορώ να ακολουθήσω το main. Για να βρω τις ίδιες γραμμές που υποστηρίζουν μια σημείωση, κρατάω το συγκεκριμένο commit hash. Αν αλλάξει το branch, ο σύνδεσμος στη σημείωση συνεχίζει να δείχνει στο στιγμιότυπο αναφοράς.

## Συνηθισμένα λάθη

> [!WARNING]
> Ένα branch μπορεί να μετακινηθεί. Για αναφορά σε ακριβή κώδικα κρατάω το commit hash.

## Εφαρμογή στο Portfolio

Οι σύνδεσμοι των μαθησιακών σημειώσεων δείχνουν στο ίδιο commit ώστε να μπορώ να ξαναβρώ τα scripts και τις γραμμές κώδικα.

- [Κώδικας Portfolio — package.json](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/package.json#L5-L13)

## Πηγές

- [Git — _specifying_revisions](https://git-scm.com/docs/gitrevisions#_specifying_revisions)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[Git - Commit Amend]]. Το amend δείχνει πώς το ίδιο branch μπορεί να δείχνει σε νέο commit.
