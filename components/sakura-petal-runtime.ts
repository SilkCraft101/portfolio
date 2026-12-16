import { SakuraPetalSystem } from "./sakura-petals";
import { resizePetalCanvas } from "./sakura-petal-canvas";
import { getRandomPetalOrigin } from "./sakura-petal-emitter";

export function createSakuraPetalRuntime(
  separator: HTMLElement,
  getCanvas: () => HTMLCanvasElement | null,
) {
  // Δημιουργώ ένα ανεξάρτητο σύστημα πετάλων.
  const system = new SakuraPetalSystem();

  let canvas: HTMLCanvasElement | null = null;
  let context: CanvasRenderingContext2D | null = null;
  let observer: ResizeObserver | null = null;

  let width = 0;
  let height = 0;
  let pixelRatio = 0;
  let emissionTime = 0;
  let emissionInterval = 0.8;

  function resize() {
    if (!canvas || !context) return;

    // Προσαρμόζω την ανάλυση του Canvas
    // στις πραγματικές διαστάσεις εμφάνισης.
    const dimensions = resizePetalCanvas(canvas, context);

    width = dimensions.width;
    height = dimensions.height;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  }

  function connectCanvas() {
    const nextCanvas = getCanvas();

    if (canvas === nextCanvas && context) return true;

    // Αποσυνδέω τον προηγούμενο observer
    // αν αλλάξει το Canvas element.
    observer?.disconnect();
    observer = null;

    system.clear();

    canvas = nextCanvas;
    context = canvas?.getContext("2d") ?? null;

    if (!canvas || !context) return false;

    resize();

    // Παρακολουθώ τις αλλαγές διαστάσεων του Canvas.
    observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return true;
  }

  function update(deltaTime: number, wind: number) {
    // Περιμένω να ολοκληρωθεί το mounting του Portal.
    if (!connectCanvas() || !context) return;

    // Ελέγχω αλλαγές στην πυκνότητα των pixels.
    const currentRatio = Math.min(
      window.devicePixelRatio || 1,
      2,
    );

    if (currentRatio !== pixelRatio) {
      resize();
    }

    if (width <= 0 || height <= 0) return;

    emissionTime += deltaTime;

    if (emissionTime >= emissionInterval) {
      emissionTime = 0;

      // Μεταβάλλω τη συχνότητα εκπομπής
      // ανάλογα με την ένταση του ανέμου.
      emissionInterval =
        (0.7 + Math.random() * 1.1) /
        (1 + Math.abs(wind) * 0.65);

      if (canvas) {
        const origin = getRandomPetalOrigin(
          separator,
          canvas,
        );

        if (origin) {
          system.emit(origin.x, origin.y);
        }
      }
    }

    // Ενημερώνω τη φυσική κατάσταση των πετάλων.
    system.update(deltaTime, wind, width, height);

    // Καθαρίζω το προηγούμενο frame.
    context.clearRect(0, 0, width, height);

    // Σχεδιάζω τα πέταλα στις νέες θέσεις.
    system.draw(context);
  }

  function clear() {
    // Αφαιρώ όλα τα πέταλα και καθαρίζω το Canvas.
    system.clear();

    emissionTime = 0;
    emissionInterval = 0.8;

    context?.clearRect(0, 0, width, height);
  }

  function dispose() {
    clear();

    // Αποδεσμεύω τον observer και τις αναφορές.
    observer?.disconnect();

    observer = null;
    canvas = null;
    context = null;

    width = 0;
    height = 0;
    pixelRatio = 0;
  }

  return {
    update,
    clear,
    dispose,
  };
}
