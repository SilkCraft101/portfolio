"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { renderMermaid } from "@/lib/mermaid-renderer";

// Δέχομαι τον ορισμό του διαγράμματος μέσω props.
type MermaidDiagramProps = {
  definition: string;
};

export function MermaidDiagram({ definition }: MermaidDiagramProps) {
  // Διατηρώ αναφορά στο DOM element που θα φιλοξενήσει το SVG.
  const containerRef = useRef<HTMLDivElement>(null);

  // Ανακτώ το ενεργό Color Mode της εφαρμογής.
  const { resolvedTheme, forcedTheme } = useTheme();
  const colorMode = forcedTheme || resolvedTheme;

  useEffect(() => {
    // Περιμένω μέχρι να είναι διαθέσιμο το ενεργό θέμα.
    if (colorMode !== "light" && colorMode !== "dark") {
      return;
    }

    // Διατηρώ την επαληθευμένη τιμή του Color Mode.
    const activeColorMode = colorMode;

    // Αποτρέπω την εμφάνιση παλαιότερων αποτελεσμάτων.
    let cancelled = false;

    async function renderDiagram() {
      try {
        // Αναθέτω την παραγωγή του SVG στον κεντρικό renderer, ο οποίος συντονίζει τις ασύγχρονες διαδικασίες.
        const svg = await renderMermaid(definition, activeColorMode);

        // Εμφανίζω μόνο το αποτέλεσμα του ενεργού Effect.
        if (!cancelled && containerRef.current) {
          containerRef.current.innerHTML = svg;
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Mermaid rendering failed", error);

          if (containerRef.current) {
            containerRef.current.textContent =
              "Το διάγραμμα δεν είναι διαθέσιμο.";
          }
        }
      }
    }

    void renderDiagram();

    // Αγνοώ τα αποτελέσματα προηγούμενων Effects.
    return () => {
      cancelled = true;
    };
  }, [definition, colorMode]);

  return <div ref={containerRef} />;
}
