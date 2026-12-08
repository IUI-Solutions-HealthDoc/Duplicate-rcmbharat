import { getContent } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import QualityAccreditation from "@/components/QualityAccreditation";
import RCMJourney from "@/components/ProductJourney";



export async function generateMetadata() {
  return (await getContent("home")).seo;
}

export default async function Home() {
  const home = await getContent("home");
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero content={home.hero} />
        <RCMJourney content={home.journey} />
        <QualityAccreditation content={home.quality} />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
