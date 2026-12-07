import { mermaidLightTheme, mermaidDarkTheme } from "@/lib/mermaid-theme";

// Περιορίζω τις επιτρεπόμενες τιμές του Color Mode.
type MermaidColorMode = "light" | "dark";

// Διατηρώ μια κοινή ουρά για τη διαδοχική εκτέλεση των διαδικασιών rendering.
let renderQueue: Promise<void> = Promise.resolve();

export function renderMermaid(
  definition: string,
  colorMode: MermaidColorMode,
): Promise<string> {
  // Περιμένω να ολοκληρωθεί το προηγούμενο rendering πριν αλλάξω την κοινή διαμόρφωση του Mermaid.
  const task = renderQueue.then(async () => {
    const { default: mermaid } = await import("mermaid");

    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: "base",
      themeVariables:
        colorMode === "dark" ? mermaidDarkTheme : mermaidLightTheme,
    });

    // Αποφεύγω συγκρούσεις μεταξύ των SVG IDs.
    const id = `mermaid-${crypto.randomUUID()}`;

    const { svg } = await mermaid.render(id, definition);

    return svg;
  });

  // Διατηρώ την ουρά λειτουργική ακόμη και όταν αποτύχει η παραγωγή ενός διαγράμματος.
  renderQueue = task.then(
    () => undefined,
    () => undefined,
  );

  return task;
}
