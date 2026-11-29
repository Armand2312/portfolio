import { experiences } from "@/data/experiences";
import ExperienceCard from "../cards/ExperienceCard";
import SectionHeader from "../ui/SectionHeader";

export default function Experience({ dictionary }) {
    const content = dictionary.experiences;

    return (
        <section id="experience" aria-labelledby="experience-heading" className="py-8 sm:py-10">
            <div className="portfolio-container">
                <SectionHeader id="experience-heading" label={content.label} title={content.title} />
                <ol className="grid min-w-0 grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
                    {experiences.map((experience) => (
                        <li key={experience.id} className="flex min-w-0">
                            <ExperienceCard dictionary={dictionary} experience={experience} />
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
