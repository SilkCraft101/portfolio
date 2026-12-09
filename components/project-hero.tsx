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

type ProjectHeroProps = {
  project: Project;
};

// Κοινή εισαγωγική ενότητα για όλα τα Projects.
export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    // Στο desktop η φωτογραφία καλύπτει το Hero και το κείμενο ορίζει το ελάχιστο ύψος του.
    // Στο mobile το κείμενο και η εικόνα παραμένουν σε διαδοχικές σειρές.
    <Box
      position="relative"
      isolation="isolate"
      display="grid"
      w="full"
      alignItems="center"
      rowGap={{ base: 4, lg: 0 }}
      aspectRatio={{ lg: "3 / 1" }}
    >
      <Stack
        gap={4}
        align=""
        w={{ base: "full", lg: "37%" }}
        position="relative"
        zIndex={1}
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
      </Stack>

      {/* Η εικόνα καλύπτει το Hero στο desktop διατηρώντας τις φυσικές αναλογίες της. Στις μικρότερες οθόνες εμφανίζεται κάτω από το περιεχόμενο (μέχρι να σκεφτώ κάτι καλύτερο). */}
      <Box
        position={{ lg: "absolute" }}
        inset={{ lg: 0 }}
        w="full"
        h={{ lg: "full" }}
        css={{
          // Στο desktop η φωτογραφία μένει μερικώς ορατή πίσω από το κείμενο.
          // Η δεύτερη μάσκα σβήνει τις πάνω και κάτω άκρες στο φόντο του θέματος.
          maskImage: {
            base: "linear-gradient(to right, transparent, black 2% 98%, transparent), linear-gradient(to bottom, transparent, black 5% 94%, transparent)",
            lg: "linear-gradient(to right, transparent, rgb(0 0 0 / 24%) 24%, rgb(0 0 0 / 35%) 36%, black 48% 98%, transparent), linear-gradient(to bottom, transparent, black 5% 95%, transparent)",
          },
          maskComposite: "intersect",
          "& img": {
            width: "100%",
            height: { base: "auto", lg: "100%" },
            objectFit: { lg: "cover" },
            objectPosition: { lg: "50% 30%" },
          },
        }}
      >
        <Image
          loading="eager"
          src={project.heroImage.src}
          alt={`Προεπισκόπηση: ${project.title}`}
          width={project.heroImage.width}
          height={project.heroImage.height}
          sizes="(min-width: 1024px) calc(100vw - 96px), (min-width: 768px) calc(100vw - 64px), calc(100vw - 32px)"
        />
      </Box>
    </Box>
  );
}
