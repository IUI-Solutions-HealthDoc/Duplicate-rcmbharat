import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-bg px-8">
      <div className="max-w-[650px] text-center">
        <span className="font-mono text-xs uppercase tracking-[0.15em] text-gold">
          404 / Page not found
        </span>

        <h1 className="mt-5 font-display text-[clamp(42px,7vw,72px)] font-medium leading-none text-teal-deep">
          This article doesn&apos;t exist.
        </h1>

        <p className="mx-auto mt-6 max-w-[500px] text-lg leading-8 text-ink-soft">
          The article you are looking for may have been moved, renamed, or
          may no longer be available.
        </p>

        <Link
          href="/blog"
          className="mt-8 inline-flex items-center gap-3 bg-teal-deep px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:bg-teal-mid"
        >
          Back to insights
          <span>→</span>
        </Link>
      </div>
    </main>
  );
}