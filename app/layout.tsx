import type { Metadata } from "next";
import localFont from "next/font/local";
import LayoutWrapper from "@/components/LayoutWrapper";
import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { SanityLive } from "@/sanity/lib/live";
import { VisualEditing } from "next-sanity/visual-editing";
import { draftMode } from "next/headers";
import Script from "next/script";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = localFont({
  src: "../public/Font/Geist/Geist-VariableFont_wght.ttf",
  variable: "--font-geist-sans",
});

const halant = localFont({
  src: [
    {
      path: "../public/Font/Halant/Halant-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/Font/Halant/Halant-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/Font/Halant/Halant-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/Font/Halant/Halant-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/Font/Halant/Halant-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-halant",
});

export const metadata: Metadata = {
  title: "Arviro | AI Web Development & Startup Solutions in India",
  description: "Arviro is a premier software development agency in India specializing in AI-driven web development, mobile apps, and custom machine learning solutions. We build scalable, high-performance digital systems for startups and businesses. Based in Nashik, Maharashtra.",
  keywords: ["AI development India", "Startup software solutions", "Custom web development", "Machine learning services", "Mobile app development Nashik", "Digital transformation", "Arviro tech solutions"],
  authors: [{ name: "Arviro" }],
  creator: "Arviro",
  publisher: "Arviro",
  openGraph: {
    title: "Arviro | AI Web Development & Startup Solutions in India",
    description: "Expert AI website development, mobile apps, and custom software solutions for startups. Transform your digital vision into reality with Arviro.",
    url: "https://www.arviro.in",
    siteName: "Arviro",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arviro | AI Web Development & Startup Solutions in India",
    description: "Expert software engineering for the modern digital era.",
  },
  icons: {
    icon: [
      { media: '(prefers-color-scheme: light)', url: '/arviro-light.ico' },
      { media: '(prefers-color-scheme: dark)', url: '/arviro-dark.ico' },
    ],
  },
  alternates: {
    canonical: "https://www.arviro.in",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", inter.variable)}>
      <head>
        {/* Google Analytics Tag */}
        <Script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=G-D7KRDSVWYR`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-D7KRDSVWYR');
          `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${halant.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
        <SanityLive />
        {(await draftMode()).isEnabled && <VisualEditing />}
      </body>
    </html>
  );
}
