import { supportedLocales } from "@/lib/locales";
import { siteUrl } from "@/lib/site";

export default function sitemap() {
    const languages = Object.fromEntries(supportedLocales.map((locale) => [locale, `${siteUrl}/${locale}`]));

    return supportedLocales.map((locale) => ({
        url: `${siteUrl}/${locale}`,
        lastModified: new Date(),
        alternates: { languages },
    }));
}
