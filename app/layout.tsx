import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Johnpop Event Center | Premium Event Venue in Ota, Ogun State",
  description:
    "Johnpop Event Center is Ota's premier event venue offering elegant indoor banquet halls and spacious outdoor areas for weddings, birthdays, corporate events and more. Open 24 hours.",
  keywords: [
    "Johnpop Event Center",
    "Event venue Ota",
    "Event center Ogun State",
    "Wedding venue Ota",
    "Banquet hall Ota",
    "Birthday event hall Nigeria",
    "Corporate event Ota",
  ],
  openGraph: {
    title: "Johnpop Event Center | Premium Event Venue in Ota, Ogun State",
    description:
      "Experience world-class events at Johnpop Event Center — ample parking, indoor & outdoor halls, and seamless hosting in the heart of Ota.",
    url: "https://johnpopeventcenter.com",
    type: "website",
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
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)] font-sans">
        {children}
      </body>
    </html>
  );
}
