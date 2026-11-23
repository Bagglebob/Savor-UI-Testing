import type { Metadata, Viewport } from "next";
import { Libre_Baskerville, Outfit } from "next/font/google";
import "./globals.css";

// Outfit is the body font in the Figma design; it is a variable font, so no weight list is needed
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

// Libre Baskerville is the serif used for headlines and venue names; it is not variable, so the weight is required
const libreBaskerville = Libre_Baskerville({
  variable: "--font-serif",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Savor",
  description: "Pick a place you'd love, then meet someone who shares your taste.",
};

// Match the phone's width so testers on a phone see the real mobile layout, not a zoomed-out page
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${libreBaskerville.variable}`}>
      <body>
        <div className="phone">{children}</div>
      </body>
    </html>
  );
}
