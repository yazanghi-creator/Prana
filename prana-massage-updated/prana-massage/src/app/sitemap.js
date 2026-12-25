import { articles, SITE_URL } from "@/lib/ratgeber";

export default function sitemap() {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/booking`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/ratgeber`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // Draft articles stay out of the sitemap until their text is filled in.
    ...articles
      .filter((a) => !a.draft)
      .map((a) => ({
        url: `${SITE_URL}/ratgeber/${a.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      })),
  ];
}
