---
tags:
  - frontend/chakra-ui
---

## Ορισμός

Το Breadcrumb δείχνει τη θέση της τρέχουσας σελίδας στην ιεραρχία πλοήγησης.

## Με απλά λόγια

Από τη σελίδα του έργου γυρίζω στη λίστα έργων χωρίς να ψάχνω στο μενού.

## Παράδειγμα

```tsx
<Breadcrumb.Root><Breadcrumb.List>
  <Breadcrumb.Item><Breadcrumb.Link href="/works">Έργα</Breadcrumb.Link></Breadcrumb.Item>
  <Breadcrumb.Separator />
  <Breadcrumb.Item><Breadcrumb.CurrentLink>Portfolio</Breadcrumb.CurrentLink></Breadcrumb.Item>
</Breadcrumb.List></Breadcrumb.Root>
```

Το CurrentLink δηλώνει την τρέχουσα θέση. Με asChild μπορώ να χρησιμοποιήσω Next Link για προηγούμενο βήμα.

## Τι σημαίνει «βρίσκομαι εδώ»

Το πρώτο Item οδηγεί στο Works μέσω Next Link. Το CurrentLink δίνει έναν σαφή τελευταίο κρίκο με τον τίτλο του έργου. Αν προσθέσω νέο ενδιάμεσο επίπεδο, χρειάζομαι route που πράγματι εξυπηρετεί αυτή την επιστροφή.

## Συνηθισμένα λάθη

> [!WARNING]
> Διατηρώ τη σωστή σειρά Root, List και Item. Το Separator χωρίζει τα βήματα οπτικά.

## Εφαρμογή στο Portfolio

Το ProjectHero χρησιμοποιεί Next Link για τη διαδρομή έργων και εμφανίζει τον τίτλο του project ως τρέχον βήμα.

- [Κώδικας Portfolio — components/project-hero.tsx](https://github.com/SilkCraft101/portfolio/blob/fdfdc4733652b19afd999bf02e1226b0cda31470/components/project-hero.tsx#L36-L51)

## Πηγές

- [Chakra UI — usage](https://chakra-ui.com/docs/components/breadcrumb#usage)

## Σχετικές γνώσεις

- **Προαπαιτούμενο.** [[Next.js - Link]]. Με asChild το breadcrumb διατηρεί τη συμπεριφορά του πραγματικού συνδέσμου.
