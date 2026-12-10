import {
  Box,
  Container,
  Stack,
  Text,
  Heading,
  Icon,
  HStack,
  Button,
  SimpleGrid,
} from "@chakra-ui/react";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { ProjectHero } from "@/components/project-hero";
import { ProjectSection } from "@/components/project-section";
import { ProjectOverview } from "@/components/project-overview";
import { ProjectProblemGoals } from "@/components/project-problem-goals";
import { ProjectFeatures } from "@/components/project-features";
import { ProjectArchitecture } from "@/components/project-architecture";
import { LuArrowRight, LuCircleCheck } from "react-icons/lu";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;

  // Αναζήτηση του project με βάσει του slug.
  const project = projects.find((project) => project.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <Box id="main-content" as="main" lang="el" py={{ base: 12, md: 16 }}>
      {/* Αξιοποιώ  όλο το διαθέσιμο πλάτος της σελίδας.
        Το Reesponsive px διατηρεί οριζόντια περιθώρια ανάλογα με το μέγεθος της οθόνης. */}
      <Container maxW="full" px={{ base: 4, md: 8, lg: 12 }}>
        <Stack gap={5} align="flex-start">
          <ProjectHero project={project} />
          <ProjectSection
            underDevelopment={true}
            number="01"
            title="Επισκόπηση έργου"
            subtitle="Project Overview"
          >
            {/* Παρουσιάζω την επισκόπηση και την προαιρετική εικόνα του έργου! */}
            <ProjectOverview project={project} />
          </ProjectSection>
          <ProjectSection
            underDevelopment={true}
            number="02"
            title="Πρόβλημα και στόχοι"
            subtitle="Problem & Goals"
          >
            {/* Αναθέτω την παρουσίαση του προβλήματος και των στόχων σε ανεξάρτητο component, ώστε η δυναμική διαδρομή να παραμένει υπεύθυνη για τη σύνθεση των ενοτήτων και όχι για τις λεπτομέρειες της εμφάνισης τους. */}
            <ProjectProblemGoals project={project} />
          </ProjectSection>
          <ProjectSection
            underDevelopment={true}
            number="03"
            title="Λύση και βασικές λειτουργίες"
            subtitle="Solution & Key Features"
          >
            {/* Αναθέτω την παρουσίαση των λειτουργιών σε ανεξάρτητο component που χρησιμοποειί το Dynamic Icon Mapping. */}
            <ProjectFeatures project={project} />
          </ProjectSection>
          <ProjectSection
            underDevelopment={true}
            number="04"
            title="Αρχιτεκτονική και τεχνολογίες"
            subtitle="Architecture & Tech Stack"
          >
            {/* Αναθέτω την παρουσίαση της αρχιτεκτονικής σε ανεξάρτητο component, διατηρώντας τη δυναμική διαδρομή υπεύθυνη για τη σύνθεση των ενοτήτων του έργου. */}
            <ProjectArchitecture project={project} />
          </ProjectSection>
          <ProjectSection
            underDevelopment={true}
            number="05"
            title="Engineering Challenges"
          >
            <Stack gap={4}>
              {project.challenges.map((challenge) => (
                <Stack
                  key={challenge.title}
                  gap={3}
                  p={5}
                  borderWidth="1px"
                  borderColor="border.subtle"
                  borderRadius="lg"
                >
                  <Heading as="h3" fontSize="lg">
                    {challenge.title}
                  </Heading>

                  <Text color="fg.muted" lineHeight="tall">
                    <Text as="span" fontWeight="semibold" color="fg">
                      Problem:{" "}
                    </Text>
                    {challenge.problem}
                  </Text>

                  <Text color="fg.muted" lineHeight="tall">
                    <Text as="span" fontWeight="semibold" color="accent">
                      Solution:{" "}
                    </Text>
                    {challenge.solution}
                  </Text>
                </Stack>
              ))}
            </Stack>
          </ProjectSection>
          <ProjectSection number="06" title="Results" underDevelopment={true}>
            <Stack
              gap={4}
              p={5}
              borderWidth="1px"
              borderColor="border.subtle"
              borderRadius="lg"
            >
              {project.results.map((result) => (
                <Stack key={result.title}>
                  {/* Το checkmark υποδηλώνει ένα επαληθευμένο αποτέλεσμα. */}
                  <HStack gap={3}>
                    <Icon color="green.fg" boxSize={5}>
                      <LuCircleCheck />
                    </Icon>

                    <Heading as="h3" fontSize="md" color="fg">
                      {result.title}
                    </Heading>
                  </HStack>

                  <Text color="fg.muted" lineHeight="tall">
                    {result.description}
                  </Text>
                </Stack>
              ))}
              {/* Εμφανίζω τον σύνδεσμο μόνο εφόσον υπάρχει διαθέσιμη τεχνική τεκμηρίωση για το έργο. */}
              {project.links.documentation && (
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  color="accent"
                  borderColor="border.subtle"
                  alignSelf="flex-start"
                >
                  <a
                    href={project.links.documentation}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Τεχνική τεκμηρίωση
                    <LuArrowRight />
                  </a>
                </Button>
              )}
            </Stack>
          </ProjectSection>
          {/* Εμφανίζω την ενότητα μόνο εφόσον τουλάχιστον ένας από τους δύο πίνακες περιέχει δεδομένα. */}
          {((project.limitations && project.limitations.length > 0) ||
            (project.nextSteps && project.nextSteps.length > 0)) && (
            <ProjectSection
              number="07"
              title="Limitations and Next Steps"
              underDevelopment={true}
            >
              {/* Προσαρμόζω τη διάταξη σε μία στήλη στο Mobile και δύο στήλες από το breakpoint md. */}
              <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} w="full">
                {/* Εμφανίζω την κάρτα περιορισμών μόνο εφόσον υπάρχουν διαθέσιμες καταχωρίσεις. */}
                {project.limitations && project.limitations.length > 0 && (
                  <Stack
                    gap={4}
                    p={5}
                    borderWidth="1px"
                    borderColor="border.subtle"
                    borderRadius="lg"
                  >
                    <Heading as="h3" fontSize="sm" color="fg">
                      Limitations
                    </Heading>

                    {/* Μετατρέπω κάθε περιορισμό σε στοιχείο Text, χρησιμοποιώντας τη συμβολοσειρά ως σταθερό και μοναδικό key. */}
                    {project.limitations.map((limitation) => (
                      <Text key={limitation} fontSize="sm" color="fg.muted">
                        {limitation}
                      </Text>
                    ))}
                  </Stack>
                )}

                {/* Εμφανίζω την κάρτα επόμενων βημάτων μόνο εφόσον υπάρχουν διαθέσιμες καταχωρίσεις. */}
                {project.nextSteps && project.nextSteps.length > 0 && (
                  <Stack
                    gap={4}
                    p={5}
                    borderColor="border.subtle"
                    borderWidth="1px"
                    borderRadius="lg"
                  >
                    <Heading as="h3" fontSize="sm" color="fg">
                      Next Steps
                    </Heading>

                    {/* Μετατρέπω κάθε επόμενη βήμα σε στοιχείο Text με το αντίστοιχο key. */}
                    {project.nextSteps.map((nextStep) => (
                      <Text key={nextStep} fontSize="sm" color="fg">
                        {nextStep}
                      </Text>
                    ))}
                  </Stack>
                )}
              </SimpleGrid>
            </ProjectSection>
          )}
        </Stack>
      </Container>
    </Box>
  );
}
