import Link from "next/link";
import { contactLinks } from "@/data/contact";
import { sections } from "@/data/sections";
import { contactIcons } from "@/components/ui/icons";
import { externalLinkProps } from "@/lib/links";

export default function Footer({ locale, dictionary }) {
    const content = dictionary.footer;
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-divider">
            <div className="portfolio-container py-8 md:py-12">
                <div className="grid gap-8 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)]">
                    {/* Brand. On mobile the social icons sit beside it instead of in their own column. */}
                    <div className="flex items-center justify-between gap-4 md:block">
                        <Link href={`/${locale}`} className="inline-flex min-h-11 items-center gap-2.5 rounded-sm font-serif text-lg text-foreground motion-safe:transition-colors hover:text-accent">
                            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent ring-4 ring-accent/20" />
                            Armand Oral
                        </Link>
                        <p className="mt-2 hidden max-w-xs text-sm leading-relaxed text-secondary md:block">{content.description}</p>
                        <ul className="flex items-center gap-1 md:hidden">
                            {contactLinks.map((contact) => {
                                const Icon = contactIcons[contact.id];
                                return (
                                    <li key={contact.id}>
                                        <a href={contact.href} {...externalLinkProps(contact.href)} aria-label={dictionary.contact[contact.id]} className="flex size-10 items-center justify-center rounded-md text-secondary motion-safe:transition-colors hover:bg-surface hover:text-accent">
                                            <Icon aria-hidden="true" size={18} strokeWidth={1.75} />
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <nav aria-labelledby="footer-links-heading" className="hidden md:block">
                        <p id="footer-links-heading" className="text-sm font-medium text-foreground">{content.quickLinks}</p>
                        <ul className="mt-3 space-y-1">
                            {sections.map((section) => (
                                <li key={section}>
                                    <Link href={`/${locale}#${section}`} className="inline-flex min-h-8 items-center rounded-sm text-sm text-secondary motion-safe:transition-colors hover:text-accent">
                                        {dictionary.nav[section]}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="hidden md:block">
                        <p id="footer-socials-heading" className="text-sm font-medium text-foreground">{content.socials}</p>
                        <ul aria-labelledby="footer-socials-heading" className="mt-3 space-y-1">
                            {contactLinks.map((contact) => {
                                const Icon = contactIcons[contact.id];
                                return (
                                    <li key={contact.id}>
                                        <a href={contact.href} {...externalLinkProps(contact.href)} className="inline-flex min-h-8 items-center gap-3 rounded-sm text-sm text-secondary motion-safe:transition-colors hover:text-accent">
                                            <Icon aria-hidden="true" size={16} strokeWidth={1.75} />
                                            {dictionary.contact[contact.id]}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                <div className="mt-8 flex flex-col items-center gap-2 border-t border-divider pt-6 text-xs text-muted md:mt-10 md:flex-row md:justify-between">
                    <p>© {year} Armand Oral. {content.rights}</p>
                    <p className="hidden md:block">{content.builtWith}</p>
                </div>
            </div>
        </footer>
    );
}
