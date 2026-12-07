# Mermaid Theme

**Αρχείο:** [mermaid-theme.ts.txt](../lib/mermaid-theme.ts.txt)

## Σκοπός

Κεντρική διαχείριση της χρωματικής εμφάνισης των διαγραμμάτων Mermaid σύμφωνα με την αισθητική του Portfolio.

## Λειτουργία

Το αρχείο εξάγει δύο αντικείμενα διαμόρφωσης:

- `mermaidLightTheme`: Χρωματική παλέτα για Light Mode.
- `mermaidDarkTheme`: Χρωματική παλέτα για Dark Mode.

Οι χρωματικές τιμές προέρχονται από τα υπάρχοντα Semantic Tokens του Chakra UI.

## Χρωματική διαμόρφωση

| Στοιχείο             | Light Mode | Dark Mode |
| -------------------- | ---------- | --------- |
| Φόντο                | `#F4E8D8`  | `#1B1214` |
| Κείμενο              | `#2B1B23`  | `#F4E8D6` |
| Κόμβοι               | `#F0D8B9`  | `#35251F` |
| Δευτερεύον χρώμα     | `#EBD3D5`  | `#38232D` |
| Συνδέσεις            | `#8A451C`  | `#F2B66D` |
| Περίγραμμα Subgraphs | `#D8C1AD`  | `#493039` |

## Σύνδεση με τον Renderer

Ο κεντρικός Mermaid Renderer επιλέγει την κατάλληλη χρωματική παλέτα σύμφωνα με το ενεργό Color Mode.

```typescript
theme: "base",
themeVariables:
  colorMode === "dark"
    ? mermaidDarkTheme
    : mermaidLightTheme,
```

Χρησιμοποιώ το θέμα `base` για την εφαρμογή προσαρμοσμένων χρωματικών τιμών.

Κατά την αλλαγή του Color Mode πραγματοποιείται νέο rendering του SVG.

## Αιτιολόγηση σχεδιασμού

- Κεντρική διαχείριση χρωμάτων.
- Οπτική συνέπεια με το Chakra UI Theme.
- Διαχωρισμός εμφάνισης και rendering.
- Επαναχρησιμοποίηση της παλέτας σε πολλαπλά διαγράμματα.
- Ευκολότερη συντήρηση.

## Περιορισμοί

Οι χρωματικές τιμές αντιγράφονται από το υπάρχον Chakra UI Theme και δεν ανακτώνται δυναμικά από τα Semantic Tokens.

Επομένως, μια μελλοντική αλλαγή της χρωματικής παλέτας του Portfolio απαιτεί αντίστοιχη ενημέρωση του Mermaid Theme.

## Σχετική τεχνική τεκμηρίωση

- [Chakra UI Provider](../../../docs/code/provider.md)
- [Color Mode](../../../docs/code/color-mode.md)
- [Mermaid Renderer](mermaid-renderer.md)
- [Mermaid Diagram](mermaid-diagram.md)

## Πηγές

- [Mermaid - Theme Configuration](https://mermaid.js.org/config/theming.html)
- [Mermaid - Configuration Schema](https://mermaid.js.org/config/schema-docs/config.html)
