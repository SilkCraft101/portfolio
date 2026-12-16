// Περιγράφω την κατάσταση κάθε πετάλου κατά την πτώση.
type Petal = {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  rotation: number;
  angularVelocity: number;
  size: number;
  phase: number;
  age: number;
};

// Περιορίζω τον αριθμό των ενεργών πετάλων
// ώστε να ελέγχω το κόστος σχεδίασης.
const MAX_PETALS = 40;

const GRAVITY = 24;
const AIR_RESISTANCE = 1.4;

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

export class SakuraPetalSystem {
  private petals: Petal[] = [];
  // Διατηρώ μία κοινή εικόνα για όλα τα πέταλα.
  private petalImage = new Image();

  constructor() {
    // Επιτρέπω τη φόρτωση της εικόνας από εξωτερικό CDN χωρίς να περιορίζω την πρόσβαση στα δεδομένα του Canvas.
    this.petalImage.crossOrigin = "anonymous";
    // Φορτώνω το SVG του δημιουργού μέσω Cloudinary.
    this.petalImage.src =
      "https://res.cloudinary.com/vvu8rq88/image/upload/v1797407583/sakura-petal.svg";
  }

  // Δημιουργώ ένα πέταλο στη θέση του άνθους.
  emit(x: number, y: number) {
    if (this.petals.length >= MAX_PETALS) return;

    this.petals.push({
      x,
      y,
      velocityX: randomBetween(-8, 8),
      velocityY: randomBetween(4, 12),
      rotation: randomBetween(0, Math.PI * 2),
      angularVelocity: randomBetween(-1.5, 1.5),
      size: randomBetween(3, 6),
      phase: randomBetween(0, Math.PI * 2),
      age: 0,
    });
  }

  update(deltaTime: number, wind: number, width: number, height: number) {
    for (const petal of this.petals) {
      petal.age += deltaTime;

      // Συνδυάζω τον κοινό άνεμο με μια ανεξάρτητη
      // πλευρική διακύμανση για κάθε πέταλο.
      const flutter = Math.sin(petal.age * 2.8 + petal.phase) * 12;

      const targetVelocityX = wind * 65 + flutter;

      // Προσομοιώνω την αντίσταση του αέρα
      // και τη σταδιακή μεταβολή της ταχύτητας.
      petal.velocityX +=
        (targetVelocityX - petal.velocityX) * AIR_RESISTANCE * deltaTime;

      petal.velocityY +=
        (GRAVITY - AIR_RESISTANCE * petal.velocityY) * deltaTime;

      // Ενημερώνω τη θέση και τη γωνία περιστροφής.
      petal.x += petal.velocityX * deltaTime;
      petal.y += petal.velocityY * deltaTime;

      petal.rotation += (petal.angularVelocity + wind * 0.8) * deltaTime;
    }

    // Αφαιρώ τα πέταλα που έχουν βγει από την οθόνη.
    this.petals = this.petals.filter(
      (petal) => petal.y < height + 20 && petal.x > -80 && petal.x < width + 80,
    );
  }

  draw(context: CanvasRenderingContext2D) {
    // Περιμένω να ολοκληρωθεί η φόρτωση του SVG.
    if (!this.petalImage.complete || !this.petalImage.naturalWidth) {
      return;
    }

    for (const petal of this.petals) {
      context.save();

      // Μεταφέρω το σύστημα συντεταγμένων στη θέση του πετάλου και εφαρμόζω την περιστροφή.
      context.translate(petal.x, petal.y);
      context.rotate(petal.rotation);

      // Διατηρώ τις αρχικές αναλογίες του SVG.
      const width = petal.size * 2;
      const height = width * (390 / 330);

      // Διατηρώ την αισθητική του pixel art.
      context.imageSmoothingEnabled = false;
      context.globalAlpha = 0.85;

      // Σχεδιάζω το SVG με κέντρο το σημείο περιστροφής.
      context.drawImage(
        this.petalImage,
        -width / 2,
        -height / 2,
        width,
        height,
      );

      context.restore();
    }
  }

  // Αφαιρώ όλα τα ενεργά πέταλα κατά την απενεργοποίηση.
  clear() {
    this.petals = [];
  }
}
