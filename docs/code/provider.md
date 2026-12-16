# Provider

## Σκοπός

Το `components/ui/provider.tsx` συνδυάζει το design system του Chakra UI με τη διαχείριση του χρωματικού θέματος.

Χρησιμοποιείται στο Root Layout.

## Λειτουργία

- Το `defineConfig` ορίζει τις προσαρμοσμένες ρυθμίσεις.
- Το `createSystem` τις συνδυάζει με το `defaultConfig`.
- Το `ChakraProvider` παρέχει το design system.
- Το `ColorModeProvider` διαχειρίζεται το χρωματικό θέμα.

## Semantic Tokens

Η χρωματική παλέτα ακολουθεί την αισθητική Japanese Modern Minimalism.

| Token           | Χρήση                         | Light Mode | Dark Mode |
| --------------- | ----------------------------- | ---------- | --------- |
| `bg`            | Βασικό φόντο                  | `#EADDD9`  | `#15161A` |
| `bg.card`       | Επιφάνεια των Cards           | `#E2D0CB`  | `#202126` |
| `fg`            | Βασικό χρώμα κειμένου         | `#302725`  | `#F4E8D6` |
| `fg.muted`      | Δευτερεύον κείμενο            | `#695955`  | `#B8B4AF` |
| `border.subtle` | Διακριτικά περιγράμματα       | `#CEB8B2`  | `#35363C` |
| `accent`        | Χρώμα έμφασης                 | `#914C39`  | `#F2B66D` |
| `linkHover`     | Χρώμα συνδέσμων κατά το hover | `#A63D50`  | `#E08B76` |

## Global Color Palette

- Το `bg.DEFAULT` ορίζει το καθολικό φόντο (Shakura Washi και Charcoal).
- Το `bg.card` ορίζει την κοινή επιφάνεια όλων των Cards που χρησιμοποιούν το συγκεκριμένο token.
- Οι χρωματικές τιμές προσαρμόζονται μέσω των συνθηκών `_light` και `_dark`.
- Το `body` χρησιμοποιεί τη μεταβλητή `--chakra-colors-bg`.
- Το Navbar χρησιμοποιεί το `bg="bg"`.
- Το `accent` στο Dark Mode αναφέρεται στο βασικό token `lantern`.
- Η κεντρική διαχείριση των χρωμάτων ακολουθεί την αρχή Single Source of Truth.

## Τεχνικές αποφάσεις

- Κεντρική διαχείριση της χρωματικής παλέτας.
- Χρήση Semantic Tokens αντί μεμονωμένων χρωμάτων στα components.
- Διατήρηση των προεπιλογών του Chakra UI.
- Χρήση `"use client"` για τη λειτουργία των providers.

## Σχετικά αρχεία

- [provider.tsx](../../components/ui/provider.tsx)
- [color-mode.tsx](../../components/ui/color-mode.tsx)
- [layout.tsx](../../app/layout.tsx)

## Πηγές

- [Μαθησιακή τεκμηρίωση](../learning/README.md)
