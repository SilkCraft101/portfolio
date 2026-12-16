# Navbar

## Σκοπός

Το `components/navbar.tsx` παρέχει την κοινή πλοήγηση σε όλες τις σελίδες της εφαρμογής.

## Πλοήγηση

| Σύνδεσμος | Προορισμός                              |
| --------- | --------------------------------------- |
| Όνομα     | Αρχική σελίδα (`/`)                     |
| Works     | Τεχνικά και δημιουργικά έργα (`/works`) |
| About     | Προσωπική παρουσίαση (`/about`)         |
| GitHub    | Προσωπικό GitHub profile                |

Περιλαμβάνει επίσης το `ColorModeButton` για την εναλλαγή μεταξύ Light και Dark Mode.

## Τεχνικές αποφάσεις

- Χρήση `next/link` για εσωτερική πλοήγηση.
- Sticky τοποθέτηση στην κορυφή της σελίδας.
- Χρήση `flexWrap` για προσαρμογή σε μικρές οθόνες.
- Κοινά styles μέσω του `navLinkStyles`.
- Χρήση Semantic Tokens για τα χρώματα.
- Semantic HTML μέσω του στοιχείου `nav`.
- Προσβάσιμο όνομα μέσω του `aria-label`.
- Χρήση `noopener noreferrer` στον εξωτερικό σύνδεσμο.

Η λογική του χρωματικού θέματος παραμένει ανεξάρτητη στο `color-mode.tsx`.

## Global Background

- Αδιαφανές φόντο μέσω του Semantic Token `bg`.
- Κοινό βασικό χρώμα φόντου με το `body`.
- Αυτόματη προσαρμογή στο ενεργό Color Mode.
- Χρήση `isolation="isolate"` για ανεξάρτητο stacking context.

Το αδιαφανές φόντο διατηρεί τη χρωματική συνοχή και την αναγνωσιμότητα κατά το scrolling.

Η χρωματική διαχείριση περιγράφεται στην [τεχνική τεκμηρίωση του Provider](provider.md).

## Animated Japanese Lantern

Ενσωματώνω ένα παραδοσιακό ιαπωνικό χάρτινο φανάρι δίπλα στο όνομά μου, ως μέρος της αισθητικής Wabi-Sabi.

- Χρήση ανεξάρτητου React component `JapaneseLantern`.
- Ενσωμάτωση του γραφικού ως Inline SVG.
- Προσομοίωση εσωτερικού φωτισμού μέσω Radial Gradient.
- Δημιουργία θερμού εξωτερικού φωτοστέφανου μέσω `drop-shadow()`.
- Προσομοίωση τρεμοπαίγματος φλόγας μέσω CSS Keyframes.
- Συγχρονισμός του φωτισμού μέσω της κοινής CSS Custom Property `--lantern-intensity`.
- Διαχωρισμός της γεωμετρίας SVG από τη συμπεριφορά CSS.
- Διατήρηση της λειτουργικότητας σε Light και Dark Mode.

Η λογική του animation παραμένει ανεξάρτητη από τη λογική πλοήγησης του Navbar.

Η αναλυτική υλοποίηση περιγράφεται στην [τεχνική τεκμηρίωση του Japanese Lantern](japanese-lantern.md).

## Sakura & Lantern Garland

Ενσωματώνω μια ανθισμένη γιρλάντα Sakura με παραδοσιακά ιαπωνικά φαναράκια κατά μήκος του Navbar Separator, ως μέρος της αισθητικής Japanese Modern Minimalism.

- Χρήση ανεξάρτητου React component `SakuraSeparator`.
- Διαχωρισμός της γεωμετρίας SVG μέσω του `SakuraGarland`.
- Διατήρηση του βασικού οριζόντιου Separator.
- Χρήση `pb="20px"` για την αποφυγή επικάλυψης των στοιχείων πλοήγησης από τα άνθη.
- Responsive εμφάνιση σε διαφορετικές διαστάσεις οθόνης.
- Διατήρηση της αισθητικής συνοχής σε Light και Dark Mode.

Η διακοσμητική γιρλάντα παραμένει ανεξάρτητη από τη λογική πλοήγησης του Navbar.

Η αναλυτική υλοποίηση περιγράφεται στην [τεχνική τεκμηρίωση του Sakura Garland](sakura-garland.md).

## Σχετικά αρχεία

- [navbar.tsx](../../components/navbar.tsx)
- [layout.tsx](../../app/layout.tsx)
- [color-mode.tsx](../../components/ui/color-mode.tsx)
- [provider.tsx](../../components/ui/provider.tsx)
- [globals.css](../../app/globals.css)
- [japanese-lantern.tsx](../../components/japanese-lantern.tsx)
- [japanese-lantern.css](../../components/japanese-lantern.css)
- [Japanese Lantern](japanese-lantern.md)
- [sakura-separator.tsx](../../components/sakura-separator.tsx)
- [sakura-garland.tsx](../../components/sakura-garland.tsx)
- [sakura-garland.css](../../components/sakura-garland.css)
- [Sakura Garland](sakura-garland.md)

## Πηγές

- [Μαθησιακή τεκμηρίωση](../learning/README.md)
