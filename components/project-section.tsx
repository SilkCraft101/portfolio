import { Box, Heading, Stack, Text, Separator } from "@chakra-ui/react";
import type { ReactNode } from "react";

type ProjectSectionProps = {
  number: string;
  title: string;

  // Προαιρετικός αγγλικός υπότιτλος της ενότητας.

  subtitle?: string;
  // Καθορίζει αν η ενότητα βρίσκεται υπό ανάπτυξη.
  underDevelopment?: boolean;
  children: ReactNode;
};

// Κοινή δομή για τις αριθμημένες ενότητες του Case Study.
export function ProjectSection({
  number,
  title,
  subtitle,
  underDevelopment = false,
  children,
}: ProjectSectionProps) {
  return (
    <Box as="section" w="full" py={6}>
      <Stack gap={4}>
        {/* Διακριτικός οριζόντιος διαχωρισμός των ενοτήτων. */}
        <Separator borderColor="border.subtle" />
        <Stack direction="row" align="baseline" gap={3}>
          <Text
            color="accent"
            fontSize={{ base: "lg", md: "2xl" }}
            fontWeight="bold"
          >
            {number}
          </Text>

          {/* Ο κύριος τίτλος και ο προαιρετικός αγγλικός υπότιτλος. */}
          <Stack gap={0}>
            <Heading
              as="h2"
              fontSize={{ base: "xl", md: "2xl" }}
              fontWeight="bold"
            >
              {title}
            </Heading>

            {/* Εμφανίζω τον υπότιτλο μόνο όταν υπάρχει! */}
            {subtitle && (
              <Text fontSize="sm" color="fg.muted">
                {subtitle}
              </Text>
            )}
          </Stack>
        </Stack>
        {/* Εμφανίζω προσωρινό μήνυμα όταν η ενότητα βρίσκεται υπό ανάπτυξη, διαφορετικά το περιεχόμενο της. */}
        <Box>
          {underDevelopment ? (
            <Text color="fg.muted">Η ενότητα βρίσκεται υπό ανάπτυξη.</Text>
          ) : (
            children
          )}
        </Box>
      </Stack>
    </Box>
  );
}
