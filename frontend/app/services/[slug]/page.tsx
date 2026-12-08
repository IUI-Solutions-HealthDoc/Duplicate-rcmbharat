import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Navbar from "@/components/Navbar";
import ServiceBanner from "@/components/ServiceBanner";
import ServiceWhatIsIt from "@/components/ServiceWhatIsIt";
import ServiceExpertise from "@/components/ServiceExpertise";
import ServiceBenefits from "@/components/ServiceBenefits";
import ServiceFaq from "@/components/ServiceFaq";
import ServiceRelated from "@/components/ServiceRelated";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";

import { getContent } from "@/lib/content";

async function getServiceBySlug(slug: string) {
  return (await getContent("services")).items.find((service) => service.slug === slug);
}

type Props = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return (await getContent("services")).items.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getServiceBySlug(params.slug);

  if (!service) {
    return {};
  }

  return {
    title: `${service.title} — RCM Bharat`,
    description: service.bannerSubheadline,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const service = await getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main>
        <ServiceBanner service={service} />

        <ServiceWhatIsIt service={service} />

        <ServiceExpertise service={service} />

        <ServiceBenefits service={service} />

        <ServiceFaq service={service} />

        <ServiceRelated current={service} />

        <CtaBand />
      </main>

      <Footer />
    </>
  );
}