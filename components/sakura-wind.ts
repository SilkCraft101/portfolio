import { createSakuraPetalRuntime } from "./sakura-petal-runtime";

type WindProperty = "rotate" | "scale" | "fillOpacity";

type WindTargets = {
  nodes: SVGElement[];
  visibleNodes?: SVGElement[];
  lastValue?: number;
};

function groupByFlexibility(
  element: HTMLElement,
  selector: string,
  property: string,
  fallback: number,
) {
  const groups = new Map<number, WindTargets>();

  for (const node of element.querySelectorAll<SVGGElement>(selector)) {
    const value = getComputedStyle(node).getPropertyValue(property);
    const flexibility = value ? parseFloat(value) : fallback;
    let group = groups.get(flexibility);

    if (!group) {
      group = { nodes: [] };
      groups.set(flexibility, group);
    }

    group.nodes.push(node);
  }

  return groups;
}

function applyWindStyle(
  targets: WindTargets,
  property: WindProperty,
  value: number,
  minimumChange: number,
) {
  // Συγκρίνω με την τελευταία ορατή τιμή, ώστε να συσσωρεύω τις μικρές μεταβολές ανά frame.
  if (
    targets.lastValue !== undefined &&
    Math.abs(value - targets.lastValue) < minimumChange
  ) {
    return;
  }

  const formatted = value.toFixed(4);
  let cssValue = formatted;

  if (property === "rotate") cssValue = `${formatted}deg`;
  if (property === "scale") cssValue = `1 ${formatted}`;

  for (const node of targets.visibleNodes ?? targets.nodes) {
    node.style[property] = cssValue;
  }

  targets.lastValue = value;
}

function resetWindStyle(targets: WindTargets, property: WindProperty) {
  const cssName = property === "fillOpacity" ? "fill-opacity" : property;

  for (const node of targets.nodes) {
    node.style.removeProperty(cssName);
  }

  targets.lastValue = undefined;
}

export function startSakuraWind(
  element: HTMLElement,
  getCanvas: () => HTMLCanvasElement | null,
) {
  // Συνδέω τα πέταλα με τον κοινό μηχανισμό ανέμου.
  const petalRuntime = createSakuraPetalRuntime(element, getCanvas);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let frameId: number | null = null;
  let startTime: number | null = null;
  let previousTime: number | null = null;

  // Ορίζω διαφορετικές φυσικές παραμέτρους για κάθε φανάρι, ανάλογα με το μήκος της ανάρτησης του.
  const lanterns = [
    {
      pivot: "77 75",
      swings: { nodes: [] } as WindTargets,
      angle: 0,
      velocity: 0,
      stiffness: 8.5,
      damping: 2.4,
      sensitivity: 7,
    },
    {
      pivot: "252 55",
      swings: { nodes: [] } as WindTargets,
      angle: 0,
      velocity: 0,
      stiffness: 4.5,
      damping: 1.6,
      sensitivity: 9,
    },
    {
      pivot: "530 48",
      swings: { nodes: [] } as WindTargets,
      angle: 0,
      velocity: 0,
      stiffness: 6.5,
      damping: 2.0,
      sensitivity: 8,
    },
    {
      pivot: "817 50",
      swings: { nodes: [] } as WindTargets,
      angle: 0,
      velocity: 0,
      stiffness: 5.0,
      damping: 1.8,
      sensitivity: 8.5,
    },
  ];

  let sprays = new Map<number, WindTargets>();
  let flowers = new Map<number, WindTargets>();
  let halos: WindTargets = { nodes: [] };

  function refreshVisibleTargets() {
    // Ελέγχω μόνο την τελευταία επανάληψη, επειδή το overflow του Separator κόβει τη δεξιά της άκρη.
    const lastTile = element.lastElementChild;
    const separatorRight = element.getBoundingClientRect().right;
    const clippedGroups = new Set<Element>();

    if (lastTile && lastTile.getBoundingClientRect().right > separatorRight) {
      // Κρατώ περιθώριο 48 CSS px για την κίνηση του κλαδιού, των ανθέων και του φαναριού γύρω από τη θέση μέτρησης.
      const cutoff = separatorRight + 48;
      const groups = lastTile.querySelectorAll(".sakura-spray, .sakura-lantern-anchor");

      for (const group of groups) {
        if (group.getBoundingClientRect().left > cutoff) {
          clippedGroups.add(group);
        }
      }
    }

    for (const targets of [
      ...sprays.values(),
      ...flowers.values(),
      halos,
      ...lanterns.map(({ swings }) => swings),
    ]) {
      targets.visibleNodes = clippedGroups.size
        ? targets.nodes.filter((node) => {
            const group = node.closest(".sakura-spray, .sakura-lantern-anchor");
            return !group || !clippedGroups.has(group);
          })
        : undefined;

      // Εφαρμόζω αμέσως την τρέχουσα τιμή στα στοιχεία που εμφανίζονται μετά την αλλαγή πλάτους.
      targets.lastValue = undefined;
    }
  }

  function refreshTargets() {
    // Ομαδοποιώ τις ίδιες τιμές ευκαμψίας από όλες τις επαναλήψεις του SVG.
    sprays = groupByFlexibility(
      element,
      ".sakura-spray",
      "--sakura-flexibility",
      4,
    );
    flowers = groupByFlexibility(
      element,
      ".sakura-flower",
      "--sakura-blossom-flexibility",
      0.06,
    );
    halos = {
      nodes: Array.from(element.querySelectorAll<SVGEllipseElement>(".lantern-halo")),
    };

    for (const lantern of lanterns) {
      lantern.swings = {
        nodes: Array.from(
          element.querySelectorAll<SVGGElement>(
            `.sakura-lantern-anchor[data-pivot="${lantern.pivot}"] > .sakura-lantern-swing`,
          ),
        ),
      };
    }
    refreshVisibleTargets();
  }

  // Παρακολουθώ μόνο τα άμεσα παιδιά του Separator που προσθέτει ή αφαιρεί το React.
  const observer = new MutationObserver(refreshTargets);
  observer.observe(element, { childList: true });

  // Ανανεώνω το ορατό τμήμα του SVG όταν αλλάζει το πλάτος, ακόμη και αν ο αριθμός επαναλήψεων παραμένει ίδιος.
  const resizeObserver = new ResizeObserver(refreshVisibleTargets);
  resizeObserver.observe(element);
  refreshTargets();

  function animate(timestamp: number) {
    startTime ??= timestamp;
    previousTime ??= timestamp;

    const time = (timestamp - startTime) / 1000;

    // Περιορίζω το χρονικό βήμα για να αποφεύγω απότομες μεταβολές μετά από διακοπή των frames.
    const deltaTime = Math.min((timestamp - previousTime) / 1000, 0.033);

    previousTime = timestamp;

    // Δημιουργώ αργές μεταβολές στην κατεύθυνση του ανέμου.
    const breeze = Math.sin(time * 0.65);

    // Προσθέτω μικρότερες και ταχύτερες διακυμάνσεις.
    const turbulence = Math.sin(time * 1.7) * 0.25 + Math.sin(time * 3.1) * 0.1;

    // Δημιουργώ περιόδους έντονου ανέμου και ηρεμίας.
    const gust = Math.pow((Math.sin(time * 0.23) + 1) / 2, 3);

    const wind = Math.max(
      -1,
      Math.min(1, (breeze + turbulence) * (0.25 + gust * 0.75)),
    );

    // Διαβάζω τη θέση εκπομπής από το τελευταίο σχεδιασμένο frame πριν γράψω νέα SVG styles.
    petalRuntime.update(deltaTime, wind);

    // Διατηρώ το χρονικό βήμα της προσομοίωσης και παραλείπω εγγραφές κάτω από τα όρια σχεδίασης.
    const strength = Math.abs(wind);
    for (const [flexibility, targets] of sprays) {
      applyWindStyle(targets, "rotate", wind * flexibility, 0.25);
    }
    for (const [flexibility, targets] of flowers) {
      applyWindStyle(targets, "scale", 1 - strength * flexibility, 0.004);
    }
    applyWindStyle(halos, "fillOpacity", 1 - strength * 0.25, 0.01);

    // Υπολογίζω την ανεξάρτητη φυσική απόκριση κάθε φαναριού στον κοινό άνεμο.
    for (const lantern of lanterns) {
      const targetAngle = wind * lantern.sensitivity;

      // Συνδυάζω τη δύναμη επαναφοράς με την απόσβεση, ώστε το φανάρι να διατηρεί την αδράνειά του.
      const acceleration =
        lantern.stiffness * (targetAngle - lantern.angle) -
        lantern.damping * lantern.velocity;

      lantern.velocity += acceleration * deltaTime;
      lantern.angle += lantern.velocity * deltaTime;

      applyWindStyle(lantern.swings, "rotate", lantern.angle, 0.2);
    }

    frameId = window.requestAnimationFrame(animate);
  }

  function stop() {
    // Καθαρίζω τα πέταλα όταν σταματά ο άνεμος.
    petalRuntime.clear();
    if (frameId !== null) {
      window.cancelAnimationFrame(frameId);
      frameId = null;
    }

    startTime = null;
    previousTime = null;

    // Επαναφέρω τις κινήσεις και την εξασθένηση της λάμψης στην κατάσταση ηρεμίας.
    for (const targets of sprays.values()) {
      resetWindStyle(targets, "rotate");
    }
    for (const targets of flowers.values()) {
      resetWindStyle(targets, "scale");
    }
    resetWindStyle(halos, "fillOpacity");
    for (const lantern of lanterns) {
      lantern.angle = 0;
      lantern.velocity = 0;
      resetWindStyle(lantern.swings, "rotate");
    }
  }

  function syncMotionPreference() {
    stop();

    if (!reducedMotion.matches) {
      frameId = window.requestAnimationFrame(animate);
    }
  }

  reducedMotion.addEventListener("change", syncMotionPreference);

  syncMotionPreference();

  // Αποδεσμεύω όλους τους πόρους του μηχανισμού.
  return () => {
    stop();
    petalRuntime.dispose();
    observer.disconnect();
    resizeObserver.disconnect();
    reducedMotion.removeEventListener("change", syncMotionPreference);
  };
}
