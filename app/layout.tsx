import type { Metadata } from "next";
import { Stack_Sans_Headline } from "next/font/google";
import "./globals.css";

const stackSans = Stack_Sans_Headline({
  variable: "--font-stack-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://urbanistica.wtf"),

  title: {
    default: "Urbanistica | Creative Agency for Branding, Web Design & Marketing",
    template: "%s | Urbanistica",
  },

  description:
    "Urbanistica is a creative agency helping ambitious brands grow through branding, websites, social media management, content creation and digital marketing.",

  applicationName: "Urbanistica",

  keywords: [
    "Urbanistica",
    "Creative Agency",
    "Branding",
    "Brand Identity",
    "Web Design",
    "Website Development",
    "Social Media Management",
    "Graphic Design",
    "Digital Marketing",
    "Content Creation",
    "Creative Studio",
    "Marketing Agency",
    "Kosovo",
    "Gjilan",
  ],

  authors: [
    {
      name: "Urbanistica",
      url: "https://urbanistica.wtf",
    },
  ],

  creator: "Urbanistica",
  publisher: "Urbanistica",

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

  alternates: {
    canonical: "https://urbanistica.wtf",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://urbanistica.wtf",
    siteName: "Urbanistica",

    title: "Urbanistica | Creative Agency for Branding, Web Design & Marketing",

    description:
      "Urbanistica is a creative agency helping ambitious brands grow through branding, websites, social media management, content creation and digital marketing.",

    images: [
      {
        url: "/open.png",
        width: 1200,
        height: 630,
        alt: "Urbanistica Creative Agency",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Urbanistica | Creative Agency for Branding, Web Design & Marketing",

    description:
      "Urbanistica is a creative agency helping ambitious brands grow through branding, websites, social media management, content creation and digital marketing.",

    images: ["/open.png"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/og-image.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={stackSans.variable}
    >
      <body className="relative bg-black text-white">
        {children}
      </body>
    </html>
  );
}