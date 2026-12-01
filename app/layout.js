import { Inter } from "next/font/google";
import { NavbarDemo } from "@/app/_components/Navbar";
import { ThemeProvider } from "next-themes";
import Footer from "@/app/_components/Footer";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import "./globals.css";

config.autoAddCss = false;

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const siteUrl = "https://kavin-abregana.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kavin Abregana — WordPress, Elementor & Front-End Developer",
    template: "%s | Kavin Abregana",
  },
  description:
    "Front-End & WordPress Developer based in Cebu, Philippines with 5+ years of experience building fast, conversion-driven websites with Elementor, React, Next.js, and 99% uptime.",
  keywords: [
    "Kavin Abregana",
    "Front-End Developer Philippines",
    "WordPress Developer Cebu",
    "Elementor Specialist",
    "Web Developer Remote Philippines",
    "React Next.js Developer",
    "Website Speed Optimization",
  ],
  authors: [{ name: "Kavin F. Abregana", url: siteUrl }],
  creator: "Kavin F. Abregana",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Kavin Abregana Portfolio",
    title: "Kavin Abregana — WordPress, Elementor & Front-End Developer",
    description:
      "5+ years building fast, reliable websites that turn visitors into customers. Specializing in WordPress, Elementor, React, and 99% uptime site maintenance.",
    images: [
      {
        url: "/og-image.png", // Add a 1200x630px preview image inside your /public folder
        width: 1200,
        height: 630,
        alt: "Kavin Abregana — Front-End & WordPress Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kavin Abregana — WordPress, Elementor & Front-End Developer",
    description:
      "Front-End & WordPress Developer with 5+ years of experience building fast, high-converting websites.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="overflow-y-scroll scroll-smooth"
      suppressHydrationWarning
    >
      <body className={`${inter.className} antialiased min-h-screen`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <NavbarDemo />
          <main className="w-full">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
