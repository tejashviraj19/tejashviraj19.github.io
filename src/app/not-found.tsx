import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-28">
      <p className="mono-label mb-3">Error 404 · open circuit</p>
      <h1 className="h-display text-5xl">This trace goes nowhere.</h1>
      <p className="mt-4 max-w-lg text-fg-mute">The page you were looking for does not exist.</p>
      <Link href="/" className="btn btn-primary mt-8">Back to home →</Link>
    </section>
  );
}
