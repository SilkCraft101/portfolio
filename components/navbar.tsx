// Το client boundary επιτρέπει τη συμμετοχή του Navbar στο διαδραστικό μέρος της εφαρμογής.
// Δεν σημαίνει ότι αποκλείεται η παραγωγή αρχικού HTML στον server.
"use client";

// Το Next Link χειρίζεται τις εσωτερικές διαδρομές. Το Chakra Link εισάγεται ως ChakraLink για να ξεχωρίζει.
import Link from "next/link";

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
    // Το bg/80 δίνει 80% αδιαφάνεια στο φόντο και το backdropFilter θολώνει το περιεχόμενο πίσω του.
    // Το zIndex καθορίζει τη σειρά επικάλυψης και το border.subtle παίρνει χρώμα από το θέμα.
    <Box
      as="nav"
      width="100%"
      position="sticky"
      top={0}
      zIndex={10}
      bg="bg/80"
      backdropFilter="blur(10px)"
      borderBottomWidth="1px"
      borderColor="border.subtle"
      lang="en"
      aria-label="Main navigation"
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
          <HStack position="relative">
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
            {/* Απόκρυψη εικόνας σε mobile */}
            <Box hideBelow="md">
              <Image
                src="https://res.cloudinary.com/vvu8rq88/image/upload/v1796740541/navbar-mountain-v2.png"
                alt=""
                width={240}
                height={80}
                style={{
                  position: "absolute",
                  left: "110%",
                  maxWidth: "none",
                  top: "0px",
                  opacity: 0.6,
                }}
              ></Image>
            </Box>
          </HStack>
          {/* Το HStack βάζει τα links και το κουμπί σε σειρά. Το Works οδηγεί στο /work και το About στο /about. */}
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
    </Box>
  );
}
