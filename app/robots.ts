import type { MetadataRoute } from "next";

// Search engines stay out until Gloria approves indexing at launch.
export default function robots(): MetadataRoute.Robots {
  const allow = process.env.VERCEL_ENV === "production" && process.env.ALLOW_INDEXING === "true";
  return allow
    ? { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/welcome"] }, sitemap: "https://mythvsmarket.com/sitemap.xml" }
    : { rules: { userAgent: "*", disallow: "/" } };
}
