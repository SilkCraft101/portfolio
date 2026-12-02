import {
  LuSigma,
  LuImages,
  LuMusic,
  LuFolderCode,
  LuMonitorSmartphone,
  LuFileText,
} from "react-icons/lu";

// Δημιουργώ ένα αντικείμενο αντιστοίχισης.
// Κάθε κλειδί αντιστοιχεί σε μια αναφορά React Component, επιτρέποντας τη δυναμική επιλογή διαφορετικών εικονιδίων.
export const projectIcons = {
  projects: LuFolderCode,
  markdown: LuFileText,
  mathematics: LuSigma,
  gallery: LuImages,
  music: LuMusic,
  responsive: LuMonitorSmartphone,
};

// Το typeof αναφέρεται στον τύπο του projectIcons.
// Το keyof δημιουργεί έναν τύπο από τα κλειδιά του.
// Με αυτόν τον τρόπο, όταν προσθέτω ένα νέο εικονίδιο, ενημερώνεται αυτόματα και ο τύπος των επιτρεπόμενων αναγνωριστικών, χωρίς δεύτερη χειροκίνητη δήλωση.
export type ProjectIconKey = keyof typeof projectIcons;
