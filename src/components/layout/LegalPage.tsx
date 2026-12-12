import Link from "next/link";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="bg-ivory min-h-screen pt-[calc(var(--nav-h)+64px)] pb-24">
      <article className="px-gutter mx-auto max-w-[760px]">
        <Link href="/" className="text-forest text-[13px] font-medium hover:underline">
          ← Back to RR Garden
        </Link>
        <h1 className="display mt-8 text-[clamp(44px,6vw,80px)]">{title}</h1>
        <p className="text-stone mt-4 text-[13px]">Last updated {updated}</p>
        <p className="bg-gold/15 text-ink/80 mt-6 rounded-xl px-4 py-3 text-[13px]">
          Draft — to be reviewed and confirmed by JS Groups before publishing.
        </p>
        <div className="text-ink/75 mt-10 space-y-6 text-[15.5px] leading-relaxed [&_h2]:font-display [&_h2]:text-ink [&_h2]:mt-10 [&_h2]:text-[24px] [&_h2]:font-medium [&_h2]:tracking-[-0.02em]">
          {children}
        </div>
      </article>
    </main>
  );
}
