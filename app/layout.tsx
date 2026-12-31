import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "./style.css";
import "./studio.css";
import "./visual.css";
const url =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://kode-systems.vercel.app";
const title = "KODE SYSTEMS | Engenharia de software e automação";
const description =
  "Software sob medida, ERP, PDV, produtos digitais e inteligência artificial. Conheça os projetos da KODE SYSTEMS e converse com nossos desenvolvedores.";
export const metadata = {
  metadataBase: new URL(url),
  title,
  description,
  icons: { icon: "/icon.png" },
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url,
    locale: "pt_BR",
    images: ["/kode.png"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "KODE SYSTEMS",
              url,
              telephone: "+5586999482285",
              logo: url + "/kode.png",
            }),
          }}
        />
      </body>
    </html>
  );
}
