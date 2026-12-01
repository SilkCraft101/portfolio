import {
  Button,
  Heading,
  Stack,
  HStack,
  Text,
  Grid,
  Breadcrumb,
} from "@chakra-ui/react";
import type { Project } from "@/lib/projects";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { FaGithub } from "react-icons/fa";

type ProjectHeroProps = {
  project: Project;
};

// Κοινή εισαγωγική ενότητα για όλα τα Projects.
export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    // Σε κινητές συσκευές χρησιμοποιώ μία στήλη.
    // Από το breakpoint md, κατανέμω τον διαθέσιμο χώρο σε αναλογία 40% για το κείμενο και 60% για την εικόνα.
    // Το minmax(0, ...) επιτρέπει στις στήλες να συρρικνώνονται χωρίς το περιεχόμενο τους να επιβάλλει μεγαλυτερο πλάτος.
    <Grid
      templateColumns={{
        base: "minmax(0, 1fr)",
        md: "minmax(0, 2fr) minmax(0, 3fr)",
      }}
      gap={{ base: 6, md: 8 }}
      alignItems="center"
      w="full"
    >
      <Stack gap={4} align="flex-start" w="full">
        {/* Το Breadcrumb δείχνει τη θέση του έργου στην ιστοσελίδα και επιτρέπει την επιστροφή στον κατάλογο των έργων. Ο τίτλος της τρέχουσας σελίδας προέρχεται δυναμικά από το project!!! */}
        <Breadcrumb.Root size="sm">
          <Breadcrumb.List>
            <Breadcrumb.Item>
              <Breadcrumb.Link asChild>
                <Link href="/works">Works</Link>
              </Breadcrumb.Link>
            </Breadcrumb.Item>

            <Breadcrumb.Separator />

            <Breadcrumb.Item>
              <Breadcrumb.CurrentLink>{project.title}</Breadcrumb.CurrentLink>
            </Breadcrumb.Item>
          </Breadcrumb.List>
        </Breadcrumb.Root>
        <Text
          fontSize="xs"
          fontWeight="semibold"
          letterSpacing="wider"
          color="accent"
        >
          PROJECT CASE STUDY
        </Text>

        {/* Το responsive μέγεθος ενισχύει την οπτική ιεραρχία του τίτλου χωρίς να επιβαρύνει τις μικρές οθόνες!! */}
        <Heading
          as="h1"
          fontSize={{ base: "3xl", md: "5xl", lg: "6xl" }}
          fontWeight="bold"
          letterSpacing="tight"
          lineHeight="1.1"
        >
          {project.title}
        </Heading>

        {/* Περιορίζω το μήκος των γραμμών για καλύτερη αναγνωρισιμότητα ακόμη και όταν το Hero καταλαμβάνει μεγάλο πλάτος. */}
        <Text
          color="fg.muted"
          fontSize={{ base: "md", lg: "lg" }}
          lineHeight="tall"
          maxW="50ch"
        >
          {project.description}
        </Text>

        {/* Σύνδεσμοι του project. */}
        <HStack gap={3} flexWrap="wrap">
          {/* Το Live Demo αποτελεί την κύρια ενέργεια του επισκέπτη. */}
          {project.links.demo && (
            <Button
              asChild
              variant="solid"
              size="lg"
              bg="accent"
              color="bg"
              borderRadius="md"
              _hover={{ opacity: 0.85 }}
            >
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
                <LuArrowRight />
              </a>
            </Button>
          )}
          {/* Το GitHub αποτελεί τη δευτερεύουσα ενέργεια του επισκέπτη. */}
          {project.links.github && (
            <Button
              asChild
              variant="outline"
              size="lg"
              borderColor="accent"
              color="accent"
              borderRadius="md"
              _hover={{ bg: "accent/10" }}
            >
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub />
                GitHub
                <LuArrowRight />
              </a>
            </Button>
          )}
        </HStack>
      </Stack>

      {/* Η Hero Image είναι ανεξάρτητη από το thumbnail του έργου και διατηρεί αναλογία 16:9 στην αναλυτική παρουσίαση. */}
      <Image
        // Η Heroo Image φφορτώνεται άμεσα, καθώς βρίκσεται στο αρχικό ορατό τμήμα της σελίδας.
        loading="eager"
        src={project.heroImage}
        alt={`Προεπισκόπηση: ${project.title}`}
        width={1600}
        height={900}
        sizes="(max-width: 767px) 100vw, 60vw"
        style={{
          width: "100%",
          height: "auto",
          aspectRatio: "16 / 9",
          objectFit: "cover",
          borderRadius: "12px",
        }}
      />
    </Grid>
  );
}
