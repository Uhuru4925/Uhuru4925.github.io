import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Gracious Khonje — Software, Web, Game Dev & 3D Animator",
  description:
    "Portfolio of Gracious Khonje — Full-stack Web & Software Developer, Game Developer, and Blender 3D Animator.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="bg-[#0b0b0b] text-neutral-100 font-sans antialiased selection:bg-orange-500/30 selection:text-orange-200 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}