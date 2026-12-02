import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CutePharmaJobs – Pharma & Healthcare Job Portal",
  description:
    "India's pharma job portal for candidates. Browse Medical Representative, ABM, RSM, ZSM, NSM and more. Register as a candidate to apply.",
  openGraph: {
    title: "CutePharmaJobs – Candidate Job Portal",
    description:
      "Find verified pharma jobs across India. Candidates register here.",
    url: "https://www.cutepharmajobs.com/",
    siteName: "CutePharmaJobs",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-page font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
