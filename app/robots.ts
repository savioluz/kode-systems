export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap:
      (process.env.NEXT_PUBLIC_SITE_URL ||
        "https://kode-systems.vercel.app") + "/sitemap.xml",
  };
}
export const dynamic = "force-static";
