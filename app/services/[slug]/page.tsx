import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/lib/services";
import { ServiceDetailPanels } from "@/components/ServiceDetailPanels";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Every page is built ahead of time. Any other address is a 404 straight away, without rendering or storing anything.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title}: GN Club`,
    description: service.tagline ?? service.blurb,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return <ServiceDetailPanels slug={service.slug} />;
}
