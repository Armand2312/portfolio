// Public URL of the site, used for absolute links in metadata, the sitemap and robots.txt.
// Set SITE_URL once there is a custom domain. On Vercel the production URL is picked up automatically.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = process.env.SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");
