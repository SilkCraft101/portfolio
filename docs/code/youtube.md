# YouTube URL Parser

Το `lib/youtube.ts` αναλαμβάνει την αναγνώριση και την επικύρωση διευθύνσεων βίντεο YouTube πριν από τη δημιουργία ενός ενσωματωμένου player.

## Λειτουργία

Η συνάρτηση `getYouTubeVideoId()` δέχεται ένα URL ως string και επιστρέφει το αναγνωριστικό του βίντεο ή `null` όταν η διεύθυνση δεν πληροί τις απαιτήσεις.

Υποστηρίζονται:

- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtube.com/watch?v=VIDEO_ID`
- `https://m.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`

Οι πρόσθετες παράμετροι κοινοποίησης δεν επηρεάζουν την εξαγωγή του αναγνωριστικού.

## Ασφάλεια

- Χρήση του ενσωματωμένου URL API.
- Αποδοχή αποκλειστικά του πρωτοκόλλου HTTPS.
- Έλεγχος του hostname βάσει συγκεκριμένων επιτρεπόμενων domains.
- Απόρριψη URLs με διαπιστευτήρια ή μη προεπιλεγμένες θύρες.
- Επικύρωση του Video ID μέσω regular expression.
- Διαχείριση μη έγκυρων URLs χωρίς διακοπή της εφαρμογής.

Το αναγνωριστικό αποτελείται από ακριβώς 11 χαρακτήρες του συνόλου `A-Z`, `a-z`, `0-9`, `_` και `-`.

## Περιορισμοί

Η επικύρωση αφορά τη μορφή της διεύθυνσης και του αναγνωριστικού, όχι την ύπαρξη ή τη διαθεσιμότητα του βίντεο.

Δεν υποστηρίζονται ξεχωριστές διευθύνσεις Shorts, αναπαραγωγή playlists ή διατήρηση timestamps.

## Αυτοματοποιημένοι έλεγχοι

Το `tests/youtube.test.mts` περιλαμβάνει 14 unit tests με το Node.js Test Runner.

Ελέγχονται οι υποστηριζόμενες μορφές URLs, τα μη έγκυρα αναγνωριστικά, τα παραπλανητικά domains, τα μη ασφαλή πρωτόκολλα, οι μη προεπιλεγμένες θύρες και τα malformed URLs.

Κατά την αρχική υλοποίηση πέρασαν και τα 14 νέα tests, μαζί με τα 18 υπάρχοντα tests του Portfolio.

## Σχετικά αρχεία και πηγές

- [YouTube URL Parser](../../lib/youtube.ts)
- [YouTube Embed Component](youtube-embed.md)
- [YouTube Tests](../../tests/youtube.test.mts)
- [MDN URL API](https://developer.mozilla.org/en-US/docs/Web/API/URL)
- [MDN Regular Expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)
- [Node.js Test Runner](https://nodejs.org/api/test.html)
