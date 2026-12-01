import { Grid, Text } from "@chakra-ui/react";
import Image from "next/image";
import type { Project } from "@/lib/projects";

// Χρησιμοποιώ το κεντρικό μοντέλο Project για την πρόσβαση
// στην περιγραφή και την προαιρετική εικόνα επισκόπησης.
type ProjectOverviewProps = {
  project: Project;
};

// Επαναχρησιμοποιήσιμη παρουσίαση της επισκόπησης κάθε έργου.
export function ProjectOverview({ project }: ProjectOverviewProps) {
  return (
    // Αν δεν υπάρχει εικόνα, το κείμενο αξιοποιεί όλο το πλάτος.
    <Grid
      templateColumns={{
        base: "1fr",
        md: project.overviewImage ? "minmax(0, 1fr) minmax(0, 1fr)" : "1fr",
      }}
      gap={8}
      alignItems="center"
      w="full"
    >
      <Text color="fg.muted" lineHeight="tall">
        {project.overview}
      </Text>

      {/* Εμφανίζω την εικόνα μόνο όταν υπάρχει στα δεδομένα. */}
      {project.overviewImage && (
        <Image
          src={project.overviewImage}
          alt={`Επισκόπηση του έργου ${project.title}`}
          width={1600}
          height={900}
          sizes="(max-width: 767px) 100vw, 50vw"
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "12px",
          }}
        />
      )}
    </Grid>
  );
}
