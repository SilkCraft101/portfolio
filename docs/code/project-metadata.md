# Project Metadata

## Σκοπός

Το `components/project-metadata.tsx` παρουσιάζει τα βασικά μεταδεδομένα κάθε έργου μέσα στο Project Hero.

## Δεδομένα

| Πεδίο       | Περιεχόμενο         |
| ----------- | ------------------- |
| `startDate` | Ημερομηνία έναρξης  |
| `status`    | Κατάσταση έργου     |
| `role`      | Ρόλος στην ανάπτυξη |
| `type`      | Τύπος έργου         |

Τα δεδομένα προέρχονται από το `lib/projects.ts` και μεταφέρονται στο component μέσω props.

## Διάταξη και εμφάνιση

- Διάταξη 2 × 2 μέσω `SimpleGrid`.
- Responsive αποστάσεις και κατακόρυφο padding, με πιο συμπαγή εμφάνιση από το `xl`.
- Περιορισμός του πλάτους μέσω `maxW="50ch"`.
- Χρήση `HStack` για την οριζόντια διάταξη εικονιδίου και περιεχομένου.
- Χρήση `Stack` για την κάθετη διάταξη ετικέτας και τιμής.
- Οριζόντιες διαχωριστικές γραμμές στο επάνω και κάτω μέρος, χωρίς κάθετα separators.
- Χρήση των Semantic Tokens `accent`, `fg.muted` και `border.subtle` για Light και Dark Mode.

## Εικονίδια

Τα εικονίδια προέρχονται από το `react-icons/lu`:

- `LuCalendarDays`: Έναρξη.
- `LuActivity`: Κατάσταση.
- `LuUserRound`: Ρόλος.
- `LuFolderCode`: Τύπος.

## Server και Client Components

Το `ProjectMetadata` παραμένει Server Component.

Τα εικονίδια μεταφέρονται στο `Icon` του Chakra UI ως React elements μέσω του `children`, αντί ως functions μέσω του `as` prop.

Με αυτόν τον τρόπο αποφεύγεται το Runtime Error που προκαλείται κατά τη μεταφορά μη σειριοποιήσιμων functions από Server σε Client Components.

## Σχετικά αρχεία

- [project-metadata.tsx](../../components/project-metadata.tsx)
- [projects.ts](../../lib/projects.ts)
- [Dynamic Project Page](../../app/works/[slug]/page.tsx)
