import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";


const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Tsenku Hiking Club - Ghana's Premier Hiking Community",
    template: "%s | Tsenku Hiking Club",
  },
  description:
    "Join Tsenku Hiking Club for epic hiking adventures across Ghana. Experience the ultimate endurance challenge with our Madness Walk 2025 - 52km from Dansoman to Obosomase. Hiking events, training walks, and outdoor adventures.",
  keywords: [
    "hiking Ghana",
    "Tsenku Hiking Club",
    "Madness Walk 2025",
    "hiking events Ghana",
    "outdoor adventures",
    "endurance challenge",
    "Dansoman to Obosomase",
    "hiking community",
    "Ghana hiking trails",
    "adventure sports Ghana",
    "hiking club Accra",
    "night hiking",
    "hiking training",
  ],
  authors: [{ name: "Tsenku Hiking Club" }],
  creator: "Tsenku Hiking Club",
  publisher: "Tsenku Hiking Club",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://tsenkuhikingclub.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Tsenku Hiking Club - Ghana's Premier Hiking Community",
    description:
      "Join us for epic hiking adventures across Ghana. Experience the ultimate Madness Walk 2025 - 52km endurance challenge from Dansoman to Obosomase.",
    url: "https://tsenkuhikingclub.com",
    siteName: "Tsenku Hiking Club",
    images: [
      {
        url: "/events/madness-walk-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Tsenku Hiking Club - Madness Walk 2025 Hero Image",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tsenku Hiking Club - Ghana's Premier Hiking Community",
    description:
      "Join us for epic hiking adventures across Ghana. Experience the ultimate Madness Walk 2025 - 52km endurance challenge.",
    images: ["/events/madness-walk-hero.jpg"],
    creator: "@tsenkuhiking",
  },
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
  category: "Sports & Recreation",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
