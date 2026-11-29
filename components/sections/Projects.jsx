import { allProjectsUrl, projects } from "@/data/projects";
import ProjectCard from "../cards/ProjectCard";
import SectionHeader from "../ui/SectionHeader";

export default function Projects({ dictionary }) {
    const content = dictionary.projects;
    // Only use a third column once there are enough projects to fill it.
    const columns = projects.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";

    return (
        <section id="projects" aria-labelledby="projects-heading" className="projects py-12 sm:py-16">
            <div className="portfolio-container">
                <SectionHeader id="projects-heading" label={content.label} title={content.title} action={{ href: allProjectsUrl, label: content.viewAll }} />
                <div className={`grid min-w-0 grid-cols-1 items-stretch gap-5 ${columns}`}>
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} dictionary={dictionary} />
                    ))}
                </div>
            </div>
        </section>
    );
}
