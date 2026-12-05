"use client";

import {
  Button,
  CloseButton,
  Dialog,
  Portal,
  SimpleGrid,
  Stack,
  Heading,
  Text,
  Wrap,
  Tag,
} from "@chakra-ui/react";

import type { Project } from "@/lib/projects";

// Δέχομαι μόνο τα αρχιτεκτονικά δεδομένα που χρειάζεται το Dialog και όχι ολόκληρο το αντικείμενο Project.
type TechnologyStackDialogProps = {
  architecture: Project["architecture"];
};

export function TechnologyStackDialog({
  architecture,
}: TechnologyStackDialogProps) {
  return (
    // Χρησιμοποιώ το Dialog του Chakra UI για τη διαχείριση της διαδραστικότητας και της εστίασης του πληκτρολογίου.
    <Dialog.Root
      size={{ mdDown: "full", md: "xl" }}
      placement="center"
      scrollBehavior="inside"
    >
      {/* Συνδέω το κουμπί με τον μηχανισμό ανοίγματος. */}
      <Dialog.Trigger asChild>
        <Button
          variant="outline"
          borderColor="border.subtle"
          color="accent"
          size="sm"
          w="full"
        >
          Όλες οι τεχνολογίες
        </Button>
      </Dialog.Trigger>

      {/* Χρησιμοποιώ το Portal ώστε το Dialog να εμφανίζεται έξω από τους περιορισμούς της αρχικής κάρτας. */}
      <Portal>
        <Dialog.Backdrop />

        <Dialog.Positioner>
          <Dialog.Content bg="bg" color="fg">
            <Dialog.Header>
              <Dialog.Title>Τεχνολογίες και αρχιτεκτονική</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Stack gap={6}>
                <Text color="fg.muted" fontSize="sm">
                  Αναλυτική παρουσίαση των τεχνολογιών και των αρχιτεκτονικών
                  ευθυνών του έργου.
                </Text>

                {/* Παρουσιάζω δυναμικά όλες τις κατηγορίες που υπάρχουν στο μοντέλο δεδομένων. */}
                <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                  {architecture.map((item) => (
                    <Stack
                      key={item.layer}
                      gap={3}
                      p={5}
                      borderWidth="1px"
                      borderColor="border.subtle"
                      borderRadius="lg"
                    >
                      <Heading as="h3" fontSize="md">
                        {item.layer}
                      </Heading>

                      <Text color="fg.muted" fontSize="sm" lineHeight="tall">
                        {item.description}
                      </Text>

                      {/* Επιτρέπω την αναδίπλωση των Tags σύμφωνα με το διαθέσιμο πλάτος. */}
                      <Wrap gap={2}>
                        {item.technologies.map((technology) => (
                          <Tag.Root
                            key={technology}
                            variant="outline"
                            color="accent"
                          >
                            <Tag.Label>{technology}</Tag.Label>
                          </Tag.Root>
                        ))}
                      </Wrap>
                    </Stack>
                  ))}
                </SimpleGrid>
              </Stack>
            </Dialog.Body>

            {/* Παρέχω προσβάσιμο κουμπί κλεισίματος. */}
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" aria-label="Κλείσιμο" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
