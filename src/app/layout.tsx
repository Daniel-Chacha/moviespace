import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono , Italianno} from "next/font/google";
import "./globals.css";
import { Analytics } from '@vercel/analytics/next';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const italianno = Italianno({
  variable: "--font-italianno",
  subsets: ["latin"],
  weight: '400',
})

export const metadata: Metadata = {
  title: "Movie Prime",
  description: "A website for watching movies ,series , anime and animations",
};

// Dark browser chrome (mobile address bar, overscroll) to match the site.
export const viewport: Viewport = {
  themeColor: "#030001",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ colorScheme: "dark" }}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${italianno.variable} antialiased `}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
