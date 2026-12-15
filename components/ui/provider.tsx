// Οι providers χρησιμοποιούν React context, γι’ αυτό αυτό το αρχείο ορίζει client boundary.
// Το layout μπορεί να εισάγει τον Provider χωρίς να γίνει ολόκληρο Client Component.
"use client";

import {
  ChakraProvider,
  createSystem,
  defaultConfig,
  defineConfig,
} from "@chakra-ui/react";

import {
  ColorModeProvider,
  type ColorModeProviderProps,
} from "@/components/ui/color-mode";

// Το defineConfig περιγράφει τις δικές μου ρυθμίσεις. Το σύστημα δημιουργείται παρακάτω με createSystem.
// Τα tokens ορίζουν τιμές και τα semanticTokens ορίζουν ρόλους, όπως φόντο, κείμενο και έμφαση.
const config = defineConfig({
  theme: {
    semanticTokens: {
      colors: {
        // Το βασικό κείμενο είναι σκούρο στο light και cream στο dark.
        // Το DEFAULT αντιστοιχεί στο σκέτο fg, ενώ το muted χρησιμοποιείται ως fg.muted.
        // Τα _light και _dark αντικαθιστούν τις αντίστοιχες συνθήκες των προεπιλογών του Chakra.
        fg: {
          DEFAULT: {
            value: {
              _light: "#292725",
              _dark: "#F4E8D6",
            },
          },

          // Δευτερεύον κείμενο σε ουδέτερες αποχρώσεις του γκρι.
          muted: {
            value: {
              _light: "#655E58",
              _dark: "#B8B4AF",
            },
          },
        },

        // Διακριτικά περιγράμματα που εναρμονίζονται με το Ivory και το Charcoal.
        border: {
          subtle: {
            value: {
              _light: "#DED3C9",
              _dark: "#35363C",
            },
          },
        },

        // Κόκκινες αποχρώσεις για το hover των links, εμπνευσμένες από την ιαπωνική αισθητική.
        linkHover: {
          value: {
            _light: "#A63D32",
            _dark: "#E08B76",
          },
        },

        // Το καθολικό φόντο χρησιμοποιεί Ivory στο Light Mode και Charcoal στο Dark Mode.
        bg: {
          DEFAULT: {
            value: {
              _light: "#FCF4EE",
              _dark: "#15161A",
            },
          },
          // Ενιαίο χρώμα επιφάνειας για όλα τα Cards ανά Color Mode.
          card: {
            value: {
              _light: "#F5EBE2",
              _dark: "#202126",
            },
          },
        },

        // Για την έμφαση χρησιμοποιώ σκούρο κεχριμπαρένιο στο light και lantern στο dark.
        // Το base δίνει τη βασική τιμή. Στο dark γίνεται αναφορά στο token lantern με {colors.lantern}.
        accent: {
          value: {
            base: "#8A451C",
            _dark: "{colors.lantern}",
          },
        },
      },
    },
    tokens: {
      colors: {
        // Η κεχριμπαρένια απόχρωση που θυμίζει τα χρώματα που έχω στο μυαλό μου.
        lantern: { value: "#F2B66D" },
      },
    },
  },
});

// Το createSystem συνδυάζει το defaultConfig με τις δικές μου ρυθμίσεις και επιστρέφει το system.
// Έτσι διατηρώ τις προεπιλογές του Chakra και προσαρμόζω συγκεκριμένα σημεία.
const system = createSystem(defaultConfig, config);

// Ο ChakraProvider παίρνει το system ως value και περιβάλλει τον ColorModeProvider.
// Με {...props} μεταφέρω τις επιλογές του θέματος και το children που περιέχει Navbar και σελίδες.
export function Provider(props: ColorModeProviderProps) {
  return (
    <ChakraProvider value={system}>
      <ColorModeProvider {...props} />
    </ChakraProvider>
  );
}
