import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { LayoutGroup } from "framer-motion";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import Atmosphere from "@/components/Atmosphere";

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brx-varun.github.io/-varun-portfolio/"),
  title: "Varun | Aspiring AI/ML Engineer",
  description:
    "Portfolio of Varun, a Diploma in CSE student at KPGU working toward a career in AI/ML engineering and web-based AI tools.",
  keywords: [
    "Varun",
    "Aspiring AI/ML Engineer",
    "AI/ML",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Portfolio",
  ],
  openGraph: {
    url: "https://brx-varun.github.io/-varun-portfolio/",
    title: "Varun | Aspiring AI/ML Engineer",
    description:
      "A Diploma in CSE student at KPGU working toward AI/ML engineering and building useful AI tools for the web.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased ${geist.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LayoutGroup id="portfolio-brand">
            <Preloader />
            <Atmosphere />
            <SmoothScroll>
              <CustomCursor />
              <Navbar />
              <main>{children}</main>
            </SmoothScroll>
          </LayoutGroup>
        </ThemeProvider>
      </body>
    </html>
  );
}

