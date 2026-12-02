import { ImageResponse } from "next/og";
import { getDictionary } from "@/lib/dictionaries";
import { supportedLocales } from "@/lib/locales";

// Preview image shown when the site is shared (LinkedIn, WhatsApp, Slack, X...). One per language.
export const alt = "Armand Oral";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Render both images at build time instead of on every request.
export function generateStaticParams() {
    return supportedLocales.map((locale) => ({ locale }));
}

// The image renderer can't put a coloured span inside running text, so the headline is laid out
// word by word in a wrapping row. Punctuation right after the accent ("." in English) is glued to its last word.
function headlineWords({ headline, headlineAccent, headlineEnding }) {
    const words = [
        ...headline.split(" ").map((text) => ({ text })),
        ...headlineAccent.split(" ").map((text) => ({ text, accent: true })),
    ];

    if (headlineEnding.startsWith(" ")) {
        words.push(...headlineEnding.trim().split(" ").map((text) => ({ text })));
    } else {
        words[words.length - 1].text += headlineEnding;
    }

    return words;
}

export default async function Image({ params }) {
    const { locale } = await params;
    const { hero } = await getDictionary(locale);

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: 80,
                    color: "#edf2fa",
                    backgroundColor: "#020c1b",
                    backgroundImage: "radial-gradient(circle at 85% 20%, rgba(43, 159, 255, 0.28), transparent 45%)",
                }}
            >
                <svg width="80" height="80" viewBox="0 0 64 64">
                    <rect width="64" height="64" rx="14" fill="#051426" />
                    <rect x="1" y="1" width="62" height="62" rx="13" fill="none" stroke="#12304b" strokeWidth="2" />
                    <path d="M17 47 L32 15 L47 47" fill="none" stroke="#edf2fa" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="25" y="34" width="14" height="5.5" rx="1.5" fill="#2b9fff" />
                </svg>

                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ fontSize: 28, color: "#2b9fff" }}>{hero.developerLabel}</div>
                    <div style={{ marginTop: 12, fontSize: 88, letterSpacing: -2 }}>Armand Oral</div>
                    <div style={{ display: "flex", flexWrap: "wrap", marginTop: 24, maxWidth: 900, fontSize: 36, lineHeight: 1.35, color: "#b8c8db" }}>
                        {headlineWords(hero).map((word, index) => (
                            <span key={index} style={{ display: "flex", marginRight: 10, color: word.accent ? "#63baff" : undefined }}>
                                {word.text}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        ),
        size,
    );
}
