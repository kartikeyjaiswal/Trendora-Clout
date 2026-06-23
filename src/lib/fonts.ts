import { Playfair_Display, Montserrat } from "next/font/google";

// Headings — editorial luxury serif (per brand board)
export const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

// Body / UI — clean modern sans (per brand board)
export const sans = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});
