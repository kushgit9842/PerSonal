import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ui/ThemeProvider";

// Runs before first paint to set the theme, preventing a flash of the wrong
// theme. Reads the saved choice, falling back to the OS preference.
const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("portfolio-theme");
    var theme = stored === "light" || stored === "dark"
      ? stored
      : (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
`;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kushagra Kaushal | Full Stack Developer Portfolio",
  description:
    "Full Stack Developer specializing in React, TypeScript, Node.js, and cloud architectures. Explore my projects, skills, and experience building exceptional digital products.",
  keywords: [
    "Full Stack Developer",
    "React",
    "TypeScript",
    "Next.js",
    "Portfolio",
    "Software Engineer",
  ],
  authors: [{ name: "Kushagra Kaushal" }],
  openGraph: {
    title: "Kushagra Kaushal | Full Stack Developer Portfolio",
    description:
      "Explore my work in building performant, accessible, and visually stunning web applications.",
    type: "website",
    locale: "en_US",
    siteName: "Kushagra Kaushal Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kushagra Kaushal | Full Stack Developer",
    description:
      "Full Stack Developer building exceptional digital experiences.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${inter.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
