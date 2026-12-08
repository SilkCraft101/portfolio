import {
  SimpleGrid,
  Stack,
  Heading,
  Text,
  Icon,
  HStack,
  List,
} from "@chakra-ui/react";

import { LuCircleHelp, LuTarget, LuCheck } from "react-icons/lu";

// Εισάγω μόνο τον τύπο Project, καθώς τον χρειάζομαι για τον έλεγχο των δεδομένων από την TypeScript.
import type { Project } from "@/lib/projects";

// Ορίζω τα props του component.
// Χρησιμοποιώ το υπάρχον μοντέλο Project, ώστε να διατηρώ μία κεντρική πηγή δεδομένων για όλα τα έργα.
type ProjectProblemGoalsProps = {
  project: Project;
};

export function ProjectProblemGoals({ project }: ProjectProblemGoalsProps) {
  return (
    // Το SimpleGrid δημιουργεί ισόποσες στήλες.
    // Στο κινητό εμφανίζεται μία στήλη, ενώ το breakpoint md και πάνω εμφανίζονται δύο στήλες.
    // Έτσι, αποφεύγω τη χρήση χειροκίνητων media queries.
    <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} w="full">
      {/* Κάρτα παρουσίασης του προβλήματος. */}
      <Stack
        gap={4}
        p={5}
        borderWidth="1px"
        borderColor="border.subtle"
        borderRadius="lg"
        bg="learningCard"
      >
        {/* Το Stack οργανώνει κατακόρυφα το περιεχόμενο, ενώ το HStack τοποθετεί οριζόντια το εικονιδιο και τον τίτλο της κάρτας. */}
        <HStack gap={3}>
          {/* Περνάω το εικονίδιο ως child αντί για το prop as, αποφεύγοντας τη μεταφορά μιας συνάρτησης από Server Component σε Client. */}
          <Icon boxSize="24px" color="accent">
            <LuCircleHelp />
          </Icon>

          {/* Χρησιμοποιώ h3, επειδή η κάρτα αποτελεί υποενότητα του ProjectSection, το οποίο χρησιμοποεί h2 για τον κύριο τίτλο. */}
          <Heading as="h3" fontSize="lg">
            Το πρόβλημα
          </Heading>
        </HStack>

        {/* Ανακτώ το περιεχόμενο από το μοντέλο Project αντί να αποθηκεύω στατικό κείμενο στο component. Έτσι, το component μπορεί να χρησιμοποιηθεί για οποιοδήποτε έργο του Portfolio (κάτι που με βολεύει πολύ). */}
        <Text color="fg.muted" lineHeight="tall">
          {project.problem}
        </Text>
      </Stack>

      {/* Κάρτα παρουσίασης των στόχων.
        Χρησιμοποιώ τις ίδιες ιδιότητες διάταξης γιανα διατηρώ οπτική συνέπεια μεταξύ των καρτών. */}
      <Stack
        gap={4}
        p={5}
        borderWidth="1px"
        borderColor="border.subtle"
        borderRadius="lg"
        bg="philosophyCard"
      >
        <HStack gap={3}>
          {/* Το semantic token accent προσαρμόζει αυτόματα το χρώμα στο Light και Dark Mode. */}
          <Icon boxSize="24px" color="accent">
            <LuTarget />
          </Icon>

          <Heading as="h3" fontSize="lg">
            Οι στόχοι
          </Heading>
        </HStack>

        {/* Διατηρώ τη σημασιολογική δομή της λίστας, αλλά χρησιμοποιώ custom εικονίδια αντί για bullets. */}
        <List.Root variant="plain" gap={3} color="fg.muted">
          {/* Δημιουργώ δυναμικά ένα στοιχείο λίστας για κάθε στόχο του έργου. */}
          {project.goals.map((goal) => (
            <List.Item key={goal}>
              {/* Το List.Indicator αντικαθιστά το συμβατικό bullet.
          Χρησιμοποιώ το accent ώστε το χρώμα του εικονιδίου
          να προσαρμόζεται αυτόματα στο Light και Dark Mode. */}
              <List.Indicator asChild color="accent">
                <LuCheck />
              </List.Indicator>

              {goal}
            </List.Item>
          ))}
        </List.Root>
      </Stack>
    </SimpleGrid>
  );
}
