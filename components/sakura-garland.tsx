import { useId } from "react";
import "./sakura-garland.css";

// Το className επιτρέπει στον γονέα να καθορίσει τις διαστάσεις και τη θέση του SVG.
type SakuraGarlandProps = {
  className?: string;
};

// Η γεωμετρία προέρχεται από το εγκεκριμένο, βελτιστοποιημένο Sakura Garland V4.
// Τα groups, τα transforms και τα data attributes παραμένουν διαθέσιμα για τα animations.
export function SakuraGarland({ className }: SakuraGarlandProps) {
  // Το useId δημιουργεί σταθερό αναγνωριστικό ανά instance, συμβατό με SSR και hydration.
  // Προσθέτω το ίδιο πρόθεμα σε κάθε id και εσωτερική αναφορά (gradient ή use),
  // ώστε πολλαπλές γιρλάντες να μην χρησιμοποιούν κατά λάθος τους ορισμούς η μία της άλλης.
  const prefix = `sakura-${useId()}`;

  // Το viewBox διατηρεί το εσωτερικό σύστημα συντεταγμένων. Οι διαστάσεις εμφάνισης
  // θα ρυθμιστούν από τον γονέα κατά την ενσωμάτωση στο Navbar.
  return (
    <svg
      viewBox="0 0 960 210"
      width="960"
      height="210"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      focusable="false"
    >
      <defs>
        <radialGradient id={`${prefix}-sg3-pink-0`} cx="50%" cy="90%" r="100%">
          <stop stopColor="#a94f65" />
          <stop offset=".38" stopColor="#e6a1aa" />
          <stop offset="1" stopColor="#f9d8d1" />
        </radialGradient>
        <radialGradient id={`${prefix}-sg3-pink-1`} cx="50%" cy="90%" r="100%">
          <stop stopColor="#c66c7d" />
          <stop offset=".38" stopColor="#efb6bf" />
          <stop offset="1" stopColor="#fff0e4" />
        </radialGradient>
        <radialGradient id={`${prefix}-sg3-pink-2`} cx="50%" cy="90%" r="100%">
          <stop stopColor="#973f55" />
          <stop offset=".38" stopColor="#d97f92" />
          <stop offset="1" stopColor="#edb1b8" />
        </radialGradient>
        <radialGradient id={`${prefix}-sg3-pink-3`} cx="50%" cy="90%" r="100%">
          <stop stopColor="#b87c83" />
          <stop offset=".38" stopColor="#e9b9b8" />
          <stop offset="1" stopColor="#f9e4d8" />
        </radialGradient>
        <linearGradient id={`${prefix}-sg3-wood`} x2="0" y2="1">
          <stop stopColor="#a17b63" />
          <stop offset=".47" stopColor="#795047" />
          <stop offset="1" stopColor="#503333" />
        </linearGradient>
        <linearGradient id={`${prefix}-sg3-leaf`} x2=".8" y2="1">
          <stop stopColor="#c4b789" />
          <stop offset=".55" stopColor="#849078" />
          <stop offset="1" stopColor="#536b5f" />
        </linearGradient>
        <radialGradient id={`${prefix}-sg3-paper`}>
          <stop stopColor="#fff5cf" />
          <stop offset=".5" stopColor="#efc17d" />
          <stop offset="1" stopColor="#ac5b3e" />
        </radialGradient>
        <radialGradient id={`${prefix}-sg3-halo`}>
          <stop stopColor="#efb76a" stopOpacity=".36" />
          <stop offset="1" stopColor="#efb76a" stopOpacity="0" />
        </radialGradient>
        <path
          d="M0 0 Q-8 -12 1 -20 Q8 -10 0 0Z"
          fill={`url(#${prefix}-sg3-leaf)`}
          opacity=".83"
          id={`${prefix}-sg4-detail-0`}
        />
        <path
          d="M0 0 L1 -16"
          stroke="#c6b999"
          strokeWidth=".5"
          fill="none"
          id={`${prefix}-sg4-detail-1`}
        />
        <path
          d="M0 -3 Q-2 -10 -1 -18 M1 -4 Q5 -11 6 -15"
          stroke="#b36b79"
          strokeOpacity=".19"
          strokeWidth=".65"
          fill="none"
          id={`${prefix}-sg4-detail-2`}
        />
        <circle r="2.6" fill="#e6b66e" id={`${prefix}-sg4-detail-3`} />
        <path
          d="M0 0 Q0.9 -4.0 2.0 -6.1"
          stroke="#f9e5b3"
          strokeWidth=".75"
          fill="none"
          id={`${prefix}-sg4-detail-4`}
        />
        <circle
          cx="2.0"
          cy="-6.1"
          r="1.15"
          fill="#d5a45e"
          id={`${prefix}-sg4-detail-5`}
        />
      </defs>
      <g id={`${prefix}-sg3-stem`}>
        <path
          d="M0 65 C48 65 76 87 130 72 S220 42 277 58 S367 88 425 67 S511 39 570 57 S664 88 725 65 S811 44 866 58 S918 65 960 65 L960 68 C918 68 900 61 866 62 S784 48 725 70 S627 85 570 61 S482 52 425 72 S333 78 277 63 S183 59 130 76 S48 68 0 68 Z"
          fill={`url(#${prefix}-sg3-wood)`}
        />
        <path
          d="M0 65 C48 65 76 87 130 72 S220 42 277 58 S367 88 425 67 S511 39 570 57 S664 88 725 65 S811 44 866 58 S918 65 960 65"
          fill="none"
          stroke="#b58a72"
          strokeWidth=".65"
          opacity=".55"
        />
      </g>
      <g
        id={`${prefix}-sg3-spray-0`}
        className="sakura-spray"
        data-pivot="37 69"
      >
        <path
          d="M37 69 Q28.2 63.8 15 48"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <g transform="translate(26.0 58.5) rotate(-65) scale(0.80)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M37 69 Q36.6 59.8 36 32"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M37 69 Q45.4 63.8 58 48"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(47.5 58.5) rotate(-35) scale(1.04)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M37 69 Q47.4 71.5 63 79"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M37 69 Q29.8 72.2 19 82"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(28.0 75.5) rotate(35) scale(0.94)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M37 69 Q10 69 10 90"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="10"
          cy="90"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-0)`}
          transform="rotate(25 10 90)"
        />
        <path
          d="M37 69 Q68 69 68 90"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="68"
          cy="90"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-3)`}
          transform="rotate(10 68 90)"
        />
        <g
          id={`${prefix}-sg3-flower-0`}
          className="sakura-flower"
          data-emitter-x="15"
          data-emitter-y="48"
          transform="translate(15 48) rotate(-22) scale(0.512 0.513)"
        >
          <g transform="rotate(-4.04)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(75.35)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(146.72)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(220.78)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(288.75)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q2.8 0.0 6.3 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.3" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.2 3.4 7.2 5.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.2" cy="5.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 4.3 2.1 6.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.1" cy="6.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 3.9 -1.9 6.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-1.9" cy="6.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.5 2.6 -5.5 4.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.5" cy="4.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.3 0.0 -7.4 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.4" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.3 -2.4 -5.2 -3.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.2" cy="-3.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 -5.6 -2.8 -8.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.8" cy="-8.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.5 -6.8 3.4 -10.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.4" cy="-10.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.7 -3.8 8.1 -5.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.1" cy="-5.9" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-1`}
          className="sakura-flower"
          data-emitter-x="36"
          data-emitter-y="32"
          transform="translate(36 32) rotate(-28) scale(0.456 0.387)"
        >
          <g transform="rotate(2.87)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(70.31)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(145.64)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(212.67)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(290.81)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.7 0.0 10.4 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="10.4" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.7 2.8 5.9 4.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.9" cy="4.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 6.0 3.0 9.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.0" cy="9.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 5.8 -2.9 8.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.9" cy="8.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.3 2.4 -5.1 3.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.1" cy="3.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.9 0.0 -11.0 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-11.0" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 -3.6 -7.5 -5.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.5" cy="-5.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 -4.6 -2.3 -7.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.3" cy="-7.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.5 -6.5 3.2 -10.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.2" cy="-10.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.5 -3.7 7.8 -5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.8" cy="-5.7" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-2`}
          className="sakura-flower"
          data-emitter-x="58"
          data-emitter-y="48"
          transform="translate(58 48) rotate(20) scale(0.359 0.301)"
        >
          <g transform="rotate(1.02)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(70.58)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(139.86)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(218.31)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(291.07)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.3 0.0 9.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.0 3.1 6.6 4.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.6" cy="4.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 5.5 2.8 8.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.8" cy="8.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 4.2 -2.1 6.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.1" cy="6.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.4 2.5 -5.3 3.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.3" cy="3.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.5 0.0 -10.0 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-10.0" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.7 -3.9 -8.2 -6.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.2" cy="-6.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 -4.1 -2.0 -6.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.0" cy="-6.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.8 -3.8 1.9 -5.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="1.9" cy="-5.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.6 -3.8 8.0 -5.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.0" cy="-5.8" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-3`}
          className="sakura-flower"
          data-emitter-x="63"
          data-emitter-y="79"
          transform="translate(63 79) rotate(8) scale(0.628 0.537)"
        >
          <g transform="rotate(-2.41)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(71.56)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(147.57)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(211.87)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(283.93)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.6 0.0 10.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="10.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.4 3.6 7.6 5.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.6" cy="5.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 4.3 2.2 6.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.2" cy="6.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.5 6.6 -3.3 10.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.3" cy="10.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.9 3.1 -6.5 4.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.5" cy="4.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.0 0.0 -9.0 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-9.0" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.9 -3.1 -6.5 -4.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.5" cy="-4.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 -6.2 -3.1 -9.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.1" cy="-9.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.1 -4.9 2.5 -7.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.5" cy="-7.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.3 -2.4 5.1 -3.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.1" cy="-3.7" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-4`}
          className="sakura-flower"
          data-emitter-x="19"
          data-emitter-y="82"
          transform="translate(19 82) rotate(-11) scale(0.417 0.408)"
        >
          <g transform="rotate(1.70)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(69.22)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(146.77)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(219.23)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(285.25)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.8 0.0 8.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.4 2.5 5.2 3.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.2" cy="3.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 3.8 1.9 5.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="1.9" cy="5.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 6.4 -3.2 9.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.2" cy="9.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.7 3.9 -8.3 6.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.3" cy="6.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.7 0.0 -10.4 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-10.4" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.1 -3.3 -6.9 -5.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.9" cy="-5.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.2 -5.3 -2.6 -8.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.6" cy="-8.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 -4.1 2.0 -6.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.0" cy="-6.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.8 -3.0 6.3 -4.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.3" cy="-4.5" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
      </g>
      <g
        id={`${prefix}-sg3-spray-1`}
        className="sakura-spray"
        data-pivot="110 76"
      >
        <path
          d="M110 76 Q99.6 70.8 84 55"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <g transform="translate(97.0 65.5) rotate(-35) scale(0.75)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M110 76 Q108.0 67.5 105 42"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M110 76 Q116.8 63.8 127 27"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(118.5 51.5) rotate(65) scale(0.75)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M110 76 Q124.4 69.0 146 48"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M110 76 Q120.8 76.8 137 79"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(123.5 77.5) rotate(-65) scale(0.74)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M110 76 Q106.0 80.5 100 94"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M110 76 Q94 76 94 91"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="94"
          cy="91"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-3)`}
          transform="rotate(14 94 91)"
        />
        <path
          d="M110 76 Q97 76 97 58"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="97"
          cy="58"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-0)`}
          transform="rotate(2 97 58)"
        />
        <g
          id={`${prefix}-sg3-flower-5`}
          className="sakura-flower"
          data-emitter-x="84"
          data-emitter-y="55"
          transform="translate(84 55) rotate(33) scale(0.536 0.460)"
        >
          <g transform="rotate(1.93)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(69.36)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(141.68)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(220.36)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(290.94)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.3 0.0 9.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.4 2.6 5.4 3.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.4" cy="3.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 4.4 2.2 6.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.2" cy="6.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 6.0 -3.0 9.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.0" cy="9.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.0 3.2 -6.8 4.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.8" cy="4.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.1 0.0 -9.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-9.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.7 -2.8 -6.0 -4.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.0" cy="-4.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 -5.8 -2.9 -8.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.9" cy="-8.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 -4.6 2.3 -7.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.3" cy="-7.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.1 -3.2 6.8 -4.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.8" cy="-4.9" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-6`}
          className="sakura-flower"
          data-emitter-x="105"
          data-emitter-y="42"
          transform="translate(105 42) rotate(35) scale(0.387 0.360)"
        >
          <g transform="rotate(-0.72)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(72.18)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(139.70)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(220.31)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(290.26)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.1 0.0 9.0 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.0" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.2 2.3 5.0 3.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.0" cy="3.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 4.0 2.0 6.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.0" cy="6.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 6.4 -3.2 9.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.2" cy="9.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.5 3.6 -7.7 5.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.7" cy="5.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.7 0.0 -10.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-10.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.8 -4.0 -8.5 -6.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.5" cy="-6.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 -4.4 -2.2 -6.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.2" cy="-6.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.5 -6.8 3.4 -10.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.4" cy="-10.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.3 -3.5 7.3 -5.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.3" cy="-5.3" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-7`}
          className="sakura-flower"
          data-emitter-x="127"
          data-emitter-y="27"
          transform="translate(127 27) rotate(31) scale(0.481 0.405)"
        >
          <g transform="rotate(4.98)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(69.97)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(143.58)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(213.67)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(284.14)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.5 0.0 7.8 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.8" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.8 3.0 6.3 4.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.3" cy="4.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 6.1 3.1 9.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.1" cy="9.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 5.9 -2.9 9.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.9" cy="9.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.0 3.1 -6.7 4.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.7" cy="4.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 0.0 -7.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.6 -3.8 -8.1 -5.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.1" cy="-5.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 -4.4 -2.2 -6.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.2" cy="-6.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 -5.1 2.6 -7.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.6" cy="-7.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.9 -3.0 6.4 -4.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.4" cy="-4.6" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-8`}
          className="sakura-flower"
          data-emitter-x="146"
          data-emitter-y="48"
          transform="translate(146 48) rotate(-5) scale(0.659 0.662)"
        >
          <g transform="rotate(1.37)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(70.03)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(146.89)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(212.40)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(292.38)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.8 0.0 8.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.5 3.7 7.7 5.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.7" cy="5.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 4.3 2.1 6.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.1" cy="6.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.5 6.5 -3.3 10.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.3" cy="10.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.9 3.0 -6.4 4.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.4" cy="4.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.9 0.0 -8.7 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.7" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.0 -4.2 -8.9 -6.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.9" cy="-6.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 -6.3 -3.1 -9.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.1" cy="-9.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 -4.0 2.0 -6.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.0" cy="-6.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.5 -3.7 7.9 -5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.9" cy="-5.7" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-9`}
          className="sakura-flower"
          data-emitter-x="137"
          data-emitter-y="79"
          transform="translate(137 79) rotate(-22) scale(0.360 0.361)"
        >
          <g transform="rotate(2.57)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(67.96)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(145.93)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(211.51)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(287.39)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.0 0.0 8.8 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.8" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.2 3.3 7.0 5.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.0" cy="5.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.5 6.7 3.3 10.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.3" cy="10.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.8 3.7 -1.9 5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-1.9" cy="5.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.5 3.7 -7.8 5.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.8" cy="5.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.8 0.0 -8.4 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.4" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.3 -2.4 -5.2 -3.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.2" cy="-3.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 -4.0 -2.0 -6.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.0" cy="-6.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 -5.9 3.0 -9.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.0" cy="-9.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.0 -3.1 6.7 -4.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.7" cy="-4.8" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-10`}
          className="sakura-flower"
          data-emitter-x="100"
          data-emitter-y="94"
          transform="translate(100 94) rotate(34) scale(0.269 0.247)"
        >
          <g transform="rotate(-3.14)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(67.82)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(148.22)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(219.91)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(284.85)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.5 0.0 7.8 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.8" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.8 2.9 6.2 4.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.2" cy="4.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 4.1 2.0 6.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.0" cy="6.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.2 5.1 -2.6 7.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.6" cy="7.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.2 2.3 -4.9 3.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-4.9" cy="3.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.3 0.0 -9.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-9.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.6 -2.7 -5.7 -4.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.7" cy="-4.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 -4.0 -2.0 -6.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.0" cy="-6.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 -4.3 2.2 -6.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.2" cy="-6.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.6 -2.7 5.7 -4.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.7" cy="-4.1" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
      </g>
      <g
        id={`${prefix}-sg3-spray-2`}
        className="sakura-spray"
        data-pivot="196 56"
      >
        <path
          d="M196 56 Q183.6 52.5 165 42"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <g transform="translate(180.5 49.0) rotate(-65) scale(0.97)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M196 56 Q191.2 47.5 184 22"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M196 56 Q200.8 50.8 208 35"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(202.0 45.5) rotate(-65) scale(1.01)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M196 56 Q208.0 46.2 226 17"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M196 56 Q212.0 53.5 236 46"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(216.0 51.0) rotate(-65) scale(0.81)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M196 56 Q202.0 61.2 211 77"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M196 56 Q167 56 167 40"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="167"
          cy="40"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-2)`}
          transform="rotate(10 167 40)"
        />
        <path
          d="M196 56 Q178 56 178 75"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="178"
          cy="75"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-3)`}
          transform="rotate(40 178 75)"
        />
        <g
          id={`${prefix}-sg3-flower-11`}
          className="sakura-flower"
          data-emitter-x="165"
          data-emitter-y="42"
          transform="translate(165 42) rotate(17) scale(0.607 0.588)"
        >
          <g transform="rotate(0.91)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(71.42)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(147.33)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(219.25)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(291.14)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.7 0.0 8.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.8 4.0 8.5 6.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.5" cy="6.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 4.3 2.1 6.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.1" cy="6.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 6.4 -3.2 9.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.2" cy="9.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.3 2.4 -5.2 3.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.2" cy="3.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.9 0.0 -6.4 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.4" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.4 -2.5 -5.3 -3.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.3" cy="-3.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.8 -3.8 -1.9 -5.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-1.9" cy="-5.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 -6.3 3.1 -9.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.1" cy="-9.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.9 -4.1 8.8 -6.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.8" cy="-6.4" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-12`}
          className="sakura-flower"
          data-emitter-x="184"
          data-emitter-y="22"
          transform="translate(184 22) rotate(32) scale(0.456 0.416)"
        >
          <g transform="rotate(4.76)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(70.13)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(142.91)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(211.11)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(288.99)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.0 0.0 6.6 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.6" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.0 3.1 6.6 4.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.6" cy="4.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 5.8 2.9 8.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.9" cy="8.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 4.3 -2.2 6.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.2" cy="6.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 3.5 -7.5 5.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.5" cy="5.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.0 0.0 -8.8 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.8" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.9 -4.1 -8.6 -6.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.6" cy="-6.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 -6.2 -3.1 -9.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.1" cy="-9.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.5 -6.8 3.4 -10.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.4" cy="-10.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.8 -3.0 6.3 -4.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.3" cy="-4.6" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-13`}
          className="sakura-flower"
          data-emitter-x="208"
          data-emitter-y="35"
          transform="translate(208 35) rotate(6) scale(0.532 0.484)"
        >
          <g transform="rotate(0.43)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(74.23)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(139.29)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(211.59)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(285.71)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.4 0.0 7.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.8 3.0 6.3 4.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.3" cy="4.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 4.7 2.3 7.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.3" cy="7.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 4.1 -2.0 6.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.0" cy="6.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 3.5 -7.5 5.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.5" cy="5.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 0.0 -7.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.7 -2.8 -6.0 -4.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.0" cy="-4.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.1 -4.7 -2.3 -7.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.3" cy="-7.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.1 -4.8 2.4 -7.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.4" cy="-7.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.6 -3.8 8.1 -5.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.1" cy="-5.9" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-14`}
          className="sakura-flower"
          data-emitter-x="226"
          data-emitter-y="17"
          transform="translate(226 17) rotate(-20) scale(0.519 0.476)"
        >
          <g transform="rotate(-0.51)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(71.96)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(148.61)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(215.45)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(287.79)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.2 0.0 9.4 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.4" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.5 3.7 7.8 5.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.8" cy="5.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 4.5 2.3 6.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.3" cy="6.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 5.6 -2.8 8.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.8" cy="8.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.4 2.5 -5.3 3.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.3" cy="3.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 0.0 -7.6 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.6" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.7 -2.8 -6.0 -4.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.0" cy="-4.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 -6.2 -3.1 -9.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.1" cy="-9.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 -5.6 2.8 -8.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.8" cy="-8.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.1 -3.3 6.9 -5.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.9" cy="-5.0" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-15`}
          className="sakura-flower"
          data-emitter-x="236"
          data-emitter-y="46"
          transform="translate(236 46) rotate(35) scale(0.384 0.392)"
        >
          <g transform="rotate(2.77)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(74.97)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(146.81)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(211.21)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(284.69)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.4 0.0 9.7 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.7" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.7 3.9 8.3 6.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.3" cy="6.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 5.7 2.9 8.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.9" cy="8.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 4.2 -2.1 6.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.1" cy="6.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.3 3.4 -7.3 5.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.3" cy="5.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.7 0.0 -8.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.9 -3.1 -6.5 -4.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.5" cy="-4.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.8 -3.7 -1.9 -5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-1.9" cy="-5.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.5 -6.5 3.3 -10.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.3" cy="-10.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.6 -2.8 5.9 -4.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.9" cy="-4.3" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-16`}
          className="sakura-flower"
          data-emitter-x="211"
          data-emitter-y="77"
          transform="translate(211 77) rotate(-34) scale(0.343 0.326)"
        >
          <g transform="rotate(-3.28)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(74.11)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(147.91)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(215.52)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(286.36)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.2 0.0 9.3 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.3" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.2 2.3 5.0 3.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.0" cy="3.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 6.2 3.1 9.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.1" cy="9.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 4.5 -2.3 7.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.3" cy="7.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.5 2.6 -5.6 4.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.6" cy="4.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.7 0.0 -8.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.1 -3.3 -6.9 -5.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.9" cy="-5.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 -3.9 -1.9 -5.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-1.9" cy="-5.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 -4.2 2.1 -6.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.1" cy="-6.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.9 -3.0 6.4 -4.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.4" cy="-4.6" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
      </g>
      <g
        id={`${prefix}-sg3-spray-3`}
        className="sakura-spray"
        data-pivot="286 61"
      >
        <path
          d="M286 61 Q275.6 55.2 260 38"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <g transform="translate(273.0 49.5) rotate(125) scale(0.95)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M286 61 Q285.6 51.2 285 22"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M286 61 Q294.0 55.2 306 38"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(296.0 49.5) rotate(125) scale(0.75)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M286 61 Q301.6 60.2 325 58"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M286 61 Q282.0 66.2 276 82"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(281.0 71.5) rotate(35) scale(0.96)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M286 61 Q292.8 68.2 303 90"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M286 61 Q262 61 262 83"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="262"
          cy="83"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-2)`}
          transform="rotate(-30 262 83)"
        />
        <path
          d="M286 61 Q317 61 317 37"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="317"
          cy="37"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-0)`}
          transform="rotate(-21 317 37)"
        />
        <g
          id={`${prefix}-sg3-flower-17`}
          className="sakura-flower"
          data-emitter-x="260"
          data-emitter-y="38"
          transform="translate(260 38) rotate(18) scale(0.503 0.448)"
        >
          <g transform="rotate(-1.05)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(76.94)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(145.98)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(220.17)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(292.71)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.4 0.0 7.6 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.6" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.9 4.1 8.6 6.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.6" cy="6.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 5.5 2.8 8.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.8" cy="8.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 4.2 -2.1 6.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.1" cy="6.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.6 2.8 -5.8 4.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.8" cy="4.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.1 0.0 -6.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 -3.5 -7.5 -5.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.5" cy="-5.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 -4.0 -2.0 -6.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.0" cy="-6.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 -5.4 2.7 -8.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.7" cy="-8.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.9 -4.1 8.7 -6.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.7" cy="-6.3" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-18`}
          className="sakura-flower"
          data-emitter-x="285"
          data-emitter-y="22"
          transform="translate(285 22) rotate(-34) scale(0.473 0.430)"
        >
          <g transform="rotate(0.24)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(68.99)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(144.87)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(219.75)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(289.29)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.2 0.0 7.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.8 4.0 8.4 6.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.4" cy="6.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 4.6 2.3 7.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.3" cy="7.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.5 6.6 -3.3 10.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.3" cy="10.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.8 4.0 -8.4 6.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.4" cy="6.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.3 0.0 -9.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-9.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.4 -2.5 -5.4 -3.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.4" cy="-3.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 -3.8 -1.9 -5.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-1.9" cy="-5.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 -4.6 2.3 -7.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.3" cy="-7.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.8 -2.9 6.2 -4.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.2" cy="-4.5" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-19`}
          className="sakura-flower"
          data-emitter-x="306"
          data-emitter-y="38"
          transform="translate(306 38) rotate(14) scale(0.333 0.318)"
        >
          <g transform="rotate(0.71)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(67.32)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(147.35)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(217.75)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(292.27)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.4 0.0 9.8 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.8" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.0 3.1 6.6 4.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.6" cy="4.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.1 4.8 2.4 7.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.4" cy="7.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.5 6.7 -3.4 10.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.4" cy="10.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.6 2.8 -5.9 4.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.9" cy="4.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.5 0.0 -10.0 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-10.0" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.7 -3.8 -8.1 -5.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.1" cy="-5.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.1 -5.1 -2.6 -7.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.6" cy="-7.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 -6.1 3.1 -9.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.1" cy="-9.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.8 -2.9 6.2 -4.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.2" cy="-4.5" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-20`}
          className="sakura-flower"
          data-emitter-x="325"
          data-emitter-y="58"
          transform="translate(325 58) rotate(27) scale(0.642 0.617)"
        >
          <g transform="rotate(1.75)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(73.58)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(143.35)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(213.41)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(289.13)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.0 0.0 8.8 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.8" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.3 2.5 5.2 3.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.2" cy="3.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 6.3 3.2 9.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.2" cy="9.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 5.6 -2.8 8.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.8" cy="8.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.3 2.4 -5.0 3.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.0" cy="3.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.9 0.0 -6.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.7 -2.9 -6.0 -4.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.0" cy="-4.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.1 -5.0 -2.5 -7.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.5" cy="-7.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 -6.2 3.1 -9.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.1" cy="-9.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.6 -3.8 8.1 -5.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.1" cy="-5.9" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-21`}
          className="sakura-flower"
          data-emitter-x="276"
          data-emitter-y="82"
          transform="translate(276 82) rotate(30) scale(0.484 0.480)"
        >
          <g transform="rotate(4.31)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(67.26)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(145.53)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(214.26)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(284.71)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.1 0.0 6.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.2 3.3 7.1 5.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.1" cy="5.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 4.1 2.0 6.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.0" cy="6.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 6.1 -3.1 9.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.1" cy="9.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.7 3.9 -8.2 6.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.2" cy="6.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.6 0.0 -8.1 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.1" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.8 -4.0 -8.4 -6.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.4" cy="-6.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 -5.8 -2.9 -8.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.9" cy="-8.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 -5.4 2.7 -8.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.7" cy="-8.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.3 -3.5 7.4 -5.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.4" cy="-5.4" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-22`}
          className="sakura-flower"
          data-emitter-x="303"
          data-emitter-y="90"
          transform="translate(303 90) rotate(-18) scale(0.387 0.386)"
        >
          <g transform="rotate(-2.45)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(74.31)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(144.77)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(220.91)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(286.85)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.9 0.0 11.0 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="11.0" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.7 2.8 6.0 4.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.0" cy="4.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.5 6.5 3.3 10.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.3" cy="10.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 5.7 -2.8 8.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.8" cy="8.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.9 3.0 -6.4 4.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.4" cy="4.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.4 0.0 -9.8 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-9.8" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.9 -4.1 -8.7 -6.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.7" cy="-6.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.2 -5.3 -2.6 -8.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.6" cy="-8.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 -6.3 3.1 -9.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.1" cy="-9.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q4.0 -4.2 8.9 -6.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.9" cy="-6.4" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
      </g>
      <g
        id={`${prefix}-sg3-spray-4`}
        className="sakura-spray"
        data-pivot="377 76"
      >
        <path
          d="M377 76 Q364.6 70.2 346 53"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <g transform="translate(361.5 64.5) rotate(-35) scale(0.94)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M377 76 Q372.6 65.2 366 33"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M377 76 Q382.6 69.0 391 48"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(384.0 62.0) rotate(125) scale(0.85)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M377 76 Q389.4 63.2 408 25"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M377 76 Q392.2 73.0 415 64"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(396.0 70.0) rotate(-65) scale(0.90)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M377 76 Q378.6 81.0 381 96"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M377 76 Q359 76 359 58"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="359"
          cy="58"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-1)`}
          transform="rotate(10 359 58)"
        />
        <path
          d="M377 76 Q406 76 406 62"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="406"
          cy="62"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-3)`}
          transform="rotate(27 406 62)"
        />
        <g
          id={`${prefix}-sg3-flower-23`}
          className="sakura-flower"
          data-emitter-x="346"
          data-emitter-y="53"
          transform="translate(346 53) rotate(-13) scale(0.519 0.457)"
        >
          <g transform="rotate(-4.11)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(68.76)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(141.64)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(214.10)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(287.54)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.5 0.0 7.8 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.8" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.7 3.9 8.2 6.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.2" cy="6.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.8 3.7 1.9 5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="1.9" cy="5.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 4.6 -2.3 7.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.3" cy="7.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.3 2.5 -5.2 3.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.2" cy="3.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.9 0.0 -10.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-10.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.2 -3.4 -7.2 -5.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.2" cy="-5.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 -4.5 -2.3 -7.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.3" cy="-7.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.8 -3.8 1.9 -5.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="1.9" cy="-5.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.8 -4.0 8.4 -6.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.4" cy="-6.1" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-24`}
          className="sakura-flower"
          data-emitter-x="366"
          data-emitter-y="33"
          transform="translate(366 33) rotate(-9) scale(0.484 0.493)"
        >
          <g transform="rotate(-2.84)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(73.11)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(140.96)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(219.28)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(285.80)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.3 0.0 9.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.6 2.8 5.9 4.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.9" cy="4.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.1 4.7 2.4 7.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.4" cy="7.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 5.6 -2.8 8.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.8" cy="8.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.7 2.8 -6.0 4.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.0" cy="4.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.5 0.0 -10.1 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-10.1" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.5 -3.7 -7.8 -5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.8" cy="-5.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 -5.6 -2.8 -8.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.8" cy="-8.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 -3.8 1.9 -5.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="1.9" cy="-5.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.7 -2.9 6.1 -4.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.1" cy="-4.4" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-25`}
          className="sakura-flower"
          data-emitter-x="391"
          data-emitter-y="48"
          transform="translate(391 48) rotate(19) scale(0.389 0.332)"
        >
          <g transform="rotate(-4.38)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(70.16)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(143.04)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(216.92)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(290.72)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.5 0.0 9.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.5 3.7 7.8 5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.8" cy="5.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 6.2 3.1 9.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.1" cy="9.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.1 4.9 -2.5 7.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.5" cy="7.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.5 2.6 -5.6 4.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.6" cy="4.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.2 0.0 -7.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.7 -3.9 -8.2 -5.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.2" cy="-5.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 -4.1 -2.0 -6.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.0" cy="-6.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 -6.1 3.0 -9.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.0" cy="-9.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.3 -2.4 5.0 -3.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.0" cy="-3.7" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-26`}
          className="sakura-flower"
          data-emitter-x="408"
          data-emitter-y="25"
          transform="translate(408 25) rotate(12) scale(0.483 0.491)"
        >
          <g transform="rotate(2.12)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(68.22)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(139.44)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(218.76)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(290.14)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.2 0.0 9.3 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.3" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.9 4.1 8.7 6.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.7" cy="6.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 4.6 2.3 7.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.3" cy="7.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.5 6.7 -3.4 10.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.4" cy="10.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.6 3.8 -8.0 5.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.0" cy="5.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.8 0.0 -6.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.7 -2.8 -6.0 -4.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.0" cy="-4.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 -4.1 -2.0 -6.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.0" cy="-6.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.1 -4.7 2.4 -7.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.4" cy="-7.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.2 -3.4 7.2 -5.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.2" cy="-5.2" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-27`}
          className="sakura-flower"
          data-emitter-x="415"
          data-emitter-y="64"
          transform="translate(415 64) rotate(22) scale(0.560 0.502)"
        >
          <g transform="rotate(0.02)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(72.01)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(144.03)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(214.80)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(286.02)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.8 0.0 10.6 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="10.6" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.7 2.9 6.1 4.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.1" cy="4.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 4.1 2.1 6.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.1" cy="6.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 4.4 -2.2 6.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.2" cy="6.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.8 3.0 -6.3 4.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.3" cy="4.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.8 0.0 -8.4 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.4" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.0 -3.1 -6.6 -4.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.6" cy="-4.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 -5.6 -2.8 -8.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.8" cy="-8.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 -5.9 3.0 -9.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.0" cy="-9.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.2 -2.3 4.9 -3.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="4.9" cy="-3.6" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-28`}
          className="sakura-flower"
          data-emitter-x="381"
          data-emitter-y="96"
          transform="translate(381 96) rotate(21) scale(0.283 0.250)"
        >
          <g transform="rotate(-1.48)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(71.31)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(141.94)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(215.87)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(290.32)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.0 0.0 8.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.9 3.1 6.5 4.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.5" cy="4.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 6.2 3.1 9.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.1" cy="9.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.2 5.5 -2.8 8.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.8" cy="8.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.4 2.5 -5.3 3.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.3" cy="3.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.1 0.0 -6.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.1 -3.2 -6.9 -5.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.9" cy="-5.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.5 -6.5 -3.2 -10.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.2" cy="-10.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 -5.7 2.8 -8.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.8" cy="-8.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.6 -2.7 5.7 -4.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.7" cy="-4.2" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
      </g>
      <g
        id={`${prefix}-sg3-spray-5`}
        className="sakura-spray"
        data-pivot="472 54"
      >
        <path
          d="M472 54 Q460.4 48.0 443 30"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <g transform="translate(457.5 42.0) rotate(-65) scale(0.88)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M472 54 Q470.0 45.0 467 18"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M472 54 Q479.2 49.5 490 36"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(481.0 45.0) rotate(35) scale(0.81)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M472 54 Q486.4 46.0 508 22"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M472 54 Q492.4 52.8 523 49"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(497.5 51.5) rotate(-65) scale(0.94)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M472 54 Q478.4 58.5 488 72"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M472 54 Q459 54 459 35"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="459"
          cy="35"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-2)`}
          transform="rotate(10 459 35)"
        />
        <path
          d="M472 54 Q443 54 443 30"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="443"
          cy="30"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-2)`}
          transform="rotate(-38 443 30)"
        />
        <g
          id={`${prefix}-sg3-flower-29`}
          className="sakura-flower"
          data-emitter-x="443"
          data-emitter-y="30"
          transform="translate(443 30) rotate(-23) scale(0.488 0.420)"
        >
          <g transform="rotate(0.26)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(76.30)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(145.02)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(216.18)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(289.26)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q2.9 0.0 6.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.2 2.3 4.9 3.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="4.9" cy="3.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 5.5 2.8 8.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.8" cy="8.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.1 5.0 -2.5 7.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.5" cy="7.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.5 2.7 -5.6 4.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.6" cy="4.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.6 0.0 -10.1 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-10.1" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.3 -2.4 -5.1 -3.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.1" cy="-3.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 -5.8 -2.9 -9.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.9" cy="-9.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 -4.6 2.3 -7.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.3" cy="-7.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.3 -2.4 5.1 -3.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.1" cy="-3.7" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-30`}
          className="sakura-flower"
          data-emitter-x="467"
          data-emitter-y="18"
          transform="translate(467 18) rotate(-17) scale(0.379 0.315)"
        >
          <g transform="rotate(2.97)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(68.64)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(139.84)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(215.59)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(289.21)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q2.8 0.0 6.1 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.1" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.2 3.3 7.1 5.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.1" cy="5.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 4.2 2.1 6.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.1" cy="6.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 4.6 -2.3 7.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.3" cy="7.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.5 2.6 -5.6 4.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.6" cy="4.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.9 0.0 -8.6 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.6" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.8 -2.9 -6.2 -4.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.2" cy="-4.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 -4.0 -2.0 -6.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.0" cy="-6.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 -6.2 3.1 -9.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.1" cy="-9.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.7 -3.9 8.3 -6.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.3" cy="-6.0" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-31`}
          className="sakura-flower"
          data-emitter-x="490"
          data-emitter-y="36"
          transform="translate(490 36) rotate(33) scale(0.421 0.405)"
        >
          <g transform="rotate(1.65)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(70.82)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(148.96)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(213.76)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(285.28)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.8 0.0 10.6 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="10.6" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.9 3.1 6.5 4.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.5" cy="4.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.1 4.9 2.5 7.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.5" cy="7.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 4.6 -2.3 7.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.3" cy="7.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.4 2.5 -5.2 3.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.2" cy="3.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.0 0.0 -6.6 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.6" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.1 -3.2 -6.8 -4.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.8" cy="-4.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 -3.8 -1.9 -5.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-1.9" cy="-5.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 -5.1 2.6 -7.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.6" cy="-7.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q4.0 -4.2 8.8 -6.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.8" cy="-6.4" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-32`}
          className="sakura-flower"
          data-emitter-x="508"
          data-emitter-y="22"
          transform="translate(508 22) rotate(23) scale(0.637 0.661)"
        >
          <g transform="rotate(0.61)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(70.67)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(144.44)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(212.88)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(284.57)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.0 0.0 8.8 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.8" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.4 3.5 7.5 5.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.5" cy="5.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 6.4 3.2 9.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.2" cy="9.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 3.8 -1.9 5.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-1.9" cy="5.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.8 3.0 -6.3 4.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.3" cy="4.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 0.0 -7.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.2 -3.4 -7.2 -5.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.2" cy="-5.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.5 -6.6 -3.3 -10.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.3" cy="-10.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 -5.5 2.8 -8.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.8" cy="-8.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.2 -2.3 4.9 -3.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="4.9" cy="-3.6" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-33`}
          className="sakura-flower"
          data-emitter-x="523"
          data-emitter-y="49"
          transform="translate(523 49) rotate(19) scale(0.541 0.488)"
        >
          <g transform="rotate(-4.85)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(75.85)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(147.39)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(211.21)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(288.58)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.7 0.0 8.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.1 3.2 6.8 4.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.8" cy="4.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 6.4 3.2 9.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.2" cy="9.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 4.3 -2.2 6.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.2" cy="6.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.7 2.8 -6.0 4.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.0" cy="4.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.6 0.0 -10.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-10.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.6 -2.8 -5.9 -4.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.9" cy="-4.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 -6.1 -3.0 -9.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.0" cy="-9.3" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-4`} />
          <use href={`#${prefix}-sg4-detail-5`} />
          <path
            d="M0 0 Q2.6 -2.7 5.7 -4.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.7" cy="-4.1" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-34`}
          className="sakura-flower"
          data-emitter-x="488"
          data-emitter-y="72"
          transform="translate(488 72) rotate(31) scale(0.385 0.325)"
        >
          <g transform="rotate(-2.07)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(75.40)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(142.22)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(218.66)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(287.99)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.3 0.0 7.3 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.3" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.0 3.2 6.7 4.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.7" cy="4.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 6.3 3.2 9.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.2" cy="9.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 5.6 -2.8 8.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.8" cy="8.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.7 2.8 -5.9 4.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.9" cy="4.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 0.0 -7.7 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.7" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.5 -3.7 -7.8 -5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.8" cy="-5.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.5 -6.5 -3.2 -10.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.2" cy="-10.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 -4.7 2.3 -7.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.3" cy="-7.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.0 -3.1 6.6 -4.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.6" cy="-4.8" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
      </g>
      <g
        id={`${prefix}-sg3-spray-6`}
        className="sakura-spray"
        data-pivot="570 59"
      >
        <path
          d="M570 59 Q560.0 53.8 545 38"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <g transform="translate(557.5 48.5) rotate(-35) scale(1.00)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M570 59 Q569.6 50.2 569 24"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M570 59 Q579.2 54.2 593 40"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(581.5 49.5) rotate(125) scale(0.75)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M570 59 Q587.6 58.8 614 58"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M570 59 Q564.8 65.0 557 83"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(563.5 71.0) rotate(-35) scale(1.01)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M570 59 Q575.6 67.0 584 91"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M570 59 Q599 59 599 72"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="599"
          cy="72"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-3)`}
          transform="rotate(-34 599 72)"
        />
        <path
          d="M570 59 Q554 59 554 81"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="554"
          cy="81"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-3)`}
          transform="rotate(-17 554 81)"
        />
        <g
          id={`${prefix}-sg3-flower-35`}
          className="sakura-flower"
          data-emitter-x="545"
          data-emitter-y="38"
          transform="translate(545 38) rotate(22) scale(0.527 0.483)"
        >
          <g transform="rotate(-1.26)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(70.70)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(146.01)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(219.08)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(289.64)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.5 0.0 9.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.9 3.0 6.4 4.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.4" cy="4.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 5.6 2.8 8.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.8" cy="8.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.2 5.3 -2.7 8.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.7" cy="8.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.1 3.2 -6.9 5.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.9" cy="5.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.1 0.0 -9.1 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-9.1" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.1 -3.2 -6.8 -4.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.8" cy="-4.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 -3.9 -2.0 -6.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.0" cy="-6.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 -5.3 2.6 -8.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.6" cy="-8.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.2 -3.3 7.0 -5.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.0" cy="-5.1" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-36`}
          className="sakura-flower"
          data-emitter-x="569"
          data-emitter-y="24"
          transform="translate(569 24) rotate(-35) scale(0.246 0.205)"
        >
          <g transform="rotate(4.71)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(67.98)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(139.98)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(219.26)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(285.55)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.2 0.0 9.4 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.4" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.5 3.7 7.8 5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.8" cy="5.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.5 6.5 3.2 9.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.2" cy="9.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.1 4.8 -2.4 7.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.4" cy="7.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.1 3.2 -6.9 5.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.9" cy="5.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.4 0.0 -9.7 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-9.7" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.5 -3.7 -7.9 -5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.9" cy="-5.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 -6.3 -3.1 -9.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.1" cy="-9.6" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-4`} />
          <use href={`#${prefix}-sg4-detail-5`} />
          <path
            d="M0 0 Q3.4 -3.6 7.6 -5.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.6" cy="-5.5" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-37`}
          className="sakura-flower"
          data-emitter-x="593"
          data-emitter-y="40"
          transform="translate(593 40) rotate(17) scale(0.494 0.442)"
        >
          <g transform="rotate(-2.72)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(74.68)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(139.88)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(216.32)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(291.94)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.6 0.0 8.0 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.0" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.7 3.9 8.2 6.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.2" cy="6.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 5.7 2.9 8.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.9" cy="8.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.2 5.2 -2.6 8.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.6" cy="8.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 3.6 -7.7 5.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.7" cy="5.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.7 0.0 -10.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-10.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.5 -2.6 -5.4 -4.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.4" cy="-4.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 -4.5 -2.3 -7.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.3" cy="-7.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 -4.7 2.3 -7.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.3" cy="-7.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.7 -3.9 8.3 -6.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.3" cy="-6.0" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-38`}
          className="sakura-flower"
          data-emitter-x="614"
          data-emitter-y="58"
          transform="translate(614 58) rotate(-1) scale(0.617 0.555)"
        >
          <g transform="rotate(2.80)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(69.00)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(144.62)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(219.48)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(286.14)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.4 0.0 7.6 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.6" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.3 2.4 5.1 3.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.1" cy="3.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 5.7 2.9 8.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.9" cy="8.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.8 3.8 -1.9 5.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-1.9" cy="5.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.8 4.0 -8.5 6.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.5" cy="6.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.9 0.0 -10.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-10.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.6 -3.8 -8.1 -5.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.1" cy="-5.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 -4.3 -2.2 -6.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.2" cy="-6.7" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-4`} />
          <use href={`#${prefix}-sg4-detail-5`} />
          <path
            d="M0 0 Q3.5 -3.7 7.7 -5.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.7" cy="-5.6" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-39`}
          className="sakura-flower"
          data-emitter-x="557"
          data-emitter-y="83"
          transform="translate(557 83) rotate(-10) scale(0.539 0.502)"
        >
          <g transform="rotate(1.11)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(75.79)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(148.31)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(217.80)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(284.69)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.8 0.0 8.4 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.4" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.5 3.7 7.9 5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.9" cy="5.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.5 6.6 3.3 10.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.3" cy="10.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 5.9 -3.0 9.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.0" cy="9.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.1 3.3 -6.9 5.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.9" cy="5.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.7 0.0 -6.1 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.1" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.0 -3.2 -6.7 -4.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.7" cy="-4.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.2 -5.2 -2.6 -8.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.6" cy="-8.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 -5.4 2.7 -8.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.7" cy="-8.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.2 -3.3 7.1 -5.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.1" cy="-5.1" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-40`}
          className="sakura-flower"
          data-emitter-x="584"
          data-emitter-y="91"
          transform="translate(584 91) rotate(18) scale(0.392 0.359)"
        >
          <g transform="rotate(3.85)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(70.47)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(146.24)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(215.45)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(283.43)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.6 0.0 7.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.3 2.4 5.1 3.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.1" cy="3.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 4.5 2.2 6.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.2" cy="6.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 6.2 -3.1 9.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.1" cy="9.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.9 3.1 -6.5 4.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.5" cy="4.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.3 0.0 -9.6 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-9.6" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.5 -3.7 -7.8 -5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.8" cy="-5.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 -5.7 -2.9 -8.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.9" cy="-8.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 -4.3 2.1 -6.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.1" cy="-6.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.6 -2.8 5.8 -4.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.8" cy="-4.2" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
      </g>
      <g
        id={`${prefix}-sg3-spray-7`}
        className="sakura-spray"
        data-pivot="665 77"
      >
        <path
          d="M665 77 Q653.0 71.2 635 54"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <g transform="translate(650.0 65.5) rotate(125) scale(0.99)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M665 77 Q659.4 66.0 651 33"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M665 77 Q670.2 69.8 678 48"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(671.5 62.5) rotate(65) scale(0.84)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M665 77 Q678.6 65.0 699 29"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M665 77 Q681.8 74.0 707 65"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(686.0 71.0) rotate(-35) scale(0.96)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M665 77 Q669.8 81.8 677 96"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M665 77 Q696 77 696 101"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="696"
          cy="101"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-3)`}
          transform="rotate(-34 696 101)"
        />
        <path
          d="M665 77 Q649 77 649 54"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="649"
          cy="54"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-3)`}
          transform="rotate(-14 649 54)"
        />
        <g
          id={`${prefix}-sg3-flower-41`}
          className="sakura-flower"
          data-emitter-x="635"
          data-emitter-y="54"
          transform="translate(635 54) rotate(-9) scale(0.626 0.647)"
        >
          <g transform="rotate(1.34)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(70.29)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(142.98)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(216.73)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(287.95)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.3 0.0 7.4 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.4" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.8 2.9 6.2 4.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.2" cy="4.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 5.4 2.7 8.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.7" cy="8.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.2 5.5 -2.7 8.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.7" cy="8.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 3.6 -7.6 5.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.6" cy="5.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.2 0.0 -9.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-9.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.1 -3.3 -7.0 -5.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.0" cy="-5.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.5 -6.7 -3.4 -10.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.4" cy="-10.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 -6.0 3.0 -9.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.0" cy="-9.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.1 -3.3 6.9 -5.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.9" cy="-5.0" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-42`}
          className="sakura-flower"
          data-emitter-x="651"
          data-emitter-y="33"
          transform="translate(651 33) rotate(-17) scale(0.359 0.325)"
        >
          <g transform="rotate(0.64)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(75.06)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(148.22)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(213.85)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(292.88)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.4 0.0 7.6 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.6" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.6 2.7 5.7 4.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.7" cy="4.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.1 5.1 2.5 7.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.5" cy="7.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 4.3 -2.2 6.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.2" cy="6.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.3 3.5 -7.4 5.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.4" cy="5.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.0 0.0 -8.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.3 -2.4 -5.2 -3.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.2" cy="-3.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 -5.8 -2.9 -8.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.9" cy="-8.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 -6.0 3.0 -9.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.0" cy="-9.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.5 -2.6 5.6 -4.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.6" cy="-4.1" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-43`}
          className="sakura-flower"
          data-emitter-x="678"
          data-emitter-y="48"
          transform="translate(678 48) rotate(1) scale(0.446 0.455)"
        >
          <g transform="rotate(3.82)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(70.19)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(139.37)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(214.76)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(284.94)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.4 0.0 9.8 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.8" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.2 3.4 7.1 5.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.1" cy="5.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 5.3 2.6 8.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.6" cy="8.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.2 5.5 -2.7 8.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.7" cy="8.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.0 3.2 -6.7 4.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.7" cy="4.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.0 0.0 -8.8 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.8" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.4 -2.6 -5.4 -3.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.4" cy="-3.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 -5.8 -2.9 -9.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.9" cy="-9.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 -3.9 1.9 -6.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="1.9" cy="-6.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.6 -2.8 5.9 -4.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.9" cy="-4.3" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-44`}
          className="sakura-flower"
          data-emitter-x="699"
          data-emitter-y="29"
          transform="translate(699 29) rotate(-23) scale(0.555 0.539)"
        >
          <g transform="rotate(4.72)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(70.81)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(144.88)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(216.11)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(291.07)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.7 0.0 10.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="10.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.5 2.6 5.6 4.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.6" cy="4.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 3.9 1.9 5.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="1.9" cy="5.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.5 6.6 -3.3 10.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.3" cy="10.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.1 3.2 -6.9 5.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.9" cy="5.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.0 0.0 -8.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.0 -3.2 -6.7 -4.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.7" cy="-4.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.1 -5.0 -2.5 -7.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.5" cy="-7.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 -5.3 2.7 -8.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.7" cy="-8.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.4 -3.6 7.5 -5.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.5" cy="-5.5" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-45`}
          className="sakura-flower"
          data-emitter-x="707"
          data-emitter-y="65"
          transform="translate(707 65) rotate(-20) scale(0.456 0.463)"
        >
          <g transform="rotate(3.74)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(68.15)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(139.52)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(220.23)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(284.66)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.2 0.0 7.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.3 2.4 5.0 3.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.0" cy="3.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 5.3 2.6 8.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.6" cy="8.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.5 6.5 -3.3 10.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.3" cy="10.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.6 2.7 -5.8 4.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.8" cy="4.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.1 0.0 -6.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.4 -2.5 -5.2 -3.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.2" cy="-3.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.2 -5.2 -2.6 -8.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.6" cy="-8.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 -6.4 3.2 -9.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.2" cy="-9.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.9 -3.0 6.4 -4.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.4" cy="-4.7" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-46`}
          className="sakura-flower"
          data-emitter-x="677"
          data-emitter-y="96"
          transform="translate(677 96) rotate(12) scale(0.404 0.406)"
        >
          <g transform="rotate(0.53)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(71.23)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(140.45)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(213.16)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(288.37)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.3 0.0 7.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.9 3.1 6.5 4.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.5" cy="4.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 5.3 2.7 8.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.7" cy="8.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.1 4.9 -2.4 7.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.4" cy="7.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.9 3.1 -6.5 4.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.5" cy="4.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.3 0.0 -7.3 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.3" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.0 -3.1 -6.6 -4.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.6" cy="-4.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.8 -3.7 -1.9 -5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-1.9" cy="-5.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 -5.9 3.0 -9.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.0" cy="-9.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.3 -3.4 7.2 -5.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.2" cy="-5.3" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
      </g>
      <g
        id={`${prefix}-sg3-spray-8`}
        className="sakura-spray"
        data-pivot="756 56"
      >
        <path
          d="M756 56 Q744.8 49.8 728 31"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <g transform="translate(742.0 43.5) rotate(125) scale(0.91)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M756 56 Q754.0 46.8 751 19"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M756 56 Q764.0 51.0 776 36"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(766.0 46.0) rotate(-35) scale(0.92)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M756 56 Q773.2 47.8 799 23"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M756 56 Q778.8 54.8 813 51"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(784.5 53.5) rotate(65) scale(1.03)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M756 56 Q763.2 61.2 774 77"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M756 56 Q731 56 731 79"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="731"
          cy="79"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-3)`}
          transform="rotate(0 731 79)"
        />
        <path
          d="M756 56 Q727 56 727 73"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="727"
          cy="73"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-0)`}
          transform="rotate(12 727 73)"
        />
        <g
          id={`${prefix}-sg3-flower-47`}
          className="sakura-flower"
          data-emitter-x="728"
          data-emitter-y="31"
          transform="translate(728 31) rotate(35) scale(0.659 0.660)"
        >
          <g transform="rotate(-2.13)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(73.12)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(148.94)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(220.62)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(290.73)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.8 0.0 8.3 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.3" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.7 2.9 6.1 4.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.1" cy="4.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.5 6.6 3.3 10.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.3" cy="10.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.1 4.9 -2.5 7.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.5" cy="7.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.8 2.9 -6.2 4.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.2" cy="4.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.7 0.0 -10.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-10.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.5 -2.7 -5.6 -4.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.6" cy="-4.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 -4.6 -2.3 -7.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.3" cy="-7.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 -5.6 2.8 -8.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.8" cy="-8.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.7 -3.9 8.2 -6.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.2" cy="-6.0" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-48`}
          className="sakura-flower"
          data-emitter-x="751"
          data-emitter-y="19"
          transform="translate(751 19) rotate(-9) scale(0.293 0.245)"
        >
          <g transform="rotate(0.84)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(75.06)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(147.16)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(219.44)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(290.82)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.4 0.0 7.4 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.4" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.5 3.6 7.7 5.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.7" cy="5.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.1 4.9 2.4 7.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.4" cy="7.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 4.6 -2.3 7.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.3" cy="7.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.2 3.4 -7.1 5.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.1" cy="5.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.5 0.0 -9.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-9.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.4 -2.5 -5.4 -3.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.4" cy="-3.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 -4.6 -2.3 -7.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.3" cy="-7.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.1 -5.1 2.6 -7.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.6" cy="-7.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.6 -2.8 5.9 -4.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.9" cy="-4.3" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-49`}
          className="sakura-flower"
          data-emitter-x="776"
          data-emitter-y="36"
          transform="translate(776 36) rotate(-1) scale(0.292 0.271)"
        >
          <g transform="rotate(-2.98)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(72.53)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(140.87)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(215.79)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(292.39)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.0 0.0 6.6 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.6" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.2 3.4 7.2 5.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.2" cy="5.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 5.4 2.7 8.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.7" cy="8.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 5.8 -2.9 8.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.9" cy="8.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.2 3.4 -7.2 5.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.2" cy="5.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.6 0.0 -8.0 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.0" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.9 -3.1 -6.5 -4.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.5" cy="-4.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 -6.1 -3.0 -9.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.0" cy="-9.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 -5.3 2.7 -8.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.7" cy="-8.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.9 -3.1 6.5 -4.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.5" cy="-4.7" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-50`}
          className="sakura-flower"
          data-emitter-x="799"
          data-emitter-y="23"
          transform="translate(799 23) rotate(35) scale(0.594 0.547)"
        >
          <g transform="rotate(-4.17)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(75.68)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(143.69)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(214.21)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(292.92)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.8 0.0 10.6 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="10.6" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.5 3.6 7.7 5.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.7" cy="5.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 5.5 2.7 8.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.7" cy="8.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 6.1 -3.0 9.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.0" cy="9.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.8 2.9 -6.2 4.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.2" cy="4.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.5 0.0 -7.8 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.8" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.9 -4.1 -8.8 -6.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.8" cy="-6.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 -6.0 -3.0 -9.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.0" cy="-9.3" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-4`} />
          <use href={`#${prefix}-sg4-detail-5`} />
          <path
            d="M0 0 Q3.0 -3.2 6.7 -4.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.7" cy="-4.9" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-51`}
          className="sakura-flower"
          data-emitter-x="813"
          data-emitter-y="51"
          transform="translate(813 51) rotate(-32) scale(0.277 0.237)"
        >
          <g transform="rotate(-2.22)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(71.71)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(139.46)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(215.79)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(287.62)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.0 0.0 6.6 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.6" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.4 2.5 5.3 3.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.3" cy="3.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 6.4 3.2 9.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.2" cy="9.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 6.2 -3.1 9.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.1" cy="9.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.5 2.7 -5.6 4.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.6" cy="4.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 0.0 -7.5 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.5" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.3 -2.4 -5.1 -3.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.1" cy="-3.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 -4.3 -2.1 -6.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.1" cy="-6.6" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-4`} />
          <use href={`#${prefix}-sg4-detail-5`} />
          <path
            d="M0 0 Q2.4 -2.5 5.2 -3.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.2" cy="-3.8" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-52`}
          className="sakura-flower"
          data-emitter-x="774"
          data-emitter-y="77"
          transform="translate(774 77) rotate(20) scale(0.269 0.279)"
        >
          <g transform="rotate(-2.48)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(72.78)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(145.32)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(211.18)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(291.95)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-3)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.9 0.0 11.0 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="11.0" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.8 2.9 6.2 4.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.2" cy="4.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 6.1 3.1 9.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.1" cy="9.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 4.6 -2.3 7.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.3" cy="7.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.6 3.7 -7.9 5.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.9" cy="5.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.1 0.0 -9.1 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-9.1" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.0 -3.1 -6.6 -4.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.6" cy="-4.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.2 -5.4 -2.7 -8.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.7" cy="-8.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.5 -6.8 3.4 -10.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.4" cy="-10.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.3 -3.4 7.2 -5.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.2" cy="-5.3" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
      </g>
      <g
        id={`${prefix}-sg3-spray-9`}
        className="sakura-spray"
        data-pivot="861 60"
      >
        <path
          d="M861 60 Q849.4 55.2 832 41"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <g transform="translate(846.5 50.5) rotate(65) scale(1.02)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M861 60 Q859.4 51.2 857 25"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M861 60 Q868.2 55.2 879 41"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(870.0 50.5) rotate(-35) scale(0.86)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M861 60 Q877.8 53.0 903 32"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M861 60 Q883.4 59.0 917 56"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g transform="translate(889.0 58.0) rotate(125) scale(0.97)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M861 60 Q863.4 65.8 867 83"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M861 60 Q878.2 65.5 904 82"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <g transform="translate(882.5 71.0) rotate(125) scale(1.04)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M861 60 Q888 60 888 38"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="888"
          cy="38"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-2)`}
          transform="rotate(17 888 38)"
        />
        <path
          d="M861 60 Q875 60 875 43"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="875"
          cy="43"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-0)`}
          transform="rotate(28 875 43)"
        />
        <g
          id={`${prefix}-sg3-flower-53`}
          className="sakura-flower"
          data-emitter-x="832"
          data-emitter-y="41"
          transform="translate(832 41) rotate(14) scale(0.533 0.517)"
        >
          <g transform="rotate(-2.94)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(76.24)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(146.19)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(213.75)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(292.52)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.5 0.0 9.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q4.0 4.1 8.8 6.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.8" cy="6.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 4.1 2.1 6.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.1" cy="6.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 4.7 -2.3 7.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.3" cy="7.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 3.6 -7.6 5.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.6" cy="5.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.7 0.0 -8.3 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.3" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.0 -3.1 -6.6 -4.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.6" cy="-4.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 -5.9 -2.9 -9.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.9" cy="-9.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.1 -4.8 2.4 -7.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.4" cy="-7.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.6 -3.8 8.0 -5.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.0" cy="-5.8" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-54`}
          className="sakura-flower"
          data-emitter-x="857"
          data-emitter-y="25"
          transform="translate(857 25) rotate(-27) scale(0.518 0.500)"
        >
          <g transform="rotate(1.07)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(72.92)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(145.04)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(211.46)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(292.68)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.2 0.0 7.1 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.1" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.2 3.4 7.1 5.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.1" cy="5.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 4.0 2.0 6.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.0" cy="6.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 5.8 -2.9 8.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.9" cy="8.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.0 3.2 -6.7 4.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.7" cy="4.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.1 0.0 -9.1 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-9.1" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.2 -3.3 -7.1 -5.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.1" cy="-5.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 -4.3 -2.2 -6.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.2" cy="-6.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.4 -6.3 3.1 -9.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.1" cy="-9.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.5 -3.7 7.8 -5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.8" cy="-5.7" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-55`}
          className="sakura-flower"
          data-emitter-x="879"
          data-emitter-y="41"
          transform="translate(879 41) rotate(16) scale(0.538 0.525)"
        >
          <g transform="rotate(2.68)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(73.73)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(142.31)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(212.42)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(287.12)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.6 0.0 8.0 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.0" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.2 2.3 4.9 3.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="4.9" cy="3.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.8 3.7 1.9 5.7"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="1.9" cy="5.7" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 5.9 -2.9 9.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.9" cy="9.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 3.6 -7.7 5.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.7" cy="5.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.2 0.0 -9.3 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-9.3" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.2 -2.3 -5.0 -3.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.0" cy="-3.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.2 -5.2 -2.6 -8.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.6" cy="-8.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 -5.9 3.0 -9.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.0" cy="-9.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.6 -2.7 5.7 -4.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.7" cy="-4.2" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-56`}
          className="sakura-flower"
          data-emitter-x="903"
          data-emitter-y="32"
          transform="translate(903 32) rotate(-11) scale(0.525 0.470)"
        >
          <g transform="rotate(4.00)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(70.51)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(140.53)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(220.85)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(291.91)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.2 0.0 7.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.1 3.3 7.0 5.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.0" cy="5.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.5 6.5 3.2 9.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.2" cy="9.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 4.2 -2.1 6.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.1" cy="6.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.3 3.4 -7.3 5.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.3" cy="5.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.7 0.0 -8.3 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.3" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.6 -2.7 -5.8 -4.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.8" cy="-4.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.5 -6.7 -3.3 -10.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.3" cy="-10.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 -4.5 2.3 -6.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.3" cy="-6.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.7 -3.9 8.3 -6.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.3" cy="-6.0" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-57`}
          className="sakura-flower"
          data-emitter-x="917"
          data-emitter-y="56"
          transform="translate(917 56) rotate(7) scale(0.421 0.386)"
        >
          <g transform="rotate(4.75)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(69.21)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(144.61)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(215.07)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(291.86)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.1 0.0 6.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.8 4.0 8.5 6.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.5" cy="6.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 5.4 2.7 8.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.7" cy="8.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 3.8 -1.9 5.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-1.9" cy="5.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.8 3.0 -6.3 4.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.3" cy="4.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.8 0.0 -8.4 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.4" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 -3.5 -7.5 -5.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.5" cy="-5.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 -6.4 -3.2 -9.8"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.2" cy="-9.8" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 -4.1 2.1 -6.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.1" cy="-6.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.6 -2.8 5.8 -4.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.8" cy="-4.2" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-58`}
          className="sakura-flower"
          data-emitter-x="867"
          data-emitter-y="83"
          transform="translate(867 83) rotate(-33) scale(0.400 0.353)"
        >
          <g transform="rotate(0.18)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(74.01)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(148.10)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(218.75)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(290.42)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.8 0.0 8.4 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.4" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.2 3.4 7.2 5.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.2" cy="5.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.2 5.3 2.7 8.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.7" cy="8.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 4.2 -2.1 6.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.1" cy="6.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.9 4.1 -8.6 6.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.6" cy="6.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.3 0.0 -7.3 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.3" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.4 -3.6 -7.6 -5.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.6" cy="-5.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 -4.2 -2.1 -6.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.1" cy="-6.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 -5.8 2.9 -8.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.9" cy="-8.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.7 -2.9 6.1 -4.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.1" cy="-4.4" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-59`}
          className="sakura-flower"
          data-emitter-x="904"
          data-emitter-y="82"
          transform="translate(904 82) rotate(-13) scale(0.543 0.474)"
        >
          <g transform="rotate(1.52)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(72.10)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(139.05)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(211.71)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(286.15)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-0)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q3.5 0.0 7.8 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.8" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.6 2.7 5.8 4.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.8" cy="4.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 4.2 2.1 6.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.1" cy="6.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 4.3 -2.1 6.6"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.1" cy="6.6" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.0 4.2 -8.8 6.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.8" cy="6.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.4 0.0 -9.7 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-9.7" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.9 -4.1 -8.6 -6.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-8.6" cy="-6.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 -4.2 -2.1 -6.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.1" cy="-6.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.1 -4.9 2.5 -7.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.5" cy="-7.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.5 -2.6 5.5 -4.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="5.5" cy="-4.0" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
      </g>
      <g
        id={`${prefix}-sg3-spray-10`}
        className="sakura-spray"
        data-pivot="942 65"
      >
        <path
          d="M942 65 Q940.0 58.8 937 40"
          fill="none"
          stroke="#795048"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <g transform="translate(939.5 52.5) rotate(65) scale(0.91)">
          <use href={`#${prefix}-sg4-detail-0`} />
          <use href={`#${prefix}-sg4-detail-1`} />
        </g>
        <path
          d="M942 65 Q945.2 70.8 950 88"
          fill="none"
          stroke="#795048"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M942 65 Q960 65 960 48"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="960"
          cy="48"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-2)`}
          transform="rotate(26 960 48)"
        />
        <path
          d="M942 65 Q918 65 918 45"
          stroke="#825a4b"
          strokeWidth=".9"
          fill="none"
        />
        <ellipse
          cx="918"
          cy="45"
          rx="3"
          ry="5.1"
          fill={`url(#${prefix}-sg3-pink-3)`}
          transform="rotate(0 918 45)"
        />
        <g
          id={`${prefix}-sg3-flower-60`}
          className="sakura-flower"
          data-emitter-x="937"
          data-emitter-y="40"
          transform="translate(937 40) rotate(-15) scale(0.629 0.532)"
        >
          <g transform="rotate(0.72)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(75.72)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(144.29)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(213.08)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(290.46)">
            <path
              className="sakura-petal"
              d="M0 2 C-7 -4 -13 -14 -10 -21 C-8 -27 -3 -28 0 -24 C4 -29 10 -25 11 -19 C13 -11 6 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-2)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.0 0.0 8.9 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="8.9" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.3 3.4 7.2 5.3"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.2" cy="5.3" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.0 4.6 2.3 7.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.3" cy="7.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-0.9 3.9 -2.0 6.1"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.0" cy="6.1" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.6 2.7 -5.8 4.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-5.8" cy="4.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-4.8 0.0 -10.7 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-10.7" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.3 -3.5 -7.4 -5.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-7.4" cy="-5.4" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.3 -6.0 -3.0 -9.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.0" cy="-9.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 -5.8 2.9 -8.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="2.9" cy="-8.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q2.8 -2.9 6.1 -4.4"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.1" cy="-4.4" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
        <g
          id={`${prefix}-sg3-flower-61`}
          className="sakura-flower"
          data-emitter-x="950"
          data-emitter-y="88"
          transform="translate(950 88) rotate(-30) scale(0.267 0.256)"
        >
          <g transform="rotate(-1.73)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(72.07)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(147.58)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(213.41)">
            <path
              className="sakura-petal"
              d="M0 2 C-8 -5 -12 -15 -9 -22 Q-5 -29 0 -24 Q6 -30 11 -21 C13 -12 7 -4 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <g transform="rotate(284.01)">
            <path
              className="sakura-petal"
              d="M0 2 C-5 -4 -14 -12 -11 -19 C-10 -26 -4 -29 -1 -24 C3 -29 9 -26 11 -20 C14 -12 5 -3 0 2Z"
              fill={`url(#${prefix}-sg3-pink-1)`}
              stroke="#b66d76"
              strokeOpacity=".25"
              strokeWidth=".55"
            />
            <use href={`#${prefix}-sg4-detail-2`} />
          </g>
          <path
            d="M0 0 Q4.1 0.0 9.2 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="9.2" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.1 3.3 6.9 5.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="6.9" cy="5.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q1.3 6.0 3.0 9.2"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="3.0" cy="9.2" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.4 6.4 -3.2 9.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-3.2" cy="9.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-3.0 3.2 -6.7 4.9"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.7" cy="4.9" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.9 0.0 -6.4 0.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.4" cy="0.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-2.8 -2.9 -6.2 -4.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-6.2" cy="-4.5" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q-1.0 -4.5 -2.3 -7.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="-2.3" cy="-7.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q0.9 -3.9 1.9 -6.0"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="1.9" cy="-6.0" r="1.15" fill="#d5a45e" />
          <path
            d="M0 0 Q3.4 -3.6 7.5 -5.5"
            stroke="#f9e5b3"
            strokeWidth=".75"
            fill="none"
          />
          <circle cx="7.5" cy="-5.5" r="1.15" fill="#d5a45e" />
          <use href={`#${prefix}-sg4-detail-3`} />
        </g>
      </g>
      <g
        id={`${prefix}-sg3-lantern-0`}
        className="sakura-lantern-anchor"
        data-pivot="77 75"
        transform="translate(77 75)"
      >
        {/* Περιστρέφω το φανάρι γύρω από το τοπικό σημείο ανάρτησης. */}
        <g className="sakura-lantern-swing">
          <path
            d="M0 0 Q2 6.0 0 12"
            stroke="#876455"
            strokeWidth="1"
            fill="none"
          />
          <g className="lantern-body" transform="translate(0 12)">
            <ellipse
              className="lantern-halo"
              cy="11.0"
              rx="35.1"
              ry="29.700000000000003"
              fill={`url(#${prefix}-sg3-halo)`}
            />
            <path
              className="lantern-paper"
              d="M-6.890000000000001 0 C-15.34 4.18 -15.34 17.16 -6.890000000000001 22 L6.890000000000001 22 C15.34 17.16 15.34 4.18 6.890000000000001 0Z"
              fill={`url(#${prefix}-sg3-paper)`}
              stroke="#86513e"
              strokeWidth=".8"
            />
            <path
              d="M-10.89 3.96 Q0 6.66 10.89 3.96"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-12.50 7.70 Q0 10.40 12.50 7.70"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-12.99 11.44 Q0 14.14 12.99 11.44"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-12.21 15.18 Q0 17.88 12.21 15.18"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-10.52 18.70 Q0 21.40 10.52 18.70"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-2.9 1 Q-10.5 11.0 -2.9 21"
              stroke="#fff0c4"
              strokeWidth=".5"
              opacity=".65"
              fill="none"
            />
            <path
              d="M0.0 1 Q0.0 11.0 0.0 21"
              stroke="#fff0c4"
              strokeWidth=".5"
              opacity=".65"
              fill="none"
            />
            <path
              d="M2.9 1 Q10.5 11.0 2.9 21"
              stroke="#fff0c4"
              strokeWidth=".5"
              opacity=".65"
              fill="none"
            />
            <rect
              x="-8.450000000000001"
              y="-2"
              width="16.900000000000002"
              height="3.5"
              rx="1"
              fill="#59423b"
            />
            <rect
              x="-8.450000000000001"
              y="21"
              width="16.900000000000002"
              height="3.5"
              rx="1"
              fill="#59423b"
            />
            <path
              d="M0 24 v7 m-2 0 l-1 5 m3 -5 v6 m2 -6 l1 5"
              stroke="#9f6748"
              strokeWidth=".85"
              fill="none"
            />
          </g>
        </g>
      </g>
      <g
        id={`${prefix}-sg3-lantern-1`}
        className="sakura-lantern-anchor"
        data-pivot="252 55"
        transform="translate(252 55)"
      >
        <g className="sakura-lantern-swing">
          <path
            d="M0 0 Q2 29.0 0 58"
            stroke="#876455"
            strokeWidth="1"
            fill="none"
          />
          <g className="lantern-body" transform="translate(0 58)">
            <ellipse
              className="lantern-halo"
              cy="14.5"
              rx="45.900000000000006"
              ry="39.150000000000006"
              fill={`url(#${prefix}-sg3-halo)`}
            />
            <path
              className="lantern-paper"
              d="M-9.01 0 C-20.06 5.51 -20.06 22.62 -9.01 29 L9.01 29 C20.06 22.62 20.06 5.51 9.01 0Z"
              fill={`url(#${prefix}-sg3-paper)`}
              stroke="#86513e"
              strokeWidth=".8"
            />
            <path
              d="M-14.24 5.22 Q0 7.92 14.24 5.22"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-16.35 10.15 Q0 12.85 16.35 10.15"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-16.99 15.08 Q0 17.78 16.99 15.08"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-15.97 20.01 Q0 22.71 15.97 20.01"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-13.75 24.65 Q0 27.35 13.75 24.65"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-3.8 1 Q-13.8 14.5 -3.8 28"
              stroke="#fff0c4"
              strokeWidth=".5"
              opacity=".65"
              fill="none"
            />
            <path
              d="M0.0 1 Q0.0 14.5 0.0 28"
              stroke="#fff0c4"
              strokeWidth=".5"
              opacity=".65"
              fill="none"
            />
            <path
              d="M3.8 1 Q13.8 14.5 3.8 28"
              stroke="#fff0c4"
              strokeWidth=".5"
              opacity=".65"
              fill="none"
            />
            <rect
              x="-11.05"
              y="-2"
              width="22.1"
              height="3.5"
              rx="1"
              fill="#59423b"
            />
            <rect
              x="-11.05"
              y="28"
              width="22.1"
              height="3.5"
              rx="1"
              fill="#59423b"
            />
            <path
              d="M0 31 v7 m-2 0 l-1 5 m3 -5 v6 m2 -6 l1 5"
              stroke="#9f6748"
              strokeWidth=".85"
              fill="none"
            />
          </g>
        </g>
      </g>
      <g
        id={`${prefix}-sg3-lantern-2`}
        className="sakura-lantern-anchor"
        data-pivot="530 48"
        transform="translate(530 48)"
      >
        <g className="sakura-lantern-swing">
          <path
            d="M0 0 Q2 12.5 0 25"
            stroke="#876455"
            strokeWidth="1"
            fill="none"
          />
          <g className="lantern-body" transform="translate(0 25)">
            <ellipse
              className="lantern-halo"
              cy="12.0"
              rx="32.400000000000006"
              ry="32.400000000000006"
              fill={`url(#${prefix}-sg3-halo)`}
            />
            <path
              className="lantern-paper"
              d="M-6.36 0 C-14.16 4.5600000000000005 -14.16 18.72 -6.36 24 L6.36 24 C14.16 18.72 14.16 4.5600000000000005 6.36 0Z"
              fill={`url(#${prefix}-sg3-paper)`}
              stroke="#86513e"
              strokeWidth=".8"
            />
            <path
              d="M-10.05 4.32 Q0 7.02 10.05 4.32"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-11.54 8.40 Q0 11.10 11.54 8.40"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-11.99 12.48 Q0 15.18 11.99 12.48"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-11.27 16.56 Q0 19.26 11.27 16.56"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-9.71 20.40 Q0 23.10 9.71 20.40"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-2.7 1 Q-9.7 12.0 -2.7 23"
              stroke="#fff0c4"
              strokeWidth=".5"
              opacity=".65"
              fill="none"
            />
            <path
              d="M0.0 1 Q0.0 12.0 0.0 23"
              stroke="#fff0c4"
              strokeWidth=".5"
              opacity=".65"
              fill="none"
            />
            <path
              d="M2.7 1 Q9.7 12.0 2.7 23"
              stroke="#fff0c4"
              strokeWidth=".5"
              opacity=".65"
              fill="none"
            />
            <rect
              x="-7.800000000000001"
              y="-2"
              width="15.600000000000001"
              height="3.5"
              rx="1"
              fill="#59423b"
            />
            <rect
              x="-7.800000000000001"
              y="23"
              width="15.600000000000001"
              height="3.5"
              rx="1"
              fill="#59423b"
            />
            <path
              d="M0 26 v7 m-2 0 l-1 5 m3 -5 v6 m2 -6 l1 5"
              stroke="#9f6748"
              strokeWidth=".85"
              fill="none"
            />
          </g>
        </g>
      </g>
      <g
        id={`${prefix}-sg3-lantern-3`}
        className="sakura-lantern-anchor"
        data-pivot="817 50"
        transform="translate(817 50)"
      >
        <g className="sakura-lantern-swing">
          <path
            d="M0 0 Q2 24.0 0 48"
            stroke="#876455"
            strokeWidth="1"
            fill="none"
          />
          <g className="lantern-body" transform="translate(0 48)">
            <ellipse
              className="lantern-halo"
              cy="14.5"
              rx="48.6"
              ry="39.150000000000006"
              fill={`url(#${prefix}-sg3-halo)`}
            />
            <path
              className="lantern-paper"
              d="M-9.540000000000001 0 C-21.24 5.51 -21.24 22.62 -9.540000000000001 29 L9.540000000000001 29 C21.24 22.62 21.24 5.51 9.540000000000001 0Z"
              fill={`url(#${prefix}-sg3-paper)`}
              stroke="#86513e"
              strokeWidth=".8"
            />
            <path
              d="M-15.08 5.22 Q0 7.92 15.08 5.22"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-17.31 10.15 Q0 12.85 17.31 10.15"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-17.99 15.08 Q0 17.78 17.99 15.08"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-16.91 20.01 Q0 22.71 16.91 20.01"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-14.56 24.65 Q0 27.35 14.56 24.65"
              fill="none"
              stroke="#885643"
              strokeWidth=".65"
              opacity=".66"
            />
            <path
              d="M-4.0 1 Q-14.6 14.5 -4.0 28"
              stroke="#fff0c4"
              strokeWidth=".5"
              opacity=".65"
              fill="none"
            />
            <path
              d="M0.0 1 Q0.0 14.5 0.0 28"
              stroke="#fff0c4"
              strokeWidth=".5"
              opacity=".65"
              fill="none"
            />
            <path
              d="M4.0 1 Q14.6 14.5 4.0 28"
              stroke="#fff0c4"
              strokeWidth=".5"
              opacity=".65"
              fill="none"
            />
            <rect
              x="-11.700000000000001"
              y="-2"
              width="23.400000000000002"
              height="3.5"
              rx="1"
              fill="#59423b"
            />
            <rect
              x="-11.700000000000001"
              y="28"
              width="23.400000000000002"
              height="3.5"
              rx="1"
              fill="#59423b"
            />
            <path
              d="M0 31 v7 m-2 0 l-1 5 m3 -5 v6 m2 -6 l1 5"
              stroke="#9f6748"
              strokeWidth=".85"
              fill="none"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
