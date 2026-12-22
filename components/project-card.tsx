import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExpandableText } from "@/components/expandable-text";
import { projects, type Project } from "@/lib/projects";

const MAX_COMPACT_TAGS = 4;

/** Duplicates a link already in the card, so it stays out of the tab order and accessibility tree. */
function Cover({ project }: { project: Project }) {
  if (!project.cover) return null;
  const { src, width, height, darkSrc } = project.cover;
  const shared = {
    width,
    height,
    loading: "lazy",
    unoptimized: true,
  } as const;
  const image = (
    <>
      <Image {...shared} alt="" src={src} className={`h-auto w-full ${darkSrc ? "dark:hidden" : ""}`} />
      {darkSrc && <Image {...shared} alt="" src={darkSrc} className="hidden h-auto w-full dark:block" />}
    </>
  );
  const frame =
    "mt-1 block w-28 shrink-0 overflow-hidden rounded-lg border opacity-90 transition-opacity group-hover:opacity-100 sm:w-36";
  return project.caseStudy ? (
    <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" className={frame}>
      {image}
    </Link>
  ) : (
    <a href={project.links[0]?.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className={frame}>
      {image}
    </a>
  );
}

/** `compact` is the home-page version: short text, fewer tags, a thumbnail. */
export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const related = compact ? undefined : projects.find((p) => p.slug === project.related);
  const technologies = compact ? project.technologies.slice(0, MAX_COMPACT_TAGS) : project.technologies;
  const Heading = compact ? "h3" : "h2";
  const inProgress = project.badge === "In Progress";

  return (
    <div id={project.slug} className="reveal group border-b pb-4 last:border-b-0 scroll-mt-16 lg:scroll-mt-8">
      <div className="flex items-start justify-between gap-2 flex-wrap mb-1">
        <div>
          <Heading className="font-semibold text-lg">
            {project.caseStudy ? (
              <Link
                href={`/projects/${project.slug}`}
                className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {project.name}
              </Link>
            ) : (
              project.name
            )}
          </Heading>
          {project.subtitle && <p className="text-sm text-muted-foreground">{project.subtitle}</p>}
        </div>
        {project.badge && (
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-medium rounded-full px-2 py-1 whitespace-nowrap ${
              inProgress
                ? "text-amber-600 dark:text-amber-400 bg-amber-500/10"
                : "text-green-600 dark:text-green-400 bg-green-500/10"
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${inProgress ? "bg-amber-500" : "bg-green-500"}`} />
            {project.badge}
          </span>
        )}
      </div>
      {compact && project.short ? (
        <div className="mt-1 flex items-start gap-4">
          <p className="min-w-0 flex-1 text-muted-foreground">{project.short}</p>
          <Cover project={project} />
        </div>
      ) : (
        <ExpandableText text={project.description} className="text-muted-foreground mt-1" />
      )}
      <div className="flex flex-wrap gap-2 mt-2">
        {technologies.map((tech) => (
          <span key={tech} className="bg-secondary text-secondary-foreground rounded-full px-2 py-1 text-xs">
            {tech}
          </span>
        ))}
      </div>
      {(project.links.length > 0 || project.caseStudy || related) && (
        <div className="flex flex-wrap gap-2 mt-3">
          {project.caseStudy && (
            <Button size="sm" variant="outline" className="rounded-full" asChild>
              <Link href={`/projects/${project.slug}`}>
                Case study <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </Link>
            </Button>
          )}
          {project.links.map((l) => (
            <Button key={l.label} size="sm" className="rounded-full" asChild>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label} <ExternalLink className="w-3 h-3" />
              </a>
            </Button>
          ))}
          {related && (
            <Button size="sm" variant="outline" className="rounded-full" asChild>
              <a href={`#${related.slug}`}>Related: {related.name}</a>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
