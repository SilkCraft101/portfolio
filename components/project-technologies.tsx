import { Badge, Wrap } from "@chakra-ui/react";
import type { Project } from "@/lib/projects";

// Ορίζω τα props του component.
// Χρησιμοποιώ τον υπάρχοντα τύπο Project για την πρόσβαση στις τεχνολογίες του εκάστοτε έργου.
type ProjectTechnologiesProps = {
  project: Project;
};

// Επαναχρησιμοποιήσιμο component για την παρουσίαση των τεχνολογιών κάθε έργου.
export function ProjectTechnologies({ project }: ProjectTechnologiesProps) {
  return (
    // Το Wrap επιτρέπει την αυτόματη αναδίπλωση των tags όταν δεν  υπάρχει αρκετός χώρος.
    <Wrap gap={2} w="full">
      {/* Δημιουργώ δυναμικά ένα Badge για κάθε τεχνολογία. */}

      {project.technologies.map((technology) => (
        <Badge
          key={technology}
          variant="outline"
          borderWidth="1px"
          borderColor="border.subtle"
          borderRadius="md"
          color="fg.muted"
          fontWeight="medium"
          px={3}
          py={1}
          fontSize="xs"
        >
          {technology}
        </Badge>
      ))}
    </Wrap>
  );
}
