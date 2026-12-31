export default function sitemap() {
  return [
    {
      url:
        process.env.NEXT_PUBLIC_SITE_URL ||
        "https://kode-systems.vercel.app",
    },
  ];
}
export const dynamic = "force-static";
