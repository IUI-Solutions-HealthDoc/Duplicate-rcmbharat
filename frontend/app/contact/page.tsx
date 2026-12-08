import { getContent } from "@/lib/content";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import ContactInfo from "@/components/ContactInfo";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export async function generateMetadata(): Promise<Metadata> {
  return (await getContent("contact")).seo;
}

export default async function ContactPage() {
  const page = await getContent("contact");
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden pb-16 pt-24">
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
            <h1 className="mt-4 font-display text-[clamp(32px,4.4vw,50px)] font-medium leading-[1.12] text-teal-deep">
              {page.title}
            </h1>
            <p className="mx-auto mt-6 max-w-[560px] text-lg text-ink-soft">
              {page.description}
            </p>
          </Reveal>
        </section>

        <section className="pb-24">
          <div className="mx-auto max-w-[900px] px-8">
            <ContactInfo />

            <Reveal className="mt-14">
              <ContactForm successEmail={page.successEmail} />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
