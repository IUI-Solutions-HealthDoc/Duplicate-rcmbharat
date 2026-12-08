import { getContent } from "@/lib/content";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AboutIntro from "@/components/AboutIntro";
import MissionVision from "@/components/MissionVision";
import CoreValues from "@/components/CoreValues";
import WhyChooseUs from "@/components/WhyChooseUs";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import About from "@/components/About";
import VideoShowcase from "@/components/VideoShowCase";

export async function generateMetadata(): Promise<Metadata> {
  return (await getContent("about")).seo;
}

export default async function AboutPage() {
  const { video } = await getContent("about");
  return (
    <>
      <Navbar />
      <main>
        <AboutIntro />
        <About/>
        <VideoShowcase content={video} />
        <MissionVision />
        <CoreValues />
        <WhyChooseUs />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
