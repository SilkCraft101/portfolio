// Εξάγω το αναγνωριστικό ενός βίντεο μόνο από αναγνωρισμένες διευθύνσεις του YouTube.
export function getYouTubeVideoId(source: string): string | null {
  try {
    const url = new URL(source);

    // Αποδέχομαι μόνο ασφαλείς συνδέσεις HTTPS χωρίς ενσωματωμένα διαπιστευτήρια ή ειδική θύρα.
    if (url.protocol !== "https:" || url.username || url.password || url.port) {
      return null;
    }

    let videoId: string | null = null;

    // Υποστηρίζω την κανονική διεύθυνση παρακολούθησης.
    if (
      url.hostname === "www.youtube.com" ||
      url.hostname === "youtube.com" ||
      url.hostname === "m.youtube.com"
    ) {
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v");
      }
    }

    // Υποστηρίζω και τις σύντομες διευθύνσεις κοινοποίησης.
    if (url.hostname === "youtu.be") {
      videoId = url.pathname.slice(1);
    }

    // Επαληθεύω τη μορφή του αναγνωριστικού πριν επιτρέψω τη δημιουργία του embed URL.
    if (!videoId || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
      return null;
    }

    return videoId;
  } catch {
    // Απορρίπτω μη έγκυρες διευθύνσεις χωρίς να διακόπτω την απόδοση του δοκιμίου.
    return null;
  }
}
