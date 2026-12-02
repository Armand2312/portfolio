import { BriefcaseBusiness, CodeXml, MessagesSquare, Shield } from "lucide-react";

// Stand-in icons until company logos are added.
const experienceIcons = {
    assistloft: MessagesSquare,
    military: Shield,
    vipersoft: CodeXml,
};

// Dates are stored as "MM/YYYY": show the year, keep the full date machine-readable.
function DateLabel({ date }) {
    const [month, year] = date.split("/");
    return <time dateTime={`${year}-${month}`}>{year}</time>;
}

export default function ExperienceCard({ dictionary, experience }) {
    const content = dictionary.experiences.items[experience.id];
    const Icon = experienceIcons[experience.id] ?? BriefcaseBusiness;

    return (
        <article aria-labelledby={`experience-${experience.id}`} className="flex w-full min-w-0 flex-col rounded-xl border border-border bg-surface/40 p-5">
            {/* Room for a two-line role on desktop, so the dividers line up across the row. */}
            <header className="flex items-start gap-3 lg:min-h-15">
                <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background/40 text-accent">
                    <Icon size={18} strokeWidth={1.75} />
                </span>
                <div className="min-w-0 flex-1">
                    <h3 id={`experience-${experience.id}`} className="text-sm leading-5 font-semibold text-foreground">{content.title}</h3>
                    <p className="text-xs leading-5 text-muted">{content.job}</p>
                </div>
                <p className="shrink-0 text-xs leading-5 text-muted">
                    <DateLabel date={experience.startDate} />
                    {" – "}
                    {experience.endDate ? <DateLabel date={experience.endDate} /> : dictionary.experiences.present}
                </p>
            </header>

            <p className="mt-4 border-t border-divider pt-4 text-sm leading-relaxed text-secondary">{content.description}</p>

            <ul className="mt-auto flex flex-wrap gap-2 pt-4">
                {experience.technologies.map((tech) => (
                    <li key={tech} className="rounded-full border border-border bg-background/40 px-3 py-1 text-[0.6875rem] leading-5 text-foreground">{tech}</li>
                ))}
            </ul>
        </article>
    );
}
