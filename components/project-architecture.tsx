import { SimpleGrid, Stack, Heading, Text, Icon } from "@chakra-ui/react";

import type { Project } from "@/lib/projects";
import { technologyIcons } from "@/lib/technology-icons";
import { TechnologyStackDialog } from "./technology-stack-dialog";

// Χρησιμοποιώ το κοινό μοντέλο Project ώστε το component να υποστηρίζει την αρχιτεκτονική διαφορετικών έργων.
type ProjectArchitectureProps = {
  project: Project;
};

export function ProjectArchitecture({ project }: ProjectArchitectureProps) {
  return (
    // Οργανώνω τις τέσσερις υποενότητες της αρχιτεκτονικής σε responsive διάταξη χωρίς περιορισμό του ύψους.
    <SimpleGrid
      columns={{ base: 1, md: 2, xl: 4 }}
      gap={6}
      w="full"
      alignItems="start"
    >
      {/* Technology Stack */}
      {project.technologyHighlights && (
        <Stack
          gap={4}
          p={5}
          minW={0}
          borderWidth="1px"
          borderColor="border.subtle"
          borderRadius="lg"
        >
          <Heading as="h3" fontSize="lg">
            Technology Stack
          </Heading>

          <Text color="fg.muted" fontSize="sm">
            Οι βασικές τεχνολογίες και ο ρόλος τους στο έργο.
          </Text>

          {/* Ανακτώ δυναμικά τις επιλεγμένες τεχνολογίες από το μοντέλο δεδομένων του έργου. */}
          <Stack gap={2}>
            {project.technologyHighlights.map((technology) => {
              // Ανακτώ το αντίστοιχο component εικονιδίου χρησιμοποιώντας το αναγνωριστικό της τεχνολογίας.
              const TechnologyIcon = technologyIcons[technology.icon];

              return (
                // Παρουσιάζω το εικονίδιο, το όνομα και τον ρόλο της τεχνολογίας σε οριζόντια διάταξη.
                <Stack
                  key={technology.name}
                  direction="row"
                  alignItems="center"
                  flexWrap="wrap"
                  gap={2}
                  px={3}
                  py={2}
                  borderWidth="1px"
                  borderColor="border.subtle"
                  borderRadius="md"
                >
                  {/* Αποδίδω το εικονίδιο ως JSX element αντί να μεταφέρω τη συνάρτηση του μέσω του Server/Client boundary. */}
                  <Icon
                    boxSize={5}
                    color="accent"
                    flexShrink={0}
                    aria-hidden="true"
                  >
                    <TechnologyIcon />
                  </Icon>

                  <Text fontWeight="semibold" fontSize="sm">
                    {technology.name}
                  </Text>

                  <Text color="fg.muted" fontSize="xs">
                    {technology.role}
                  </Text>
                </Stack>
              );
            })}
          </Stack>
          {/* Παρέχω πρόσβαση στις αναλυτικές αρχιτεκτονικές κατηγορίες. */}
          <TechnologyStackDialog architecture={project.architecture} />
        </Stack>
      )}

      {/* System Architecture */}
      {project.architectureDiagram && (
        <Stack
          gap={4}
          p={5}
          minW={0}
          borderWidth="1px"
          borderColor="border.subtle"
          borderRadius="lg"
        >
          <Heading as="h3" fontSize="lg">
            System Architecture
          </Heading>

          {/* Απενεργοποιώ προσωρινά την παρουσίαση του διαγράμματος μέχρι να ολοκληρωθεί ο επανασχεδιασμός. */}
          <Text color="fg.muted" fontSize="sm">
            Υπό ανάπτυξη.
          </Text>
        </Stack>
      )}

      {/* Data Flow */}
      {/* Διατηρώ προσωρινή θέση για το διάγραμμα
          ροής δεδομένων μέχρι να ολοκληρωθεί η υποδομή. */}
      <Stack
        gap={4}
        p={5}
        minW={0}
        borderWidth="1px"
        borderColor="border.subtle"
        borderRadius="lg"
      >
        <Heading as="h3" fontSize="lg">
          Data Flow
        </Heading>

        <Text color="fg.muted" fontSize="sm">
          Υπό ανάπτυξη.
        </Text>
      </Stack>

      {/* Implementation Highlights */}
      {/* Διατηρώ προσωρινή θέση για την παρουσίαση
          επιλεγμένων αποσπασμάτων κώδικα. */}
      <Stack
        gap={4}
        p={5}
        minW={0}
        borderWidth="1px"
        borderColor="border.subtle"
        borderRadius="lg"
      >
        <Heading as="h3" fontSize="lg">
          Implementation Highlights
        </Heading>

        <Text color="fg.muted" fontSize="sm">
          Υπό ανάπτυξη.
        </Text>
      </Stack>
    </SimpleGrid>
  );
}
