import {
  Box,
  Container,
  Heading,
  Separator,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import type { Metadata } from "next";
import Link from "next/link";
import { getEssayCatalog } from "@/lib/essays";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Συνειδητή Ζωή",
  description:
    "Απλότητα, πρακτική ιαπωνική φιλοσοφία και συνειδητές επιλογές στην καθημερινή μας ζωή.",
};

export default async function IntentionalLivingPage() {
  const catalog = await getEssayCatalog("intentional-living");
  const hasIssues =
    catalog.blobUnavailable ||
    catalog.localUnavailable ||
    catalog.failedEntries > 0;

  return (
    <main id="main-content" lang="el">
      <Container maxW="6xl" py={{ base: 12, md: 16 }}>
        <Box maxW="3xl">
          <Heading
            as="h1"
            fontSize={{ base: "2xl", md: "3xl" }}
            letterSpacing="tight"
          >
            <span>Συνειδητή Ζωή</span>
          </Heading>

          <Text
            color="fg.muted"
            fontFamily="Georgia, serif"
            lineHeight="tall"
            fontSize={{ base: "md", md: "lg" }}
            mt={4}
          >
            Η συνειδητή ζωή αφορά τον τρόπο με τον οποίο επιλέγουμε να ζούμε, να
            χρησιμοποιούμε τον χρόνο μας και να δίνουμε σημασία σε όσα έχουν
            πραγματική αξία.
          </Text>

          <Text
            color="fg.muted"
            lineHeight="tall"
            mt={4}
            fontFamily="Georgia, serif"
            fontSize={{ base: "md", md: "lg" }}
          >
            Σε αυτή την ενότητα εξερευνώ την απλότητα, την πρακτική ιαπωνική
            φιλοσοφία και τις συνειδητές επιλογές της καθημερινότητας μέσα από
            τη μελέτη, τον πειραματισμό και την προσωπική μου εμπειρία.
          </Text>
        </Box>

        <Text mt={5}>
          <Link href="/essays">← Πίσω στη Γραφή</Link>
        </Text>

        {hasIssues && (
          <Text role="status" color="fg.muted" mt={4}>
            Ορισμένα δοκίμια δεν ήταν διαθέσιμα. Μπορείς να δοκιμάσεις ξανά
            αργότερα.
          </Text>
        )}

        <Separator borderColor="border.subtle" my={8} />

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6} mt={4}>
          {catalog.essays.map((essay) => (
            <Link
              key={essay.pathname}
              href={"/essays/intentional-living/" + essay.slug}
            >
              <Box
                borderWidth="1px"
                borderColor="border.subtle"
                borderRadius="lg"
                p={{ base: 5, md: 7 }}
                h="full"
                transition="transform 0.2s ease"
                _hover={{ transform: "translateY(-4px)" }}
              >
                <Heading as="h2" fontSize={{ base: "lg", md: "xl" }}>
                  {essay.title}
                </Heading>

                {essay.subtitle && (
                  <Text
                    color="fg.muted"
                    fontFamily="Georgia, serif"
                    fontStyle="italic"
                    lineHeight="tall"
                    mt={4}
                  >
                    {essay.subtitle}
                  </Text>
                )}
              </Box>
            </Link>
          ))}
        </SimpleGrid>

        {catalog.essays.length === 0 && (
          <Text role="status" color="fg.muted" mt={6}>
            Δεν υπάρχουν αυτή τη στιγμή διαθέσιμα δοκίμια.
          </Text>
        )}
      </Container>
    </main>
  );
}
