import { ArrowUpRight } from "lucide-react";
import { contactIcons } from "@/components/ui/icons";
import { externalLinkProps } from "@/lib/links";

export default function ContactCard({ contact, dictionary }) {
    const label = dictionary.contact[contact.id];
    const Icon = contactIcons[contact.id];
    const style = contact.highlight
        ? "border-accent/70 bg-accent/10 hover:bg-accent/15"
        : "border-border bg-surface/40 hover:border-accent/50";

    return (
        <a href={contact.href} {...externalLinkProps(contact.href)} className={`group flex min-w-0 items-center gap-4 rounded-xl border px-4 py-3.5 motion-safe:transition-colors ${style}`}>
            <Icon aria-hidden="true" size={22} strokeWidth={1.5} className={`shrink-0 ${contact.highlight ? "text-accent" : "text-foreground"}`} />
            <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-foreground">{label}</span>
                <span className="block truncate text-xs text-secondary">{contact.displayText}</span>
            </span>
            <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} className="shrink-0 self-start text-accent motion-safe:transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
    );
}
