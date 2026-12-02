import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description: "Hardware and embedded projects by Tejashvi Raj — DHARA, the PCB Design Lab, Smart Bin, the Aquatic Life Monitoring System and an FSM-based counter design tool.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        label="Projects"
        title="Engineering Ideas into Working Systems"
        lede="Each case study states what I personally contributed and where its facts come from. Internship work, such as the Seisou Labs controller PCB, is under Experience."
      />
      <section className="container-x pb-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.07}>
              <ProjectCard p={p} index={i} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
