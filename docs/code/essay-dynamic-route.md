# Δυναμική διαδρομή δοκιμίου

Το `app/essays/[category]/[slug]/page.tsx` αποδίδει τα δοκίμια των τεσσάρων θεματικών ενοτήτων της Γραφής. Η σελίδα και το `generateMetadata()` περιμένουν το `params`, επικυρώνουν κατηγορία και slug και καλούν τον κοινό loader `getEssay()`. Η `isEssayCategory()` ελέγχει κατά την εκτέλεση αν η κατηγορία είναι επιτρεπόμενη. Μη έγκυρη διαδρομή ή δοκίμιο που λείπει οδηγεί σε `notFound()`. Αποτυχίες ανάγνωσης ή parsing που φτάνουν στο error boundary εμφανίζουν γενικό μήνυμα και δυνατότητα επανάληψης.

Ο τίτλος και ο προαιρετικός υπότιτλος εμφανίζονται από το frontmatter. Ο υπότιτλος χρησιμοποιείται και ως metadata description, με γενική περιγραφή της κατηγορίας ως fallback. Το `categoryLabels`, τύπου `Record<EssayCategory, string>`, αντιστοιχίζει κάθε κατηγορία στην ελληνική ονομασία της. Χρησιμοποιώ την ίδια αντιστοίχιση στα metadata και στον δυναμικό σύνδεσμο επιστροφής προς τον αντίστοιχο κατάλογο.

## Απόδοση Markdown

- Το `react-markdown` αποδίδει το σώμα και τα απλά blockquotes. Η διαδρομή δεν φορτώνει plugin για raw HTML.
- Τα `remark-math` και `rehype-katex` αποδίδουν μαθηματικές εκφράσεις. Το CSS του KaTeX φορτώνεται στη διαδρομή. Το npm override `"katex": "$katex"` κρατά τις έμμεσες εξαρτήσεις στην έκδοση που ορίζει το project.
- Το `remark-gfm` υποστηρίζει GFM tables. Ο custom renderer βάζει κάθε πίνακα σε `essay-table-scroll` για οριζόντια κύλιση σε στενές οθόνες.
- Το `rehype-callouts` αποδίδει Obsidian callouts όπως `> [!note]`, και υποστηρίζει εμφώλευση. Τα `[!note]-` και `[!note]+` χρησιμοποιούν `details` και `summary` για αρχικά κλειστό ή ανοιχτό callout.

## Ενσωμάτωση βίντεο YouTube

Ο custom renderer `components.img` αναγνωρίζει τις ειδικές Markdown εγγραφές που προορίζονται για την ενσωμάτωση βίντεο.

Για την απόδοση ενός YouTube Player απαιτούνται:

- Το πρόθεμα `YouTube:` στο εναλλακτικό κείμενο της εικόνας.
- Ένα URL που γίνεται αποδεκτό από τη συνάρτηση `getYouTubeVideoId()`.

Όταν ικανοποιούνται και οι δύο συνθήκες, αποδίδεται το `YouTubeEmbed` component αντί για το συνηθισμένο HTML `img`.

Οι υπόλοιπες εγγραφές εικόνων εξακολουθούν να αποδίδονται μέσω του native `img`, διατηρώντας τα attributes `src`, `alt` και `title`.

Η εξαίρεση του κανόνα ESLint `@next/next/no-img-element` περιορίζεται στον συγκεκριμένο renderer, ώστε να υποστηρίζονται εξωτερικές εικόνες χωρίς προκαθορισμένα domains και διαστάσεις.

### Χρήση μέσω Obsidian

```markdown
![YouTube: Τίτλος βίντεο](https://www.youtube.com/watch?v=VIDEO_ID)
```

Υποστηρίζονται και οι σύντομοι σύνδεσμοι:

```markdown
![YouTube: Τίτλος βίντεο](https://youtu.be/VIDEO_ID)
```

Το πρόθεμα `YouTube:` είναι απαραίτητο για την αναγνώριση του βίντεο από το Portfolio.

### Ροή δεδομένων

1. Συγγραφή του δοκιμίου στο Obsidian.
2. Δημοσίευση του Markdown στο Vercel Blob.
3. Ανάκτηση του περιεχομένου μέσω του `getEssay()`.
4. Επεξεργασία του Markdown μέσω του `react-markdown`.
5. Αναγνώριση της ειδικής εγγραφής από τον custom renderer.
6. Επικύρωση του YouTube URL.
7. Απόδοση του responsive YouTube Player.

Δεν απαιτείται νέο deployment για κάθε προσθήκη βίντεο μετά τη δημοσίευση της υποδομής.

### Έλεγχοι

- Επιτυχής εμφάνιση στο Obsidian.
- Επιτυχής ανάκτηση από το Vercel Blob.
- Επιτυχής αναπαραγωγή στο localhost.
- Επιβεβαιωμένη λειτουργία σε Desktop και Mobile.
- 14 νέα unit tests για την επικύρωση YouTube URLs.
- Συνολικά 32 επιτυχημένα tests.
- TypeScript: 0 errors.
- ESLint: 0 errors και 0 warnings.

## Εκκρεμότητες

Παραμένει καταγεγραμμένο React warning για `script` tag στα δοκίμια. Η ακριβής αιτία παραμένει άγνωστη. Εκκρεμούν επίσης ειδικά regression tests για tables και callouts και η αξιολόγηση των ευρημάτων του προηγούμενου npm audit στις εξαρτήσεις ανάπτυξης.

Οι αυτοματοποιημένοι έλεγχοι YouTube καλύπτουν τον URL Parser, όχι την αναπαραγωγή στον browser. Η αναπαραγωγή έχει ελεγχθεί χειροκίνητα.

## Σχετικά αρχεία και πηγές

- [Διαδρομή δοκιμίου](../../app/essays/%5Bcategory%5D/%5Bslug%5D/page.tsx)
- [Error boundary](../../app/essays/error.tsx)
- [Ανάκτηση δοκιμίων](essays-lib.md)
- [Global CSS](globals-css.md)
- [YouTube URL Parser](youtube.md)
- [YouTube Embed Component](youtube-embed.md)
- [YouTube Tests](../../tests/youtube.test.mts)
- [Next.js Dynamic Route Segments](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes)
- [Next.js notFound()](https://nextjs.org/docs/app/api-reference/functions/not-found)
- [react-markdown Components](https://github.com/remarkjs/react-markdown#components)
- [remark-math](https://github.com/remarkjs/remark-math)
- [KaTeX Browser](https://katex.org/docs/browser.html)
- [remark-gfm](https://github.com/remarkjs/remark-gfm)
- [rehype-callouts](https://github.com/lin-stephanie/rehype-callouts)
- [Obsidian Callouts](https://help.obsidian.md/callouts)
- [MDN Blockquote](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/blockquote)
- [MDN Details](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details)
- [MDN iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe)
- [YouTube Embedded Players](https://developers.google.com/youtube/player_parameters)
- [npm Overrides](https://docs.npmjs.com/cli/configuring-npm/package-json#overrides)
- [npm audit](https://docs.npmjs.com/cli/commands/npm-audit/)
