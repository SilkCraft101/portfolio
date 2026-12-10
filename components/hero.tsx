// Τα Chakra components δίνουν τη δομή και τα style props. Το Image εισάγεται ξεχωριστά από το Next.js.
import {
  Button,
  Box,
  Container,
  Heading,
  Stack,
  Text,
  Flex,
} from "@chakra-ui/react";
import Image from "next/image";
import { Hobbies } from "@/components/hobbies";
import Link from "next/link";

// Συγκεντρώνω εδώ τα styles της εικόνας και τα περνάω στο Image με style={imageStyle}.
// Το borderRadius: "50%" κάνει την τετράγωνη εικόνα κυκλική.
const imageStyle = {
  borderRadius: "50%",
};

// Εδώ παρουσιάζω σύντομα ποιος είμαι και τι με ενδιαφέρει.
export function Hero() {
  return (
    // Το as="section" ορίζει το HTML στοιχείο. Το lang κληρονομείται από τα στοιχεία μέσα του.
    // Τα base και md αλλάζουν το padding από το αντίστοιχο breakpoint και πάνω.
    <Box
      lang="el"
      as="section"
      pt={{ base: 16, md: 24 }}
      pb={{ base: 12, md: 16 }}
    >
      {/* Κρατάω το ίδιο πλάτος με το navbar και τα υπόλοιπα sections. */}
      <Container maxW="3xl">
        {/* Το gap ορίζει αποστάσεις μόνο ανάμεσα στα άμεσα παιδιά αυτού του Stack. */}
        <Stack gap={3} align="flex-start">
          {/* Το accent/10 δίνει 10% αδιαφάνεια μόνο στο χρώμα φόντου, όχι στο κείμενο. */}
          {/* Τα pt, pb και px προσθέτουν εσωτερικό χώρο πάνω, κάτω και στα πλάγια. */}
          <Box
            pt={3}
            pb={3}
            px={4}
            bg="accent/10"
            w="full"
            borderWidth="1px"
            borderColor="border.subtle"
            borderRadius="10px"
            textAlign="center"
          >
            <Text
              fontSize="sm"
              fontWeight="medium"
              color="fg.muted"
              letterSpacing="wide"
            >
              Χαίρετε! Είμαι indie developer και ασχολούμαι κυρίως με την
              ανάπτυξη Terminal-based λογισμικού.
            </Text>
          </Box>
          {/* Το Flex βάζει δίπλα την ομάδα κειμένων και την εικόνα. */}
          {/* Το justify μοιράζει τον οριζόντιο χώρο και το align τα ευθυγραμμίζει κατακόρυφα. */}
          <Flex w="full" align="center" justify="space-between" gap={6}>
            {/* Το εσωτερικό Stack κρατά το όνομα και την ιδιότητα το ένα κάτω από το άλλο. */}
            <Stack gap={5} align="flex-start">
              {/* Το h1 ονομάζει τη σελίδα. Το fontSize ρυθμίζει την εμφάνιση, όχι τη σημασιολογική βαθμίδα. */}
              <Heading
                as="h1"
                fontSize={{ base: "3xl", md: "4xl" }}
                letterSpacing="tight"
              >
                Αλέξανδρος Κοτσολάκης
              </Heading>

              <Text color="fg.muted" lineHeight="tall">
                Indie Developer / Artist / Writer.
              </Text>
            </Stack>
            {/* Οι εικόνες φιλοξενούνται στο Cloudinary και βελτιστοποιούνται σε WebP μέσω URL transformations. */}
            {/* Τα RemotePatterns στο next.config.ts επιτρέπουν τη φόρτωση των εξωτερικών εικόνων. */}
            {/* Τα width/height καθορίζουν τις αρχικές διαστάσεις και την αναλογία της εικόνας. */}
            {/* Το alt παρέχει εναλλακτική περιγραφή για λόγους προσβασιμότητας. */}
            {/* Το Conditional Styling επιτρέπει την εναλλαγή εικόνων χωρίς React Hook ή νέο Client Component. */}
            {/* Το translateY μετακινεί οπτικά την εικόνα κατά 20px χωρίς να επηρεάζει τη ροή του layout. */}
            {/* Η εικόνα light εικόνα εμφανίζεται από προεπιλογή και αποκτύπτεται στο Dark Mode μέσω του _dark. */}
            <Box
              transform="translateY(20px)"
              display="block"
              _dark={{
                display: "none",
              }}
            >
              <Image
                src="https://res.cloudinary.com/vvu8rq88/image/upload/f_webp,q_auto:good,w_384/v1796896475/profile-light.png"
                width={144}
                height={144}
                alt="My Profile Picture"
                style={imageStyle}
              />
            </Box>
            {/* Η dark εικόνα κρύβεται από προεπιλογή και εμφανίζεται μέσω του _dark στο Dark Mode. */}
            <Box
              transform="translateY(20px)"
              display="none"
              _dark={{
                display: "block",
              }}
            >
              <Image
                src="https://res.cloudinary.com/vvu8rq88/image/upload/f_webp,q_auto:good,w_384/v1796896475/profile-dark.png"
                width={144}
                height={144}
                alt="My Profile Picture"
                style={imageStyle}
              />
            </Box>
          </Flex>

          <Flex w="full" align="center" justify="center" mt={0} mb={4}>
            <Button
              asChild
              borderColor="accent"
              size="xl"
              variant="outline"
              rounded="full"
              transition="transform 0.4s ease, background-color 0.2s ease, border-color 0.2s ease"
              _hover={{
                bg: "accent/15",
                borderWidth: "2px",
                transform: "translateY(-2px)",
              }}
            >
              <Link href="/works">My Portfolio</Link>
            </Button>
          </Flex>

          {/* Το h2 ξεκινά την επόμενη ενότητα, με μικρότερο fontSize από το όνομα. */}
          <Heading
            as="h2"
            fontSize={{
              base: "xl",
              md: "2xl",
            }}
            lineHeight="1.05"
            letterSpacing="tight"
            maxW="2xl"
          >
            Μαθαίνω βρίσκοντας απαντήσεις στα ερωτήματα μου.
          </Heading>

          {/* Το maxW περιορίζει το μήκος της γραμμής και το lineHeight αφήνει χώρο ανάμεσα στις γραμμές. */}
          <Text
            fontSize={{
              base: "md",
              md: "lg",
            }}
            color="fg.muted"
            lineHeight="tall"
            maxW="xl"
          >
            Έχω εκπαιδευτικό υπόβαθρο στα Δίκτυα και τις Τηλεπικοινωνίες και
            ενδιαφέρομαι ιδιαίτερα για την Πληροφορική, την ανάλυση δεδομένων
            και τις εφαρμογές της τεχνολογίας στον χώρο των χρηματοοικονομικών
            (FinTech). Μέσα από τα προσωπικά μου projects επιδιώκω να εξερευνώ
            αυτά τα πεδία και να αναπτύσσω τις γνώσεις μου στην πράξη.
          </Text>

          {/* Εμφανίζω τα ενδιαφέροντα μου κάτω από την προσωπική παρουσίαση. */}
          <Hobbies />
        </Stack>
      </Container>
    </Box>
  );
}
