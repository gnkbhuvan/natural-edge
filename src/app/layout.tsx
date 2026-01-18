import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Natural Edge - Find What Comes Easy to You",
  description: "5 minutes to uncover what makes you exceptional. No long tests. No personality boxes. Just your real patterns discovered through energy, flow, and what others already see in you.",
  keywords: ["talent assessment", "career guidance", "ADHD friendly", "strengths finder", "flow state", "natural talents"],
  openGraph: {
    title: "Natural Edge - Find Your Natural Edge",
    description: "5-minute talent assessment for people who hate tests. Find your edge without the corporate vibes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Lilita+One&family=Permanent+Marker&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
