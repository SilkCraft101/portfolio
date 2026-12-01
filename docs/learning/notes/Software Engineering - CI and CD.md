---
tags:
  - devops/ci-cd
---

## Ορισμός

Το CI ελέγχει τις αλλαγές συχνά με αυτοματοποιημένα βήματα. Το CD αφορά την παράδοση ή την ανάπτυξη της ελεγμένης έκδοσης.

## Με απλά λόγια

Τα tests απαντούν αν διατηρώ τη συμπεριφορά. Η ανάπτυξη αφορά το πού και πότε διατίθεται η έκδοση.

## Παράδειγμα

```sh
npm run lint
npm test
npm run typecheck
npm run build
```

Αυτά είναι βήματα επαλήθευσης. Ένα build μπορεί να χρησιμοποιηθεί για παράδοση, αν υπάρχει χωριστό βήμα ή υπηρεσία deployment.

## Ποια απόφαση ελέγχει κάθε βήμα

Το lint ελέγχει κανόνες κώδικα. Το typecheck ελέγχει συμβατότητα τύπων, τα tests συγκεκριμένες συμπεριφορές και το build τη δυνατότητα δημιουργίας έκδοσης. Κοιτάζω χωριστά τη ρύθμιση της παράδοσης όταν θέλω να μάθω αν και πότε διατίθεται η έκδοση.

## Συνηθισμένα λάθη

> [!WARNING]
> Ένα πράσινο CI δεν αποδεικνύει ότι έγινε deployment στην παραγωγή.

## Εφαρμογή στο Portfolio

Το δημοσιευμένο workflow εκτελεί lint, tests, typecheck και build. Η επαλήθευση περνά από matrix σε δύο Node versions.

- [Κώδικας Portfolio — .github/workflows/ci.yml](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/.github/workflows/ci.yml#L31-L44)

## Πηγές

- [GitHub — continuous integration](https://docs.github.com/en/actions/get-started/continuous-integration)
- [GitHub — continuous deployment](https://docs.github.com/en/actions/get-started/continuous-deployment)

## Σχετικές γνώσεις

- **Εφαρμογή.** [[GitHub Actions - Workflows]]. Το workflow συγκεντρώνει τους ελέγχους ως διαδοχικά βήματα.
