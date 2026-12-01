import { Box, Heading, Stack, Text } from "@chakra-ui/react";
import type { ReactNode } from "react";

type ProjectSectionProps = {
  number: string;
  title: string;

  // Προαιρετικός αγγλικός υπότιτλος της ενότητας.

  subtitle?: string;

  children: ReactNode;
};

// Κοινή δομή για τις αριθμημένες ενότητες του Case Study.
export function ProjectSection({
  number,
  title,
  subtitle,
  children,
}: ProjectSectionProps) {
  return (
    <Box as="section" w="full" py={6}>
      <Stack gap={4}>
        <Stack direction="row" align="center" gap={3}>
          <Text color="accent" fontWeight="semibold">
            {number}
          </Text>

          {/* Ο κύριος τίτλος και ο προαιρετικός αγγλικός υπότιτλος. */}
          <Stack gap={0}>
            <Heading as="h2" fontSize="2xl">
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

        <Box>{children}</Box>
      </Stack>
    </Box>
  );
}
