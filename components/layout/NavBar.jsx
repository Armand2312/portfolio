"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Menu, X } from "lucide-react";
import { supportedLocales } from "@/lib/locales";
import { contactLinks } from "@/data/contact";
import { contactIcons } from "@/components/ui/icons";
import { externalLinkProps } from "@/lib/links";

const sections = ["projects", "experience", "education", "about", "contact"];

// Each language is named in its own language, so these stay the same in every locale.
const languageNames = { en: "English", tr: "Türkçe" };

export default function NavBar({ locale, dictionary }) {
    const [isOpen, setIsOpen] = useState(false);
    const menuId = useId();
    const toggleRef = useRef(null);
    const content = dictionary.nav;

    function closeMenu() {
        setIsOpen(false);
    }

    function handleSectionClick() {
        // Collapse the sticky header before the browser calculates the anchor position.
        flushSync(closeMenu);
    }

    function handleKeyDown(event) {
        if (event.key === "Escape" && isOpen) {
            closeMenu();
            toggleRef.current?.focus();
        }
    }

    // Native links preserve the current anchor without changing locale routing.
    function handleLanguageClick(event, nextLocale) {
        event.currentTarget.href = `/${nextLocale}${window.location.hash}`;
        closeMenu();
    }

    return (
        <header className="sticky top-0 z-50 border-b border-divider bg-background/90 backdrop-blur-md" onKeyDown={handleKeyDown}>
            <nav aria-label={content.mainNavigation} className="portfolio-container flex min-h-16 flex-wrap items-center justify-between gap-x-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-x-8">
                <Link href={`/${locale}`} onClick={closeMenu} className="flex min-h-11 w-fit items-center gap-2.5 rounded-sm font-serif text-lg text-foreground motion-safe:transition-colors hover:text-accent">
                    <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent ring-4 ring-accent/20" />
                    Armand Oral
                </Link>

                {/* Mobile: collapsible panel. Desktop: `lg:contents` removes the wrapper so the list sits in the grid's middle column. */}
                <div id={menuId} className={`${isOpen ? "flex" : "hidden"} order-last w-full flex-col border-t border-divider py-3 lg:contents`}>
                    <ul className="flex flex-col gap-1 lg:flex-row lg:gap-7">
                        {sections.map((section) => (
                            <li key={section}>
                                <a href={`/${locale}#${section}`} onClick={handleSectionClick} className="flex min-h-11 items-center rounded-md px-3 text-sm text-secondary motion-safe:transition-colors hover:bg-surface hover:text-accent lg:px-0 lg:text-[0.8125rem] lg:hover:bg-transparent">
                                    {content[section]}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <SocialLinks dictionary={dictionary} className="mt-2 flex border-t border-divider pt-3 lg:hidden" />
                </div>

                <div className="flex items-center gap-1 lg:justify-self-end">
                    <SocialLinks dictionary={dictionary} className="hidden lg:flex" />
                    <span aria-hidden="true" className="mx-2 hidden h-5 w-px bg-border lg:block" />

                    <div role="group" aria-label={content.languageSelection} className="flex items-center rounded-lg border border-border p-0.5">
                        {supportedLocales.map((language) => (
                            <a key={language} href={`/${language}`} lang={language} hrefLang={language} aria-label={languageNames[language]} aria-current={locale === language ? "page" : undefined} onClick={(event) => handleLanguageClick(event, language)} className={`flex h-8 min-w-9 items-center justify-center rounded-md px-2 text-xs font-medium motion-safe:transition-colors ${locale === language ? "bg-surface-raised text-accent" : "text-secondary hover:text-accent"}`}>
                                {language.toUpperCase()}
                            </a>
                        ))}
                    </div>

                    <button ref={toggleRef} type="button" aria-label={isOpen ? content.closeMenu : content.openMenu} aria-expanded={isOpen} aria-controls={menuId} onClick={() => setIsOpen(!isOpen)} className="ml-1 flex size-11 items-center justify-center rounded-md text-secondary motion-safe:transition-colors hover:bg-surface hover:text-accent lg:hidden">
                        {isOpen ? <X aria-hidden="true" size={22} strokeWidth={1.5} /> : <Menu aria-hidden="true" size={22} strokeWidth={1.5} />}
                    </button>
                </div>
            </nav>
        </header>
    );
}

function SocialLinks({ dictionary, className = "" }) {
    return (
        <ul className={`items-center gap-1 ${className}`}>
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
    );
}
