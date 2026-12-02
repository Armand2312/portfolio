import Image from "next/image";
import { ArrowUpRight, Layers } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { externalLinkProps } from "@/lib/links";

export default function ProjectCard({ project, dictionary }) {
    const content = dictionary.projects.items[project.id];

    return (
        <article aria-labelledby={`project-${project.id}`} className="flex min-w-0 flex-col rounded-xl border border-border bg-surface/40 p-2 motion-safe:transition-colors hover:border-accent/50">
            {/* Screenshot, cropped to 16:9 from the top so the page header stays visible. Placeholder art if there is none. */}
            <div aria-hidden="true" className="relative isolate aspect-video shrink-0 overflow-hidden rounded-lg border border-border/60 bg-surface">
                {project.image ? (
                    <Image src={project.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
                ) : (
                    <Layers size={44} strokeWidth={1} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-accent/60" />
                )}
            </div>

            <div className="flex flex-1 flex-col px-3 pb-1 pt-4">
                <h3 id={`project-${project.id}`} className="font-serif text-lg leading-snug text-foreground">{content.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-secondary">{content.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                        <li key={tech} className="rounded-full border border-border bg-background/40 px-3 py-1 text-[0.6875rem] leading-5 text-foreground">{tech}</li>
                    ))}
                </ul>
                {(project.liveDemo || project.github) && (
                    <div className="mt-auto flex flex-wrap items-center gap-x-6 pt-3">
                        {project.liveDemo && (
                            <a href={project.liveDemo} {...externalLinkProps(project.liveDemo)} aria-label={`${dictionary.projects.liveDemo}: ${content.title}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm text-accent motion-safe:transition-colors hover:text-accent-hover">
                                {dictionary.projects.liveDemo}
                                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} />
                            </a>
                        )}
                        {project.github && (
                            <a href={project.github} {...externalLinkProps(project.github)} aria-label={`${dictionary.projects.viewCode}: ${content.title}`} className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm text-foreground motion-safe:transition-colors hover:text-accent">
                                <GithubIcon aria-hidden="true" size={16} />
                                {dictionary.projects.viewCode}
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}
