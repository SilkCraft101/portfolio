# Mermaid Renderer

**Αρχείο:** [mermaid-renderer.ts.txt](../lib/mermaid-renderer.ts.txt)

## Σκοπός

Κεντρική διαχείριση και συντονισμός της παραγωγής διαγραμμάτων Mermaid σε μορφή SVG.

## Λειτουργία

Η συνάρτηση `renderMermaid()` δέχεται δύο παραμέτρους:

- `definition`: Ορισμός του διαγράμματος σε σύνταξη Mermaid.
- `colorMode`: Ενεργό θέμα εμφάνισης (`light` ή `dark`).

Επιστρέφει ένα `Promise<string>` που περιέχει το παραγόμενο SVG.

## Render Queue

Η μέθοδος `mermaid.initialize()` μεταβάλλει την κοινή διαμόρφωση της βιβλιοθήκης.

Για την αποφυγή συγκρούσεων μεταξύ πολλαπλών ασύγχρονων renders χρησιμοποιώ μια κοινή ουρά εκτέλεσης.

```typescript
let renderQueue: Promise<void> = Promise.resolve();
```

Κάθε νέα εργασία περιμένει την ολοκλήρωση της προηγούμενης πριν ξεκινήσει.

```typescript
const task = renderQueue.then(async () => {
  // Διαμόρφωση Mermaid και παραγωγή SVG.
});
```

## Error Handling

Η αποτυχία ενός διαγράμματος δεν πρέπει να εμποδίζει την απόδοση των επόμενων.

```typescript
renderQueue = task.then(
  () => undefined,
  () => undefined,
);
```

Με αυτόν τον τρόπο η ουρά παραμένει λειτουργική ακόμη και όταν αποτύχει μια εργασία.

Το αρχικό Promise επιστρέφεται στο component, το οποίο αναλαμβάνει τη διαχείριση του σφάλματος.

## Dynamic Import

Η βιβλιοθήκη φορτώνεται ασύγχρονα όταν απαιτείται η παραγωγή διαγράμματος.

```typescript
const { default: mermaid } = await import("mermaid");
```

## Unique IDs

Κάθε rendering χρησιμοποιεί μοναδικό αναγνωριστικό.

```typescript
const id = `mermaid-${crypto.randomUUID()}`;
```

Έτσι αποφεύγονται συγκρούσεις μεταξύ των αναγνωριστικών των παραγόμενων SVG.

## Ασφάλεια

Χρησιμοποιώ τις ακόλουθες ρυθμίσεις:

- `startOnLoad: false`: Χειροκίνητος έλεγχος του rendering.
- `securityLevel: "strict"`: Περιορισμός HTML και διαδραστικών λειτουργιών.

Η υποδομή προορίζεται για έμπιστους ορισμούς διαγραμμάτων.

## Color Mode

Ο renderer επιλέγει την κατάλληλη χρωματική παλέτα από το `mermaid-theme.ts` πριν από κάθε rendering.

## Αιτιολόγηση σχεδιασμού

- Κεντρική διαχείριση του Mermaid API.
- Διαχωρισμός rendering και παρουσίασης.
- Διαδοχική εκτέλεση ασύγχρονων εργασιών.
- Απομόνωση αποτυχημένων εργασιών.
- Επαναχρησιμοποίηση της υποδομής.

## Περιορισμοί

Η ουρά συντονίζει τις εργασίες που χρησιμοποιούν τη συνάρτηση `renderMermaid()`.

Η επαλήθευση με πολλαπλά ταυτόχρονα διαγράμματα παραμένει εκκρεμής.

Οι εργασίες που έχουν ήδη εισαχθεί στην ουρά δεν ακυρώνονται όταν αφαιρείται ένα React Component.

## Σχετική τεχνική τεκμηρίωση

- [Mermaid Diagram](mermaid-diagram.md)
- [Mermaid Theme](mermaid-theme.md)
- [Project Diagrams](project-diagrams.md)
- [Project Architecture](../../../docs/code/project-architecture.md)

## Πηγές

- [Mermaid - API Usage](https://mermaid.js.org/config/usage.html#api-usage)
- [Mermaid - Configuration](https://mermaid.js.org/config/configuration.html)
- [MDN - Promise.then()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then)
