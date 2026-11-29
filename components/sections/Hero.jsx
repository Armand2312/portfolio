import { ArrowRight, ChevronDown, Mouse } from "lucide-react";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experiences";

const technologies = [...new Set(
    [...projects, ...experiences].flatMap((item) => item.technologies)
)];

export default function Hero({ dictionary }) {
    const content = dictionary.hero;

    const focusList = (
        <ul className="space-y-2.5">
            {content.focusAreas.map((area) => (
                <li key={area} className="flex items-start gap-3 text-[0.8125rem] leading-5 text-secondary">
                    <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    {area}
                </li>
            ))}
        </ul>
    );

    return (
        <section id="hero" aria-labelledby="hero-heading" className="hero relative isolate overflow-hidden border-b border-divider">
            {/* Decorative background: glowing spheres and faint sparkle lines, as in the mockup. */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                <Sphere className="-left-28 top-40 size-56 lg:-left-24 lg:top-28" />
                <Sphere className="-right-24 top-[34rem] size-44 lg:-right-20 lg:top-auto lg:bottom-16 lg:size-52" />
                <Sparkle className="left-[44%] top-10 hidden size-20 lg:block" />
                <Sparkle className="left-[58%] top-36 hidden size-28 lg:block" />
                <Sparkle className="right-[6%] top-48 size-16" />
            </div>

            {/* Min heights fit the longer (Turkish) copy at each breakpoint, so the hero keeps the same height when switching language. */}
            <div className="portfolio-container grid min-h-[66.5rem] min-w-0 content-center gap-x-14 gap-y-8 py-10 sm:min-h-[56.5rem] sm:py-14 lg:min-h-[46rem] lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-center lg:py-16 xl:min-h-[42.5rem]">
                <div className="min-w-0">
                    <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/15 bg-accent/10 px-3 py-1 text-[0.6875rem] leading-5 text-accent">
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                        {content.availability}
                    </p>
                    <p className="mb-2 text-[0.6875rem] font-medium tracking-[0.2em] text-accent uppercase">
                        {content.developerLabel}
                    </p>
                    <h1 id="hero-heading" className="max-w-[40rem] text-[clamp(2.75rem,2rem+3vw,3.25rem)] leading-[1.08] tracking-tight text-foreground">
                        {content.headline}{" "}
                        <span className="text-accent">{content.headlineAccent}</span>{content.headlineEnding}
                    </h1>
                    <p className="mt-5 max-w-[34rem] text-sm leading-[1.7] text-secondary sm:text-base">
                        {content.description}
                    </p>
                    <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
                        <a href="#projects" className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-lg border border-accent bg-accent px-6 py-2.5 text-center text-sm font-semibold text-background motion-safe:transition-colors hover:border-accent-hover hover:bg-accent-hover">
                            {content.viewProject}
                            <ArrowRight aria-hidden="true" size={16} strokeWidth={2} className="shrink-0" />
                        </a>
                        <a href="#contact" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border bg-background/40 px-6 py-2.5 text-center text-sm font-medium text-foreground motion-safe:transition-colors hover:border-accent hover:bg-surface hover:text-accent">
                            {content.contact}
                        </a>
                    </div>
                    <a href="#projects" className="mt-8 inline-flex min-h-11 items-center gap-3 rounded-sm text-xs text-muted motion-safe:transition-colors hover:text-accent">
                        <Mouse aria-hidden="true" size={22} strokeWidth={1.25} />
                        {content.scroll}
                    </a>
                </div>

                {/* Mobile: collapsible focus areas only (tech stack hidden), as in the mobile mockup. */}
                <details open className="group min-w-0 rounded-2xl border border-border bg-surface/80 lg:hidden">
                    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-5 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden">
                        {content.focusTitle}
                        <ChevronDown aria-hidden="true" size={18} strokeWidth={1.75} className="text-accent motion-safe:transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="px-5 pb-5">{focusList}</div>
                </details>

                {/* Desktop: full card with focus areas and tech stack. */}
                <div className="relative hidden min-w-0 rounded-2xl border border-border bg-surface/80 p-6 lg:block">
                    <div aria-hidden="true" className="pointer-events-none absolute -right-6 -top-10 -z-10 size-40 rounded-full bg-accent/15 blur-3xl" />
                    <p id="hero-focus-heading" className="text-sm leading-6 font-medium text-foreground">{content.focusTitle}</p>
                    <div aria-labelledby="hero-focus-heading" role="group" className="mt-3">{focusList}</div>
                    <div className="mt-5 border-t border-divider pt-4">
                        <p id="hero-stack-heading" className="text-sm leading-6 font-medium text-foreground">{content.stackTitle}</p>
                        <ul aria-labelledby="hero-stack-heading" className="mt-3 flex flex-wrap gap-2">
                            {technologies.map((technology) => (
                                <li key={technology} className="rounded-full border border-border bg-background/40 px-3 py-1 text-[0.6875rem] leading-5 text-foreground">
                                    {technology}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

// Out-of-focus blue sphere, partly off-screen, like the planets in the mockup.
function Sphere({ className }) {
    return (
        <div className={`absolute rounded-full bg-[radial-gradient(circle_at_60%_45%,rgb(0_70_190/0.55),rgb(0_45_130/0.45)_50%,rgb(0_25_80/0.35)_72%)] blur-[10px] ${className}`} />
    );
}

// Thin crosshair lines that fade at the ends.
function Sparkle({ className }) {
    return (
        <span className={`absolute ${className}`}>
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-linear-to-b from-transparent via-accent/35 to-transparent" />
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-linear-to-r from-transparent via-accent/35 to-transparent" />
        </span>
    );
}
