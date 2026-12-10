import {
  Button,
  Heading,
  Stack,
  HStack,
  Text,
  Box,
  Breadcrumb,
} from "@chakra-ui/react";
import type { Project } from "@/lib/projects";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { FaGithub } from "react-icons/fa";
import { ProjectMetadata } from "./project-metadata";
import { ProjectTechnologies } from "./project-technologies";

type ProjectHeroProps = {
  project: Project;
};

// Κοινή εισαγωγική ενότητα για όλα τα Projects.
export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    // Στο desktop το κοινό κελί του grid χωρά ολόκληρο το περιεχόμενο και τη ζωγραφιά.
    // Στο mobile το κείμενο και η εικόνα παραμένουν σε διαδοχικές σειρές.
    <Box
      position="relative"
      isolation="isolate"
      display="grid"
      w="full"
      alignItems="center"
      rowGap={{ base: 4, xl: 0 }}
      gridTemplateColumns="minmax(0, 1fr)"
    >
      <Stack
        gap={{ base: 4, xl: 2 }}
        align="flex-start"
        w={{ base: "full", xl: "45%" }}
        position="relative"
        zIndex={1}
        ps={{ base: 0, xl: "clamp(3rem, 4vw, 5rem)" }}
        py={{ xl: 3 }}
        gridArea={{ xl: "1 / 1" }}
      >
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
          fontSize={{ base: "3xl", md: "4xl", xl: "5xl", "2xl": "6xl" }}
          fontWeight="bold"
          letterSpacing="tight"
          lineHeight="1.1"
        >
          {project.title}
        </Heading>

        {/* Περιορίζω το μήκος των γραμμών για καλύτερη αναγνωρισιμότητα ακόμη και όταν το Hero καταλαμβάνει μεγάλο πλάτος. */}
        <Text
          color={{ base: "fg.muted", lg: "fg" }}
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
        <ProjectMetadata project={project} />
        <ProjectTechnologies project={project} />
      </Stack>

      {/* Το ψευδοστοιχείο κρατά χώρο στην αναλογία της ζωγραφιάς.
          Αν το κείμενο χρειαστεί περισσότερο ύψος, το grid τεντώνει το πλαίσιο της εικόνας.
          Το cover αγκυρώνεται δεξιά, ώστε η επιπλέον περικοπή να γίνεται στην περιοχή της μάσκας. */}
      <Box
        w="full"
        gridArea={{ xl: "1 / 1" }}
        alignSelf={{ xl: "stretch" }}
        pos={{ xl: "relative" }}
        _before={{
          content: '""',
          display: { base: "none", xl: "block" },
          aspectRatio: project.heroImage.width / project.heroImage.height,
        }}
        css={{
          // Στο Light η ζωγραφιά εμφανίζεται νωρίτερα πίσω από το κείμενο.
          // Στο Dark οι πλατύτερες διαβαθμίσεις απλώνουν τη μετάβαση προς το φόντο.
          maskImage: {
            base: "linear-gradient(to right, transparent, black 2% 98%, transparent), linear-gradient(to bottom, transparent, black 5% 94%, transparent)",
            xl: "linear-gradient(to right, transparent, rgb(0 0 0 / 16%) 22%, rgb(0 0 0 / 34%) 40%, black 57% 96%, transparent), linear-gradient(to bottom, transparent, black 7% 92%, transparent)",
          },
          _dark: {
            maskImage: {
              xl: "linear-gradient(to right, transparent, rgb(0 0 0 / 9%) 26%, rgb(0 0 0 / 25%) 42%, black 64% 85%, rgb(0 0 0 / 55%) 94%, transparent), linear-gradient(to bottom, transparent, rgb(0 0 0 / 38%) 6%, black 21% 76%, rgb(0 0 0 / 58%) 90%, transparent)",
            },
            // Μειώνει τη φωτεινότητα του χαρτιού όπου η ζωγραφιά επικαλύπτει το Hero.
            filter: { xl: "brightness(0.82)" },
          },
          maskComposite: "intersect",
          "& img": {
            width: "100%",
            height: { base: "auto", xl: "100%" },
            position: { xl: "absolute" },
            inset: { xl: 0 },
            objectFit: { xl: "cover" },
            objectPosition: { xl: "right center" },
          },
        }}
      >
        <Image
          loading="eager"
          src={project.heroImage.src}
          alt=""
          width={project.heroImage.width}
          height={project.heroImage.height}
          sizes="(min-width: 1024px) calc(100vw - 96px), (min-width: 768px) calc(100vw - 64px), calc(100vw - 32px)"
        />
      </Box>
    </Box>
  );
}
