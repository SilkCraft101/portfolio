"use client";

import { forwardRef, useEffect, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";

export const SakuraPetalCanvas = forwardRef<HTMLCanvasElement>(
  function SakuraPetalCanvas(_, ref) {
    const [mounted, setMounted] = useState(false);

    // Περιμένω την ενσωμάτωση του component στον browser
    // πριν αποκτήσω πρόσβαση στο document.body.
    useEffect(() => {
      setMounted(true);
    }, []);

    if (!mounted) return null;

    // Τοποθετώ το Canvas έξω από το stacking context
    // του Navbar, χωρίς να αλλάζω το React component tree.
    return createPortal(
      <canvas
        ref={ref}
        aria-hidden="true"
        className="sakura-petal-canvas"
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",

          // Υπολογίζω το πλάτος του ελεύθερου χώρου
          // αριστερά και δεξιά από το κύριο περιεχόμενο.
          "--sakura-side-space":
            "max(0px, calc((100% - var(--chakra-sizes-3xl, 48rem)) / 2))",

          // Περιορίζω την ορατότητα των πετάλων
          // αποκλειστικά στις πλευρικές περιοχές.
          clipPath: `polygon(
            0 0,
            var(--sakura-side-space) 0,
            var(--sakura-side-space) 100%,
            0 100%,
            0 0,
            calc(100% - var(--sakura-side-space)) 0,
            100% 0,
            100% 100%,
            calc(100% - var(--sakura-side-space)) 100%,
            calc(100% - var(--sakura-side-space)) 0,
            0 0
          )`,
          zIndex: 1,
        } as CSSProperties}
      />,
      document.body,
    );
  },
);


// Προσαρμόζω την εσωτερική ανάλυση του Canvas
// στις πραγματικές διαστάσεις εμφάνισης.
export function resizePetalCanvas(
  canvas: HTMLCanvasElement,
  context: CanvasRenderingContext2D,
) {
  const { width, height } = canvas.getBoundingClientRect();

  // Περιορίζω την πυκνότητα των pixels για να διατηρώ
  // ισορροπία μεταξύ ποιότητας εικόνας και απόδοσης.
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  const pixelWidth = Math.round(width * pixelRatio);
  const pixelHeight = Math.round(height * pixelRatio);

  // Αλλάζω την ανάλυση μόνο όταν είναι απαραίτητο.
  if (
    canvas.width !== pixelWidth ||
    canvas.height !== pixelHeight
  ) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }

  // Διατηρώ τις συντεταγμένες της φυσικής προσομοίωσης
  // σε CSS pixels, ανεξάρτητα από την πυκνότητα οθόνης.
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  return { width, height };
}
