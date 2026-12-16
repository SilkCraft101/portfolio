import { Box } from "@chakra-ui/react";
import { SakuraGarland } from "./sakura-garland";

export function SakuraSeparator() {
  return (
    // Διαχωρίζω τη διακοσμητική γιρλάντα από τη λογική πλοήγησης του Navbar.
    <Box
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

          // Μειώνω αναλογικά το μέγεθος της γιρλάντας στις μικρές οθόνες, χωρίς να παραμορφώνω το SVG.
          "@media (max-width: 480px)": {
            width: "360px",
            minWidth: "360px",
          },
        },
      }}
    >
      {/* Χρησιμοποιώ προσωρινά τέσσερα instances μέχρι να υλοποιήσω τη δυναμική επανάληψη της γιρλάντας. */}
      <SakuraGarland />
      <SakuraGarland />
      <SakuraGarland />
      <SakuraGarland />
    </Box>
  );
}
