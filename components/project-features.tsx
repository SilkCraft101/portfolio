import { SimpleGrid, Stack, Heading, Text, Icon } from "@chakra-ui/react";
import type { Project } from "@/lib/projects";
import { projectIcons } from "@/lib/project-icons";

// Χρησιμοποιώ το κεντρικό μοντέλο Project ώστε το component να μπορεί να παρουσιάζει τις λειτοργίες οποιουδήποτε έργου.
type ProjectFeaturesProps = {
  project: Project;
};

export function ProjectFeatures({ project }: ProjectFeaturesProps) {
  return (
    // Προσαρμόζω τον αριθμό των στηλών ανάλογα με το διαθέσιμο πλάτος της οθόνης.
    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={4} w="full">
      {project.features.map((feature) => {
        // Χρησιμοποιώ την τιμή του feature.icon ως κλειδί για τη δυναμική πρόσβαση στο αντίστοιχο React component.
        const FeatureIcon = projectIcons[feature.icon];

        return (
          <Stack
            key={feature.title}
            gap={3}
            p={5}
            borderWidth="1px"
            borderColor="border.subtle"
            borderRadius="lg"
            align="flex-start"
          >
            {/* Αποδίδω δυναμικά το εικονίδιο της λειτουργίας. Το Icon αναλαμβάνει την εμφάνιση μέσω του Chakra UI. */}
            <Icon boxSize={7} color="accent" aria-hidden="true">
              <FeatureIcon />
            </Icon>

            {/* Παρουσιάζω τον τίτλο της λειτουργίας. */}
            <Heading as="h3" fontSize="md">
              {feature.title}
            </Heading>

            {/* Η περιγραφή προέρχεται από το μοντέλο δεδομένων και δεν ορίζεται στατικά μέσα στο component */}
            <Text color="fg.muted" fontSize="sm" lineHeight="tall">
              {feature.description}
            </Text>
          </Stack>
        );
      })}
    </SimpleGrid>
  );
}
