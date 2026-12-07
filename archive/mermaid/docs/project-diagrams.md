# Project Diagrams

**Αρχείο:** [project-diagrams.ts.txt](../lib/project-diagrams.ts.txt)

## Σκοπός

Κεντρική αποθήκευση των ορισμών των αρχιτεκτονικών διαγραμμάτων σε σύνταξη Mermaid.

## Λειτουργία

Κάθε διάγραμμα αποθηκεύεται ως Template Literal, ώστε να διατηρεί τη σύνταξη Mermaid σε πολλαπλές γραμμές.

Ο ορισμός `portfolioArchitectureDiagram` παρουσιάζει:

- Την επικοινωνία του browser με την εφαρμογή.
- Την εσωτερική οργάνωση της εφαρμογής.
- Τις εξωτερικές υπηρεσίες περιεχομένου.
- Την υποδομή ανάπτυξης και δημοσίευσης.

## Σύνδεση με το μοντέλο δεδομένων

Κάθε έργο μπορεί να διαθέτει προαιρετικό αρχιτεκτονικό διάγραμμα μέσω του property `architectureDiagram`.

```typescript
architectureDiagram: portfolioArchitectureDiagram,
```

Το `ProjectArchitecture` λαμβάνει τον ορισμό μέσω του αντικειμένου `project` και τον μεταφέρει στο `MermaidDiagram`.

## Accessibility

Χρησιμοποιώ τα `accTitle` και `accDescr` για την παροχή προσβάσιμου τίτλου και περιγραφής στο παραγόμενο SVG.

Η επαλήθευση μέσω screen reader παραμένει εκκρεμής.

## Αιτιολόγηση σχεδιασμού

- Διαχωρισμός ορισμού και rendering των διαγραμμάτων.
- Διατήρηση της αναγνωσιμότητας του `lib/projects.ts`.
- Ανεξάρτητη τροποποίηση κάθε διαγράμματος.
- Διαχείριση των διαγραμμάτων μέσω Git.
- Δυνατότητα προσθήκης διαγραμμάτων για μελλοντικά έργα.

## Εκκρεμότητες

- Δημιουργία διαγραμμάτων ροής δεδομένων.
- Επέκταση της υποδομής για πολλαπλά διαγράμματα ανά έργο.

## Πηγή έμπνευσης

Γνώρισα το Mermaid μέσα από το ακόλουθο βίντεο του devaslife (Takuya Matsuyama), το οποίο αποτέλεσε την πηγή έμπνευσης για την ενσωμάτωση αρχιτεκτονικών διαγραμμάτων στο Portfolio.

- [devaslife - YouTube Video](https://www.youtube.com/watch?v=ou4BYmY8Dq0)

## Σχετική τεχνική τεκμηρίωση

- [Project Data Model](../../../docs/code/project-lib.md)
- [Project Architecture](../../../docs/code/project-architecture.md)
- [Mermaid Diagram](mermaid-diagram.md)
- [Mermaid Renderer](mermaid-renderer.md)

## Πηγές

- [Mermaid - Flowchart Syntax](https://mermaid.js.org/syntax/flowchart.html)
- [Mermaid - Accessibility](https://mermaid.js.org/config/accessibility.html)
