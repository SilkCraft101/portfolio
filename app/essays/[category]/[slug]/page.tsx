import type { Metadata } from "next";
import Markdown from "react-markdown";
import { notFound } from "next/navigation";
import { Separator, Container, Text } from "@chakra-ui/react";
import Link from "next/link";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeCallouts from "rehype-callouts";
import remarkGfm from "remark-gfm";
import "katex/dist/katex.min.css";

import { getEssay, type EssayCategory } from "@/lib/essays";
import { isValidEssaySlug } from "@/lib/essay-utils";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { getYouTubeVideoId } from "@/lib/youtube";

type EssayPageProps = PageProps<"/essays/[category]/[slug]">;

// Ελέγχω κατά την εκτέλεση αν η κατηγορία URL ανήκει στις τέσσερις επιτρεπόμενες κατηγορίες.
function isEssayCategory(category: string): category is EssayCategory {
  return (
    category === "learning" ||
    category === "philosophy" ||
    category === "neurodiversity" ||
    category === "intentional-living"
  );
}

// Αντιστοιχίζω κάθε αναγνωριστικό κατηγορίας στην ελληνική ονομασία που εμφανίζεται στον επισκέπτη.
const categoryLabels: Record<EssayCategory, string> = {
  learning: "Πώς Μαθαίνουμε",
  philosophy: "Φιλοσοφία",
  neurodiversity: "Νευροδιαφορετικότητα",
  "intentional-living": "Συνειδητή Ζωή",
};

export async function generateMetadata({
  params,
}: EssayPageProps): Promise<Metadata> {
  const { category, slug } = await params;

  if (!isEssayCategory(category) || !isValidEssaySlug(slug)) {
    notFound();
  }

  const essay = await getEssay(category, slug);

  if (!essay) {
    notFound();
  }

  return {
    title: essay.title,
    description:
      essay.subtitle || `Κείμενο στην κατηγορία "${categoryLabels[category]}".`,
  };
}

export default async function EssayPage({ params }: EssayPageProps) {
  const { category, slug } = await params;

  if (!isEssayCategory(category) || !isValidEssaySlug(slug)) {
    notFound();
  }

  const essay = await getEssay(category, slug);

  if (!essay) {
    notFound();
  }

  return (
    <main id="main-content" lang="el">
      <Container maxW="3xl" py={8} className="essay-markdown">
        {/* Ο σύνδεσμος επιστροφής χρησιμοποιεί δυναμικά την κατηγορία και την αντίστοιχη ελληνική ονομασία. */}
        <Text mb={6}>
          <Link href={`/essays/${category}`}>
            ← Επιστροφή: {categoryLabels[category]}
          </Link>
        </Text>

        <h1>{essay.title}</h1>

        {essay.subtitle && (
          <p>
            <em>{essay.subtitle}</em>
          </p>
        )}

        <Separator borderColor="border.subtle" my={6} />

        <Markdown
          remarkPlugins={[remarkMath, remarkGfm]}
          rehypePlugins={[rehypeKatex, rehypeCallouts]}
          components={{
            // Περιβάλλω τους πίνακες με ένα container που επιτρέπει οριζόντια κύλιση σε μικρές οθόνες.
            table: ({ children }) => (
              <div className="essay-table-scroll">
                <table>{children}</table>
              </div>
            ),

            // Αναγνωρίζω τις ειδικές εγγραφές YouTube χωρίς να ενεργοποιώ την υποστήριξη raw HTML.
            img: ({ src, alt, title }) => {
              // Απαιτώ τόσο το ειδικό πρόθεμα YouTube: όσο και μια έγκυρη διεύθυνση βίντεο.
              if (
                typeof src === "string" &&
                alt?.startsWith("YouTube:") &&
                getYouTubeVideoId(src)
              ) {
                return (
                  <YouTubeEmbed
                    source={src}
                    title={alt.slice("YouTube:".length).trim()}
                  />
                );
              }

              // Διατηρώ την υποστήριξη των συνηθισμένων Markdown εικόνων, των οποίων οι διαστάσεις και τα εξωτερικά domains δεν είναι γνωστά.
              /* eslint-disable @next/next/no-img-element */
              return <img src={src} alt={alt} title={title} />;
              /* eslint-enable @next/next/no-img-element */
            },
          }}
        >
          {essay.content}
        </Markdown>
      </Container>
    </main>
  );
}
