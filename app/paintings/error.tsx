"use client";

export default function PaintingsError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main id="main-content" lang="el">
      <section className="route-error" role="alert">
        <h1>Δεν ήταν δυνατή η φόρτωση της γκαλερί.</h1>
        <p>
          Η τελευταία επιτυχημένη έκδοση παραμένει διαθέσιμη. Δοκίμασε ξανά.
        </p>
        <button type="button" onClick={() => retry()}>
          Προσπάθεια ξανά
        </button>
      </section>
    </main>
  );
}
