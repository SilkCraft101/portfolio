import { test } from "node:test";
import assert from "node:assert/strict";
import { getYouTubeVideoId } from "../lib/youtube.ts";

const videoId = "ou4BYmY8Dq0";

// Ελέγχω την αναγνώριση των υποστηριζόμενων μορφών διευθύνσεων του YouTube.
test("accepts standard YouTube URLs", () => {
  assert.equal(
    getYouTubeVideoId(`https://www.youtube.com/watch?v=${videoId}`),
    videoId,
  );
});

test("accepts short YouTube URLs", () => {
  assert.equal(getYouTubeVideoId(`https://youtu.be/${videoId}`), videoId);
});

test("accepts mobile YouTube URLs", () => {
  assert.equal(
    getYouTubeVideoId(`https://m.youtube.com/watch?v=${videoId}`),
    videoId,
  );
});

// Ελέγχω ότι οι πρόσθετες παράμετροι κοινοποίησης δεν επηρεάζουν την εξαγωγή του αναγνωριστικού.
test("accepts URLs with additional query parameters", () => {
  assert.equal(
    getYouTubeVideoId(`https://youtu.be/${videoId}?si=example`),
    videoId,
  );
});

// Απορρίπτω μη έγκυρα αναγνωριστικά βίντεο.
test("rejects invalid video IDs", () => {
  assert.equal(
    getYouTubeVideoId("https://www.youtube.com/watch?v=invalid"),
    null,
  );
});

// Απορρίπτω διευθύνσεις χωρίς αναγνωριστικό.
test("rejects missing video IDs", () => {
  assert.equal(getYouTubeVideoId("https://www.youtube.com/watch"), null);
});

// Ελέγχω ότι ένα εξωτερικό domain δεν μπορεί να χρησιμοποιηθεί για τη δημιουργία YouTube embed.
test("rejects unsupported domains", () => {
  assert.equal(
    getYouTubeVideoId(`https://example.com/watch?v=${videoId}`),
    null,
  );
});

// Ελέγχω domains που προσπαθούν να μιμηθούν τη διεύθυνση του επίσημου YouTube.
test("rejects deceptive domains", () => {
  assert.equal(
    getYouTubeVideoId(`https://www.youtube.com.example.com/watch?v=${videoId}`),
    null,
  );
});

// Επιτρέπω αποκλειστικά το πρωτόκολλο HTTPS.
test("rejects insecure HTTP URLs", () => {
  assert.equal(
    getYouTubeVideoId(`http://www.youtube.com/watch?v=${videoId}`),
    null,
  );
});

// Απορρίπτω URLs με ενσωματωμένα διαπιστευτήρια.
test("rejects URLs containing credentials", () => {
  assert.equal(
    getYouTubeVideoId(
      `https://user:password@www.youtube.com/watch?v=${videoId}`,
    ),
    null,
  );
});

// Απορρίπτω μη προεπιλεγμένες θύρες επικοινωνίας.
test("rejects non-default ports", () => {
  assert.equal(
    getYouTubeVideoId(`https://www.youtube.com:8080/watch?v=${videoId}`),
    null,
  );
});

// Ελέγχω ότι ένα μη έγκυρο URL δεν προκαλεί εξαίρεση κατά την απόδοση του δοκιμίου.
test("rejects malformed URLs", () => {
  assert.equal(getYouTubeVideoId("not-a-url"), null);
});

// Απορρίπτω πρωτόκολλα που δεν επιτρέπονται.
test("rejects JavaScript URLs", () => {
  assert.equal(getYouTubeVideoId("javascript:alert(1)"), null);
});

// Απορρίπτω πρόσθετα τμήματα διαδρομής.
test("rejects unexpected URL paths", () => {
  assert.equal(getYouTubeVideoId(`https://youtu.be/${videoId}/extra`), null);
});
