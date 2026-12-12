# Japanese Lantern

## Σκοπός

Ενσωματώνω ένα παραδοσιακό ιαπωνικό χάρτινο φανάρι (Chōchin) στο Navbar, ως μέρος της προσωπικής αισθητικής του Portfolio, εμπνευσμένης από το Wabi-Sabi.

Στόχος μου είναι να προσομοιώσω τον θερμό φωτισμό και το φυσικό τρεμόπαιγμα ενός κεριού, διατηρώντας σταθερή τη γεωμετρία του φαναριού.

## Προέλευση του γραφικού

Χρησιμοποιώ ως βάση το SVG Paper Lantern από το Openclipart, το οποίο διατίθεται υπό CC0.

Προσαρμόζω το αρχικό γραφικό στις αισθητικές και τεχνικές απαιτήσεις του Portfolio.

- [Αρχικό γραφικό](https://openclipart.org/detail/300450/paper-lantern)

## Αρχιτεκτονική

Διαχωρίζω την υλοποίηση σε τρία επίπεδα:

- `navbar.tsx`: Ενσωμάτωση του component στην πλοήγηση.
- `japanese-lantern.tsx`: Δομή και γεωμετρία του SVG.
- `japanese-lantern.css`: Φωτισμός και animation.

Με αυτόν τον διαχωρισμό διατηρώ τη συμπεριφορά του φαναριού ανεξάρτητη από τη λογική του Navbar.

## Μετάβαση από External SVG σε Inline SVG

Αρχικά χρησιμοποιώ το SVG ως εξωτερική εικόνα μέσω του Image component του Next.js.

Η προσέγγιση αυτή περιορίζει τον άμεσο έλεγχο των εσωτερικών SVG elements από το CSS της σελίδας.

Μετατρέπω το SVG σε JSX και δημιουργώ το ανεξάρτητο React component `JapaneseLantern`.

Με την ενσωμάτωση του SVG στο DOM μπορώ να διαχειρίζομαι τον εσωτερικό και τον εξωτερικό φωτισμό μέσω ενός κοινού μηχανισμού CSS.

## Εσωτερικός φωτισμός

Διαχωρίζω το σταθερό σώμα του φαναριού από το επίπεδο εσωτερικού φωτισμού.

- Χρησιμοποιώ `radialGradient` για τη διάχυση του φωτός.
- Ορίζω διαφορετικά χρώματα και επίπεδα αδιαφάνειας
  μέσω των gradient stops.
- Χρησιμοποιώ το `lantern-light` ως ανεξάρτητο
  φωτεινό επίπεδο.
- Ενισχύω τη φωτεινότητα μέσω του `brightness(3)`.
- Μεταβάλλω την ένταση μέσω του `opacity`.

Η γεωμετρία και το σώμα του φαναριού παραμένουν σταθερά.

## Εξωτερικός φωτισμός

Χρησιμοποιώ τη συνάρτηση `drop-shadow()` στο γονικό SVG για να δημιουργήσω θερμό φωτοστέφανο γύρω από το περίγραμμα του φαναριού.

Το RGB χρώμα καθορίζει τη θερμή απόχρωση του φωτός, ενώ η μεταβαλλόμενη αδιαφάνεια καθορίζει την έντασή του.

## CSS Animation

Χρησιμοποιώ τον κανόνα `@keyframes flicker` για την προσομοίωση του τρεμοπαίγματος της φλόγας.

- Διάρκεια κύκλου: 5 δευτερόλεπτα.
- Χρονική συνάρτηση: `linear`.
- Επανάληψη: `infinite`.
- Ενδιάμεσες χρονικές στάσεις σε άνισες αποστάσεις.
- Τιμές έντασης μεταξύ 0.8 και 1.
- Ίδια αρχική και τελική τιμή για ομαλή επανάληψη.

Αποφεύγω τη συμμετρική αυξομείωση της φωτεινότητας, ώστε το αποτέλεσμα να θυμίζει περισσότερο φλόγα.

Το animation παραμένει περιοδικό και δεν αποτελεί πραγματικά τυχαία προσομοίωση.

## Συγχρονισμός φωτισμού

Αρχικά ο εσωτερικός φωτισμός μεταβάλλεται ανεξάρτητα από το σταθερό εξωτερικό φωτοστέφανο.

Για να αντιμετωπίσω αυτή την ασυνέπεια χρησιμοποιώ μία κοινή CSS Custom Property:

`--lantern-intensity`

Καταχωρίζω τη μεταβλητή μέσω του `@property`:

- `syntax: "<number>"`: Αριθμητικός τύπος δεδομένων.
- `inherits: true`: Κληρονομικότητα της τιμής.
- `initial-value: 1`: Προκαθορισμένη ένταση φωτισμού.

Η καταχώριση επιτρέπει την ομαλή αριθμητική παρεμβολή των τιμών κατά τη διάρκεια του animation.

Εφαρμόζω το animation στο γονικό SVG και χρησιμοποιώ τη μεταβαλλόμενη τιμή μέσω της `var()`:

- Στο `opacity` του εσωτερικού φωτισμού.
- Στην αδιαφάνεια του χρώματος του `drop-shadow()`.

Διατηρώ έτσι μία μοναδική πηγή αλήθειας για την ένταση του φωτισμού.

## Ροή λειτουργίας

```text
@keyframes flicker
        |
        v
--lantern-intensity
        |
        +-- opacity
        |   Εσωτερικός φωτισμός
        |
        +-- drop-shadow()
            Εξωτερικός φωτισμός
```

## Αντιμετώπιση Hydration Error

Κατά την αρχική ενσωμάτωση του CSS μέσα στο Inline SVG παρουσιάστηκε απόκλιση μεταξύ Server και Client Rendering στη δήλωση του `@property`.

Μεταφέρω τους κανόνες CSS σε ανεξάρτητο αρχείο `japanese-lantern.css`, το οποίο εισάγω στο component.

Με αυτή την αλλαγή αντιμετωπίζω το συγκεκριμένο Hydration Error και επιτυγχάνω σαφέστερο διαχωρισμό ευθυνών μεταξύ JSX και CSS.

## Light και Dark Mode

Διατηρώ κοινό μηχανισμό φωτισμού και στα δύο χρωματικά θέματα.

Το θερμό φωτοστέφανο εμφανίζει μεγαλύτερη αντίθεση στο Dark Mode λόγω του σκοτεινού φόντου.

## Προσβασιμότητα

Το φανάρι αποτελεί διακοσμητικό στοιχείο και δεν μεταφέρει απαραίτητες πληροφορίες πλοήγησης.

Η υποστήριξη του `prefers-reduced-motion` παραμένει προς ολοκλήρωση ή επιβεβαίωση.

## Τεχνικοί έλεγχοι

Εκτελώ το Full Validation μέσω της εντολής:

```bash
npm run validate
```

Αποτελέσματα τοπικών ελέγχων στις 12 Δεκεμβρίου 2026:

| Έλεγχος                | Αποτέλεσμα |
| ---------------------- | ---------- |
| ESLint                 | Επιτυχής   |
| TypeScript             | Επιτυχής   |
| Unit tests             | 32/32      |
| Production build       | Επιτυχής   |
| Static page generation | 10/10      |
| Git diff checks        | Επιτυχής   |
| Full Validation        | Επιτυχής   |

Πραγματοποιώ επίσης οπτικό έλεγχο της εμφάνισης και της συμπεριφοράς του φωτισμού στον browser.

Τα υπάρχοντα unit tests ελέγχουν τη γενική λειτουργικότητα του Portfolio και όχι ειδικά το animation του φαναριού.

## Περιορισμοί και μελλοντικές βελτιώσεις

- Βελτίωση της αντίθεσης του φωτισμού στο Light Mode.
- Περαιτέρω αισθητική ρύθμιση του τρεμοπαίγματος.
- Επιβεβαίωση ή ολοκλήρωση του prefers-reduced-motion.
- Τελική επαλήθευση στο production περιβάλλον.

## Σχετικά αρχεία

- [Japanese Lantern Component](../../components/japanese-lantern.tsx)
- [Japanese Lantern CSS](../../components/japanese-lantern.css)
- [Αρχικό SVG](../../public/svg/japanese-lantern.svg)
- [Navbar Component](../../components/navbar.tsx)
- [Navbar Documentation](navbar.md)

## Πηγές

- [MDN - SVG](https://developer.mozilla.org/en-US/docs/Web/SVG)
- [MDN - radialGradient](https://developer.mozilla.org/en-US/docs/Web/SVG/Element/radialGradient)
- [MDN - @keyframes](https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes)
- [MDN - animation](https://developer.mozilla.org/en-US/docs/Web/CSS/animation)
- [MDN - drop-shadow()](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/drop-shadow)
- [MDN - brightness()](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/brightness)
- [MDN - CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties)
- [MDN - @property](https://developer.mozilla.org/en-US/docs/Web/CSS/@property)
- [React - Writing Markup with JSX](https://react.dev/learn/writing-markup-with-jsx)
- [Openclipart - Paper Lantern](https://openclipart.org/detail/300450/paper-lantern)
