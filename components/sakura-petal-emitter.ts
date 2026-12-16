type PetalOrigin = {
  x: number;
  y: number;
};

export function getRandomPetalOrigin(
  separator: HTMLElement,
  canvas: HTMLCanvasElement,
): PetalOrigin | null {
  // Εντοπίζω τα άνθη όλων των ενεργών SVG instances.
  const flowers =
    separator.querySelectorAll<SVGGElement>(".sakura-flower");

  if (flowers.length === 0) return null;

  const canvasRect = canvas.getBoundingClientRect();
  const separatorRect = separator.getBoundingClientRect();

  // Επιλέγω ένα τυχαίο σημείο εκκίνησης.
  const startIndex = Math.floor(
    Math.random() * flowers.length,
  );

  for (let offset = 0; offset < flowers.length; offset++) {
    const index = (startIndex + offset) % flowers.length;
    const flower = flowers[index];

    // Ανακτώ τον μετασχηματισμό του άνθους.
    const matrix = flower.getScreenCTM();

    if (!matrix) continue;

    // Μετατρέπω τις τοπικές συντεταγμένες
    // σε συντεταγμένες του viewport.
    const point = new DOMPoint(0, 0).matrixTransform(matrix);

    const x = point.x - canvasRect.left;
    const y = point.y - canvasRect.top;

    // Αγνοώ τα άνθη που βρίσκονται εκτός
    // της ορατής περιοχής της γιρλάντας.
    if (
      point.x < separatorRect.left ||
      point.x > separatorRect.right ||
      point.y < separatorRect.top ||
      point.y > separatorRect.bottom ||
      x < 0 ||
      x > canvasRect.width ||
      y < 0 ||
      y > canvasRect.height
    ) {
      continue;
    }

    return { x, y };
  }

  return null;
}
