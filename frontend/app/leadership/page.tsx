import { getContent } from "@/lib/content";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import LeadershipMessage from "@/components/LeadershipMessage";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";

export async function generateMetadata(): Promise<Metadata> {
  return (await getContent("leadership")).seo;
}

export default async function LeadershipPage() {
  const page = await getContent("leadership");

  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden pb-12 pt-20">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, transparent, transparent 39px, #DCE3DD 40px)",
              maskImage: "linear-gradient(to bottom, black, transparent 70%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black, transparent 70%)",
            }}
          />

          <Reveal className="relative mx-auto max-w-[680px] px-8 text-center">
            <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
              {page.eyebrow}
            </span>
            <h1 className="mt-3.5 font-display text-[clamp(32px,4.4vw,50px)] font-medium leading-[1.12] text-teal-deep">
              {page.title}
            </h1>
            <p className="mx-auto mt-4 max-w-[560px] text-lg text-ink-soft">
              {page.description}
            </p>
          </Reveal>
        </section>

        <section className="pb-20">
          <div className="mx-auto max-w-[960px] space-y-10 px-6 sm:px-8">
            {page.leaders.map((leader, i) => (
              <LeadershipMessage key={i} {...leader} />
            ))}
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
