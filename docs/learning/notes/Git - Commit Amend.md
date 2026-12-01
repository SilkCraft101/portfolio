---
tags:
  - devops/git
---

## Ορισμός

Το commit --amend δημιουργεί νέο commit στη θέση του τελευταίου στο τρέχον branch.

## Με απλά λόγια

Μπορώ να διορθώσω το μήνυμα ή να προσθέσω staged αλλαγή στο τελευταίο τοπικό commit.

## Παράδειγμα

```sh
git commit --amend --no-edit
```

Το --no-edit κρατά το μήνυμα. Το νέο commit μπορεί να έχει διαφορετικό hash, επειδή έχει νέα περιεχόμενα ή metadata.

## Τι μπαίνει στο νέο commit

Πριν από amend κοιτάζω τι έχω στο staging area. Με `--no-edit` μένει το μήνυμα, αλλά οι staged αλλαγές μπορούν να μπουν στο νέο commit. Η παλιά και η νέα αναφορά εμφανίζονται ως διαφορετικές εγγραφές στο τοπικό ιστορικό του HEAD, όσο διατηρείται το reflog.

## Συνηθισμένα λάθη

> [!WARNING]
> Πριν από amend ελέγχω τα staged αρχεία. Σε δημοσιευμένο branch συντονίζω οποιαδήποτε μεταβολή ιστορικού με τους συνεργάτες.

## Εφαρμογή στο Portfolio

Στο Portfolio το validate είναι διαθέσιμο για επαλήθευση αλλαγών. Το amend είναι χωριστό εργαλείο του Git και δεν αποτελεί βήμα του script.

- [Κώδικας Portfolio — package.json](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/package.json#L5-L13)

## Πηγές

- [Git — Documentation/git commit.txt   amend](https://git-scm.com/docs/git-commit#Documentation/git-commit.txt---amend)

## Σχετικές γνώσεις

- **Προαπαιτούμενο.** [[Git - Diff]]. Με staged diff βλέπω ποιες αλλαγές θα συμμετέχουν πριν επιλέξω amend.
