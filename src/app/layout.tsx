import type { Metadata } from "next";
import { Geist, Geist_Mono, Bricolage_Grotesque, Manrope, Pacifico, Noto_Sans_Ethiopic } from "next/font/google";
import "./globals.css";
import GoogleProvider from "@/components/GoogleProvider";
import { AuthProvider } from "@/components/AuthProvider";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { BrandingProvider } from "@/components/BrandingProvider";

import { LanguageProvider } from "@/i18n";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const pacifico = Pacifico({
  weight: "400",
  variable: "--font-pacifico",
  subsets: ["latin"],
});

// Ethiopic glyphs — appended as fallback in every font stack so Amharic
// renders consistently everywhere without per-component font switching.
const notoEthiopic = Noto_Sans_Ethiopic({
  variable: "--font-noto-ethiopic",
  subsets: ["ethiopic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Gubaye Bet — Orthodox Learning Management System (LMS)",
  description:
    "Gubaye Bet is the premier Ethiopian Orthodox Tewahedo Church Learning Management System (LMS). Explore authentic theology courses, liturgical chant (Zema), Qene poetry, Ge'ez language, live classes, and official church certification.",
  keywords: [
    "LMS",
    "Orthodox LMS",
    "Gubaye LMS",
    "Gubaye Bet LMS",
    "Learning Management System",
    "Ethiopian Orthodox LMS",
    "EOTC digital education",
    "Orthodox online courses",
    "Ge'ez language learning",
    "Zema Bet chant",
    "Qene Bet poetry",
    "Tewahedo theology LMS",
  ],
  authors: [{ name: "Gubaye Bet EOTC Digital Learning Platform" }],
  creator: "Ethiopian Orthodox Tewahedo Church",
  publisher: "Gubaye Bet",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://gubaye.org",
    title: "Gubaye Bet — Orthodox Learning Management System (LMS)",
    description:
      "Access authentic Ethiopian Orthodox learning with flexible courses, live clergy classes, and verified ecclesiastical certification.",
    siteName: "Gubaye Bet LMS",
  },
  icons: {
    icon: "/assets/logo.png",
  },
};

const lmsStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://gubaye.org/#organization",
      name: "Gubaye Bet",
      alternateName: ["Gubaye LMS", "Orthodox Learning Management System"],
      url: "https://gubaye.org",
      logo: "https://gubaye.org/assets/logo.png",
      email: "supportgubaye@gmail.com",
      description:
        "Digital Learning Management System for the Ethiopian Orthodox Tewahedo Church preserving ancient wisdom through modern online learning.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Debre Berhan / Addis Ababa",
        addressCountry: "ET",
      },
    },
    {
      "@type": "SoftwareApplication",
      name: "Gubaye Bet LMS",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      creator: {
        "@type": "Organization",
        name: "Nehemiah Open Source Community",
        alternateName: "ነህምያ Open Source Community",
        url: "https://www.eotcopensource.com",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} ${manrope.variable} ${pacifico.variable} ${notoEthiopic.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(lmsStructuredData) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FCFAF5] text-[#292907] dark:bg-[#14180f] dark:text-[#ece9dd]">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <BrandingProvider>
            <GoogleProvider>
              <AuthProvider>
                <LanguageProvider>
                  {children}
                  <CookieConsentBanner />
                  <Toaster position="top-right" richColors closeButton />
                </LanguageProvider>
              </AuthProvider>
            </GoogleProvider>
          </BrandingProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
