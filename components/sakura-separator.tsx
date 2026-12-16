"use client";

import { Box } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { SakuraGarland } from "./sakura-garland";
import { SakuraPetalCanvas } from "./sakura-petal-canvas";
import { startSakuraWind } from "./sakura-wind";

export function SakuraSeparator() {
  // Διατηρώ μια αναφορά στο DOM element του Separator, ώστε να μπορώ να μετρώ τις πραγματικές διαστάσεις του.
  const separatorRef = useRef<HTMLDivElement>(null);

  // Διατηρώ αναφορά στην επιφάνεια σχεδίασης των πετάλων.
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Αποθηκεύω τον απαιτούμενο αριθμό των SVG instances. Χρησιμοποιώ τέσσερα ως αρχική τιμή πριν από τη μέτρηση.
  const [garlandCount, setGarlandCount] = useState(4);

  useEffect(() => {
    const separator = separatorRef.current;

    if (!separator) return;

    // Ενεργοποιώ έναν κοινό μηχανισμό ανέμου για όλα τα SVG instances του Separator.
    const stopWind = startSakuraWind(separator, () => canvasRef.current);

    // Αποδεσμεύω τους πόρους όταν καταργείται το component.
    return stopWind;
  }, []);
  useEffect(() => {
    const separator = separatorRef.current;

    if (!separator) return;

    const garland = separator.querySelector("svg");

    if (!garland) return;

    function updateGarlandCount() {
      if (!separator || !garland) return;

      // Μετρώ τις πραγματικές διαστάσεις αντί να επαναλαμβάνω τα CSS breakpoints στη JavaScript.
      const containerWidth = separator.getBoundingClientRect().width;
      const garlandWidth = garland.getBoundingClientRect().width;

      // Αποτρέπω τη διαίρεση με το μηδέν.
      if (containerWidth <= 0 || garlandWidth <= 0) return;

      // Στρογγυλοποιώ προς τα πάνω, ώστε να καλύπτω ολόκληρο το διαθέσιμο πλάτος του Separator.
      const requiredCount = Math.max(
        1,
        Math.ceil(containerWidth / garlandWidth),
      );

      setGarlandCount(requiredCount);
    }

    // Υπολογίζω τον αρχικό αριθμό των instances.
    updateGarlandCount();

    // Παρακολουθώ τις αλλαγές διαστάσεων του Separator και του SVG, συμπεριλαμβανομένων των CSS breakpoints.
    const observer = new ResizeObserver(updateGarlandCount);

    observer.observe(separator);
    observer.observe(garland);

    // Αποσυνδέω τον observer όταν καταργείται το component, ώστε να μην παραμένει ενεργός χωρίς λόγο.
    return () => observer.disconnect();
  }, []);

  return (
    // Διαχωρίζω τη διακοσμητική γιρλάντα από τη λογική πλοήγησης του Navbar.
    <>
    <SakuraPetalCanvas ref={canvasRef} />
    <Box
      ref={separatorRef}
      position="absolute"
      top="100%"
      transform="translateY(-30%)"
      left={0}
      width="100%"
      overflow="hidden"
      pointerEvents="none"
      aria-hidden="true"
      display="flex"
      css={{
        "& > svg": {
          width: "480px",
          minWidth: "480px",
          height: "auto",
          flexShrink: 0,

          // Μειώνω αναλογικά το μέγεθος της γιρλάντας στις μικρές οθόνες, χωρίς παραμόρφωση.
          "@media (max-width: 480px)": {
            width: "360px",
            minWidth: "360px",
          },
        },
      }}
    >
      {/* Δημιουργώ μόνο τα instances που απαιτούνται για την κάλυψη του διαθέσιμου πλάτους. */}
      {Array.from({ length: garlandCount }, (_, index) => (
        <SakuraGarland key={index} />
      ))}
    </Box>
    </>
  );
}
