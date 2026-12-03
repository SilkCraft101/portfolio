import { getYouTubeVideoId } from "@/lib/youtube";

// Δέχομαι τη διεύθυνση του βίντεο και έναν περιγραφικό τίτλο για την προσβασιμότητα του player.
type YouTubeEmbedProps = {
  source: string;
  title: string;
};

export function YouTubeEmbed({ source, title }: YouTubeEmbedProps) {
  // Επαληθεύω τη διεύθυνση πριν δημιουργήσω το iframe.
  const videoId = getYouTubeVideoId(source);

  if (!videoId) {
    return null;
  }

  return (
    // Διατηρώ αναλογία 16:9 ανεξάρτητα από το πλάτος της οθόνης.
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${videoId}`}
      title={title.trim() || "YouTube Video"}
      loading="lazy"
      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      style={{
        display: "block",
        width: "100%",
        aspectRatio: "16 / 9",
        border: 0,
        borderRadius: "8px",
      }}
    />
  );
}
