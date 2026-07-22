import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/portal-rs-99", "/dashboard"],
    },
    sitemap: "https://healthcaresolutions.co.in/sitemap.xml",
  };
}
