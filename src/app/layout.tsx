import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Crunchbase | Discover Companies, Investors & Funding Rounds',
  description: 'Access verified data on millions of companies, investors, and funding rounds to make smarter business decisions. The world\'s most trusted startup database.',
  keywords: ["Crunchbase, business intelligence, startups, investors, funding, venture capital, entrepreneurs, market research, competitive intelligence"],
  openGraph: {
    "title": "Crunchbase | Discover Companies, Investors & Funding Rounds",
    "description": "Access verified data on millions of companies, investors, and funding rounds to make smarter business decisions. The world's most trusted startup database.",
    "url": "https://www.crunchbase.com",
    "siteName": "Crunchbase",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/pensive-man-office_23-2147669292.jpg",
        "alt": "Crunchbase digital dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Crunchbase | Discover Companies, Investors & Funding Rounds",
    "description": "Access verified data on millions of companies, investors, and funding rounds to make smarter business decisions. The world's most trusted startup database.",
    "images": [
      "http://img.b2bpic.net/free-photo/pensive-man-office_23-2147669292.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} ${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
