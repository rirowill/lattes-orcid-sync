import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import SupportBlock from "@/components/SupportBlock";
import FeedbackBlock from "@/components/FeedbackBlock";
import Footer from "@/components/Footer";
import { CookieBanner } from "@/components/Consent";
import { buildHeadInitScript } from "@/lib/consent";
import { GA_ID, GTM_ID } from "@/lib/google-ids";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_TITLE = "Lattes2ORCID: Currículo Resumido + Integração com ORCID";
const SITE_DESCRIPTION =
  "Gere um currículo Lattes resumido em PDF e converta suas publicações para .bib, prontas para o ORCID. Vincule Lattes e ORCID sem digitar tudo de novo. Grátis e seguro.";

export const metadata: Metadata = {
   verification: {
    google: "13Qo8HZGmGiCgJ5rNxODBtWdUCKQFaCF28LU7fjp7Vk",
  },
  metadataBase: new URL("https://www.lattes2orcid.xyz"),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 655 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Tag do Google no HTML inicial, para o verificador do Google detectá-la.
            Cookies de medição e de anúncios ficam negados até o aceite no banner. */}
        <script
          async
          src={
            GA_ID
              ? `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
              : `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
          }
        ></script>
        <script dangerouslySetInnerHTML={{ __html: buildHeadInitScript(GA_ID) }} />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4582819639829296"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <SupportBlock />
        <FeedbackBlock />
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
