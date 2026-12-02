import { BriefcaseBusiness, CodeXml, GraduationCap, Layers, MapPin, Rocket } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";

// Icons for the keys in dictionary.about.traits and dictionary.about.details.
const traitIcons = { problemSolving: CodeXml, cleanCode: Layers, learning: Rocket };
const detailIcons = { location: MapPin, education: GraduationCap, availability: BriefcaseBusiness };

export default function About({ dictionary }) {
    const content = dictionary.about;

    return (
        <section id="about" aria-labelledby="about-heading" className="py-8 sm:py-10">
            <div className="portfolio-container grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
                <div className="min-w-0">
                    <SectionHeader id="about-heading" label={content.label} title={content.title} />
                    <p className="max-w-prose text-sm leading-relaxed text-secondary sm:text-base">{content.description}</p>

                    <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                        {Object.entries(content.traits).map(([key, label]) => {
                            const Icon = traitIcons[key];
                            return (
                                <li key={key} className="flex items-center gap-3 rounded-xl border border-border bg-surface/40 px-4 py-3 sm:flex-col sm:items-start sm:py-4">
                                    <Icon aria-hidden="true" size={22} strokeWidth={1.5} className="shrink-0 text-accent" />
                                    <span className="text-sm leading-snug text-foreground">{label}</span>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <dl className="min-w-0 rounded-2xl border border-border bg-surface/40 px-5 py-1">
                    {Object.entries(content.details).map(([key, detail]) => {
                        const Icon = detailIcons[key];
                        return (
                            // A <dl> row may only contain <dt>/<dd>, so the icon lives inside the <dt>, positioned in the left gutter.
                            <div key={key} className="relative border-b border-divider py-4 pl-15 last:border-0">
                                <dt className="text-sm font-medium text-foreground">
                                    <span aria-hidden="true" className="absolute left-0 top-4 flex size-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                                        <Icon size={20} strokeWidth={1.5} />
                                    </span>
                                    {detail.label}
                                </dt>
                                <dd className="text-sm leading-relaxed text-secondary">
                                    {detail.value}
                                    {detail.note && <span className="block">{detail.note}</span>}
                                </dd>
                            </div>
                        );
                    })}
                </dl>
            </div>
        </section>
    );
}
