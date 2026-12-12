// Το client boundary επιτρέπει τη συμμετοχή του Navbar στο διαδραστικό μέρος της εφαρμογής.
// Δεν σημαίνει ότι αποκλείεται η παραγωγή αρχικού HTML στον server.
"use client";

// Το Next Link χειρίζεται τις εσωτερικές διαδρομές. Το Chakra Link εισάγεται ως ChakraLink για να ξεχωρίζει.
import Link from "next/link";
import JapaneseLantern from "./japanese-lantern";

import {
  Box,
  Container,
  Flex,
  HStack,
  Link as ChakraLink,
  Text,
} from "@chakra-ui/react";

import Image from "next/image";
import { ColorModeButton } from "@/components/ui/color-mode";

// Συγκεντρώνω τα κοινά styles και τα περνάω στα links με {...navLinkStyles}.
// Το _hover ορίζει το χρώμα όταν ο δείκτης είναι πάνω στο link. Το transition αφορά την ιδιότητα color.
const navLinkStyles = {
  _hover: {
    color: "linkHover",
  },
  transition: "color 0.2s ease",
};

// Κρατάω εδώ την πλοήγηση. Η λογική του θέματος μένει στο color-mode.tsx.
export function Navbar() {
  return (
    // Το sticky μαζί με top={0} κρατά την πλοήγηση στην κορυφή, μέσα στα όρια του γονέα της.
    // Το αδιαφανές φόντο και το ανεξάρτητο επίπεδο υφής Washi διατηρούν την αισθητική συνοχή και την αναγνωσιμότητα κατά το scrolling.
    // Το zIndex καθορίζει τη σειρά επικάλυψης και το border.subtle παίρνει χρώμα από το θέμα.
    <Box
      as="nav"
      width="100%"
      position="sticky"
      top={0}
      zIndex={10}
      bg="bg"
      isolation="isolate"
      borderBottomWidth="1px"
      borderColor="border.subtle"
      lang="en"
      aria-label="Main navigation"
      _before={{
        content: '""',
        position: "absolute",
        inset: 0,
        zIndex: -1,
        backgroundImage: "var(--washi-texture)",
        backgroundRepeat: "repeat",
        backgroundSize: "var(--washi-size)",
        mixBlendMode: "var(--washi-blend-mode)",
        pointerEvents: "none",
      }}
    >
      <Container maxW="3xl">
        {/* Το Flex χωρίζει όνομα και επιλογές στα δύο άκρα. Το align τα κεντράρει κατακόρυφα. */}
        <Flex
          align="center"
          justify="space-between"
          gap={3}
          py={3}
          flexWrap="wrap"
        >
          {/* Με το asChild περνάω τα styles στο ίδιο το Link, χωρίς επιπλέον στοιχείο. */}
          <HStack>
            <JapaneseLantern />
            <Text
              asChild
              fontWeight="bold"
              fontSize="lg"
              letterSpacing="tight"
              _hover={{
                color: "accent",
              }}
              transition="color 0.2s ease"
            >
              <Link href="/">Alex Kotsolakis</Link>
            </Text>
          </HStack>
          {/* Το HStack βάζει τα links και το κουμπί σε σειρά. Το Works οδηγεί στο /works και το About στο /about. */}
          <HStack gap={{ base: 3, md: 5 }} flexWrap="wrap">
            <Text asChild fontWeight="medium" fontSize="sm" {...navLinkStyles}>
              <Link href="/works">Works</Link>
            </Text>

            <Text asChild fontWeight="medium" fontSize="sm" {...navLinkStyles}>
              <Link href="/about">About</Link>
            </Text>

            {/* Το εξωτερικό link ανοίγει σε νέα καρτέλα. Το rel περιορίζει πρόσβαση στο opener και αποστολή referrer. */}
            <ChakraLink
              href="https://github.com/SilkCraft101"
              target="_blank"
              rel="noopener noreferrer"
              fontWeight="medium"
              fontSize="sm"
              {...navLinkStyles}
            >
              GitHub
            </ChakraLink>

            {/* Εδώ ορίζω την εμφάνιση του κουμπιού. Η αλλαγή θέματος υλοποιείται στο color-mode.tsx. */}
            <ColorModeButton
              _hover={{ color: "accent" }}
              transition="color 0.2s ease"
            />
          </HStack>
        </Flex>
      </Container>
      {/* Διακοσμητικό μοτίβο Ryusui στο κέντρο του Separator. */}
      <Box
        hideBelow="md"
        position="absolute"
        bottom={0}
        left="50%"
        transform="translate(-50%, 50%)"
        pointerEvents="none"
        _dark={{
          opacity: 0.7,
        }}
      >
        <Image
          src="https://res.cloudinary.com/vvu8rq88/image/upload/f_webp,q_auto:good,w_640/v1796890915/navbar-ryusui-v2.png"
          alt=""
          width={320}
          height={107}
        />
      </Box>
    </Box>
  );
}
