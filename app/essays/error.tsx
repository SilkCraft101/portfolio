"use client";

export default function EssaysError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main id="main-content" lang="el">
      <section className="route-error" role="alert">
        <h1>Δεν ήταν δυνατή η φόρτωση της σελίδας.</h1>
        <p>Δοκίμασε ξανά σε λίγο.</p>
        <button type="button" onClick={() => retry()}>
          Προσπάθεια ξανά
        </button>
      </section>
    </main>
  );
}
