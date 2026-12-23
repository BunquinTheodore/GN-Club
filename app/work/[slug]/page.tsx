import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfolio, getCaseStudy } from "@/lib/portfolio";
import { CaseStudyPanels } from "@/components/CaseStudyPanels";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Every page is built ahead of time. Any other address is a 404 straight away, without rendering or storing anything.
export const dynamicParams = false;

export function generateStaticParams() {
  return portfolio.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  if (!caseStudy) return {};
  return {
    title: `${caseStudy.title}: GN Club`,
    description: caseStudy.description,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  if (!caseStudy) notFound();

  return <CaseStudyPanels caseStudy={caseStudy} />;
}
