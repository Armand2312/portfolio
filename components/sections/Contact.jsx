import { Send } from "lucide-react";
import { contactLinks } from "@/data/contact";
import ContactCard from "../cards/ContactCard";
import SectionHeader from "../ui/SectionHeader";
import { Sphere } from "../ui/Decorations";

export default function Contact({ dictionary }) {
    const content = dictionary.contact;

    return (
        <section id="contact" aria-labelledby="contact-heading" className="relative isolate overflow-hidden py-12 sm:py-16">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                <Sphere className="-left-32 top-1/3 size-56" />
            </div>

            <div className="portfolio-container grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-center">
                <div className="min-w-0">
                    <SectionHeader id="contact-heading" label={content.label} title={content.title} />
                    <p className="max-w-xl text-sm leading-relaxed text-secondary sm:text-base">{content.description}</p>
                    <ul className="mt-7 grid gap-3 md:grid-cols-3">
                        {contactLinks.map((contact) => (
                            <li key={contact.id} className="min-w-0">
                                <ContactCard contact={contact} dictionary={dictionary} />
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Decorative paper plane with a glow and a curved flight trail (desktop only). */}
                <div aria-hidden="true" className="relative hidden size-64 lg:block">
                    <div className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgb(43_159_255/0.22),transparent_65%)] blur-xl" />
                    <svg viewBox="0 0 256 256" fill="none" className="absolute inset-0 size-full">
                        <path d="M10 240 C 80 232, 135 190, 160 112" stroke="url(#trail)" strokeWidth="1.5" strokeLinecap="round" />
                        <defs>
                            <linearGradient id="trail" x1="10" y1="240" x2="160" y2="112" gradientUnits="userSpaceOnUse">
                                <stop stopColor="rgb(43 159 255)" stopOpacity="0" />
                                <stop offset="1" stopColor="rgb(43 159 255)" stopOpacity="0.7" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <Send size={120} strokeWidth={0.9} className="absolute right-6 top-8 text-accent drop-shadow-[0_0_14px_rgb(43_159_255/0.6)]" />
                </div>
            </div>
        </section>
    );
}
