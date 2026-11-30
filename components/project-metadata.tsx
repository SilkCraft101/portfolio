import { Icon, HStack, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { Project } from "@/lib/projects";
import {
  LuCalendarDays,
  LuActivity,
  LuUserRound,
  LuFolderCode,
} from "react-icons/lu";

type ProjectMetadataProps = {
  project: Project;
};

// Κοινή ενότητα μεταδεδομένων για όλα τα projects.
export function ProjectMetadata({ project }: ProjectMetadataProps) {
  return (
    <SimpleGrid
      columns={{ base: 2, md: 4 }}
      gap={6}
      w="full"
      py={6}
      borderTopWidth="1px"
      borderBottomWidth="1px"
      borderColor="border.subtle"
    >
      {/* Περίοδος ανάπτυξης του έργου! */}
      <HStack
        gap={3}
        align="start"
        borderInlineEndWidth={{ base: "0", md: "1px" }}
        borderColor="border.subtle"
        pe={{ base: 0, md: 4 }}
      >
        <Icon boxSize="22px" color="accent">
          <LuCalendarDays />
        </Icon>

        <Stack gap={1}>
          <Text fontSize="sm" color="fg.muted">
            Έναρξη
          </Text>

          <Text fontWeight="medium">{project.startDate}</Text>
        </Stack>
      </HStack>

      {/* Τρέχουσα κατάσταση του έργου. */}
      <HStack
        gap={3}
        align="start"
        borderInlineEndWidth={{ base: "0", md: "1px" }}
        borderColor="border.subtle"
        pe={{ base: 0, md: 4 }}
      >
        <Icon boxSize="22px" color="accent">
          <LuActivity />
        </Icon>

        <Stack gap={1}>
          <Text fontSize="sm" color="fg.muted">
            Κατάσταση
          </Text>

          <Text fontWeight="medium">{project.status}</Text>
        </Stack>
      </HStack>

      {/* Προσωπικός ρόλος στην ανάπτυξη του έργου! */}
      <HStack
        gap={3}
        align="start"
        borderInlineEndWidth={{ base: "0", md: "1px" }}
        borderColor="border.subtle"
        pe={{ base: 0, md: 4 }}
      >
        <Icon boxSize="22px" color="accent">
          <LuUserRound />
        </Icon>

        <Stack gap={1}>
          <Text fontSize="sm" color="fg.muted">
            Ρόλος
          </Text>

          <Text fontWeight="medium">{project.role}</Text>
        </Stack>
      </HStack>

      {/* Κατηγορία του έργου. */}
      <HStack gap={3} align="start">
        <Icon boxSize="22px" color="accent">
          <LuFolderCode />
        </Icon>

        <Stack gap={1}>
          <Text fontSize="sm" color="fg.muted">
            Τύπος
          </Text>

          <Text fontWeight="medium">{project.type}</Text>
        </Stack>
      </HStack>
    </SimpleGrid>
  );
}
