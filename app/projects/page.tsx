import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";

const title = "Projects · Keshav Sundararaman";
const description = "All my projects in data engineering, analytics and machine learning, with case studies and code.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: { type: "website", url: "/projects", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function ProjectsPage() {
  return (
    <main className="container mx-auto max-w-3xl px-5 py-10 sm:px-10 sm:py-16">
      <Link
        href="/#projects"
        className="inline-flex min-h-10 items-center gap-2 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Keshav Sundararaman
      </Link>
      <h1 className="rise mt-6 mb-8 text-3xl tracking-tighter sm:text-5xl">Projects</h1>
      <div className="space-y-6">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </main>
  );
}
