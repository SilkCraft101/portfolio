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

| Token              | Χρήση                         |
| ------------------ | ----------------------------- |
| `bg`               | Βασικό φόντο                  |
| `fg`               | Βασικό χρώμα κειμένου         |
| `fg.muted`         | Δευτερεύον κείμενο            |
| `border.subtle`    | Διακριτικά περιγράμματα       |
| `accent`           | Χρώμα έμφασης                 |
| `linkHover`        | Χρώμα συνδέσμων κατά το hover |
| `learningCard`     | Καρτέλα μάθησης               |
| `philosophyCard`   | Καρτέλα φιλοσοφίας            |
| `drillCard`        | Καρτέλα Drill μουσικής        |
| `currentMusicCard` | Καρτέλα τρέχουσας μουσικής    |

Οι χρωματικές τιμές προσαρμόζονται στο Light και Dark Mode.

## Global Background Colors

Το Semantic Token `bg.DEFAULT` αποτελεί το κεντρικό σημείο διαχείρισης του βασικού χρώματος φόντου.

| Color Mode | Χρώμα    | HEX       |
| ---------- | -------- | --------- |
| Light Mode | Ivory    | `#FCF4EE` |
| Dark Mode  | Charcoal | `#15161A` |

- Η επιλογή χρώματος πραγματοποιείται μέσω των συνθηκών `_light` και `_dark`.
- Το `body` χρησιμοποιεί τη μεταβλητή `--chakra-colors-bg`.
- Το Navbar χρησιμοποιεί το `bg="bg"`.
- Δεν απαιτούνται ανεξάρτητες χρωματικές τιμές ανά σελίδα.

Τα υπόλοιπα Semantic Tokens διατηρούν τις υπάρχουσες τιμές τους.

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
