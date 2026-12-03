import { SimpleGrid, Stack, Heading, Text, Wrap, Tag } from "@chakra-ui/react";

import type { Project } from "@/lib/projects";
import { MermaidDiagram } from "@/components/mermaid-diagram";

// Χρησιμοποιώ το κοινό μοντέλο Project ώστε το component να υποστηρίζει την αρχιτεκτονική διαφορετικών έργων.
type ProjectArchitectureProps = {
  project: Project;
};

export function ProjectArchitecture({ project }: ProjectArchitectureProps) {
  return (
    // Οργανώνω τις κάρτες και το αρχιτεκτονικό διάγραμμα σε μία κοινή κατακόρυφη διάταξη.
    <Stack gap={6} w="full">
      {/* Προσαρμόζω τη διάταξη στο διαθέσιμο πλάτος της οθόνης. */}
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={4} w="full">
        {project.architecture.map((item) => (
          <Stack
            key={item.layer}
            gap={4}
            p={5}
            borderWidth="1px"
            borderColor="border.subtle"
            borderRadius="lg"
          >
            {/* Παρουσιάζω την κατηγορία αρχιτεκτονικής ευθύνης. */}
            <Heading as="h3" fontSize="lg">
              {item.layer}
            </Heading>

            {/* Παρουσιάζω τον ρόλο της κατηγορίας στην εφαρμογή. */}
            <Text color="fg.muted" fontSize="sm" lineHeight="tall">
              {item.description}
            </Text>

            {/* Χρησιμοποιώ το Wrap ώστε οι τεχνολογίες να
                αναδιπλώνονται αυτόματα όταν δεν επαρκεί το πλάτος. */}
            <Wrap gap={2} mt="auto">
              {item.technologies.map((technology) => (
                <Tag.Root
                  key={technology}
                  size="md"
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

      {/* Εμφανίζω το διάγραμμα μόνο όταν συγκεκριμένο project διαθέτει αρχιτεκτονικό διάγραμμα. */}
      {project.architectureDiagram && (
        <MermaidDiagram definition={project.architectureDiagram} />
      )}
    </Stack>
  );
}
