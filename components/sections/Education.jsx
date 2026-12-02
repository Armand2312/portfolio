import { education } from "@/data/education";
import EducationCard from "../cards/EducationCard";
import SectionHeader from "../ui/SectionHeader";

export default function Education({ dictionary }) {
    const content = dictionary.education;

    return (
        <section id="education" aria-labelledby="education-heading" className="py-8 sm:py-10">
            <div className="portfolio-container">
                <SectionHeader id="education-heading" label={content.label} title={content.title} />
                <ol className="grid gap-5">
                    {education.map((item) => (
                        <li key={item.id}>
                            <EducationCard education={item} dictionary={dictionary} />
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
