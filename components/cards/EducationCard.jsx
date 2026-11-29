import { Award, GraduationCap } from "lucide-react";

export default function EducationCard({ education, dictionary }) {
    const content = dictionary.education.items[education.id];

    return (
        <article aria-labelledby={`education-${education.id}`} className="grid min-w-0 gap-4 rounded-xl border border-border bg-surface/40 p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-8">
            <header className="min-w-0">
                <div className="flex items-start gap-3">
                    <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background/40 text-accent">
                        <GraduationCap size={18} strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0 flex-1">
                        <h3 id={`education-${education.id}`} className="text-sm leading-5 font-semibold text-foreground">{content.title}</h3>
                        <p className="text-xs leading-5 text-muted">{content.degree}</p>
                    </div>
                    <p className="shrink-0 text-xs leading-5 text-muted">
                        <time dateTime={education.startDate}>{education.startDate}</time>
                        {" – "}
                        <time dateTime={education.endDate}>{education.endDate}</time>
                    </p>
                </div>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs leading-5 text-accent">
                    <Award aria-hidden="true" size={14} strokeWidth={1.75} className="shrink-0" />
                    {content.grade}
                </p>
            </header>

            {/* Divider sits above the description on mobile and to its left on desktop. */}
            <p className="min-w-0 border-t border-divider pt-4 text-sm leading-relaxed text-secondary lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">{content.description}</p>
        </article>
    );
}
