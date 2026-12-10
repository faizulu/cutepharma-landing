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
  title: "CutePharmaJobs – Post and Search Pharma Jobs in India",
  description:
    "Search sales, PMT, medical affairs, QA, regulatory and manufacturing jobs across India. Candidates register here. Employers post vacancies in a separate portal.",
  openGraph: {
    title: "CutePharmaJobs – Pharma Jobs in India",
    description:
      "Post and search pharma jobs across India. Candidate-first registration for sales, PMT, QA, regulatory and more.",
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
