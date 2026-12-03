# YouTube Embed Component

Το `components/youtube-embed.tsx` αποδίδει έναν ενσωματωμένο YouTube Player μέσα στα δοκίμια του Portfolio, χωρίς πρόσθετες εξαρτήσεις.

## Props

- `source: string`: Η διεύθυνση του βίντεο.
- `title: string`: Ο περιγραφικός τίτλος του player.

## Λειτουργία

1. Επικυρώνω τη διεύθυνση μέσω της συνάρτησης `getYouTubeVideoId()`.
2. Επιστρέφω `null` εάν η διεύθυνση δεν είναι έγκυρη.
3. Δημιουργώ το embed URL χρησιμοποιώντας αποκλειστικά το επικυρωμένο Video ID.
4. Αποδίδω τον player μέσω ενός HTML iframe.

## Responsive Design

- Πλάτος 100% του διαθέσιμου χώρου.
- Σταθερή αναλογία διαστάσεων 16:9.
- Στρογγυλεμένες γωνίες 8px.
- Υποστήριξη προβολής πλήρους οθόνης.

## Απόδοση και προσβασιμότητα

Το `loading="lazy"` επιτρέπει στον browser να αναβάλει τη φόρτωση του iframe μέχρι να πλησιάσει την ορατή περιοχή.

Το `title` παρέχει περιγραφική ονομασία για τις υποστηρικτικές τεχνολογίες. Εάν ο τίτλος είναι κενός, χρησιμοποιείται το `YouTube Video`.

## Ασφάλεια και ιδιωτικότητα

Το iframe χρησιμοποιεί αποκλειστικά το domain `www.youtube-nocookie.com` για το Privacy-Enhanced Mode.

Η συγκεκριμένη λειτουργία περιορίζει την εξατομίκευση, αλλά δεν εγγυάται πλήρη απουσία παρακολούθησης από τρίτους.

Η πολιτική `strict-origin-when-cross-origin` περιορίζει τις πληροφορίες του referrer που αποστέλλονται σε διαφορετικό origin.

Δεν ενεργοποιείται η υποστήριξη raw HTML στο Markdown.

## Χρήση μέσω Obsidian

Η ενσωμάτωση ενός βίντεο πραγματοποιείται με την ακόλουθη σύνταξη:

```markdown
![YouTube: Τίτλος βίντεο](https://www.youtube.com/watch?v=VIDEO_ID)
```

Το πρόθεμα `YouTube:` επιτρέπει στον custom Markdown renderer να διαχωρίζει τα βίντεο από τις συνηθισμένες εικόνες.

Το Markdown δημοσιεύεται μέσω της υπάρχουσας υποδομής Vercel Blob, χωρίς να απαιτείται νέο deployment για κάθε βίντεο.

## Έλεγχοι

- Επιτυχής εμφάνιση στο Obsidian.
- Επιτυχής ανάκτηση Markdown από Vercel Blob.
- Επιτυχής αναπαραγωγή στο localhost.
- Επιβεβαιωμένη λειτουργία σε Desktop και Mobile.
- TypeScript: 0 errors.
- ESLint: 0 errors και 0 warnings.

Η αναπαραγωγή εξαρτάται από τη διαθεσιμότητα του βίντεο και τις ρυθμίσεις ενσωμάτωσης του YouTube.

## Σχετικά αρχεία και πηγές

- [YouTube Embed Component](../../components/youtube-embed.tsx)
- [YouTube URL Parser](youtube.md)
- [Δυναμική διαδρομή δοκιμίου](essay-dynamic-route.md)
- [MDN iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe)
- [MDN Aspect Ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio)
- [YouTube Embedded Players](https://developers.google.com/youtube/player_parameters)
- [YouTube Privacy-Enhanced Mode](https://support.google.com/youtube/answer/171780)
