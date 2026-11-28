# Home Page

## Σκοπός

Το `app/page.tsx` ορίζει την αρχική σελίδα του Portfolio στη διαδρομή `/`.

## Δομή

- `Hero`: Εισαγωγική παρουσίαση.
- `Separator`: Οπτικός διαχωρισμός των ενοτήτων.
- `About`: Σύντομη προσωπική παρουσίαση.

Το Navbar παρέχεται από το Root Layout.

## Τεχνικές αποφάσεις

- Η αρχική σελίδα παραμένει Server Component.
- Το `dynamic = "force-dynamic"` ενεργοποιεί το Dynamic Rendering σε κάθε νέο request, ώστε η ηλικία να υπολογίζεται εκ νέου.
- Το `id="main-content"` αποτελεί τον προορισμό του skip link.
- Η μορφοποίηση πραγματοποιείται μέσω Chakra UI.

## Σχετικά αρχεία

- [page.tsx](../../app/page.tsx)
- [hero.tsx](../../components/hero.tsx)
- [about.tsx](../../components/about.tsx)
- [layout.tsx](../../app/layout.tsx)

## Πηγές

- [Μαθησιακή τεκμηρίωση](../learning/README.md)
