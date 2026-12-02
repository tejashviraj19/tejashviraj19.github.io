import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { internshipWork, getInternshipWork } from "@/data/internshipWork";
import { CaseStudy } from "@/components/CaseStudy";

export function generateStaticParams() {
  return internshipWork.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getInternshipWork(slug);
  if (!p) return {};
  return { title: p.short, description: p.summary };
}

export default async function InternshipWorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getInternshipWork(slug);
  if (!p) notFound();
  const i = internshipWork.findIndex((x) => x.slug === p.slug);
  const n = internshipWork[(i + 1) % internshipWork.length];
  return <CaseStudy p={p} back={{ href: "/experience/", label: "Experience" }} next={{ href: `/experience/${n.slug}/`, kicker: "Next internship", title: n.short }} />;
}
