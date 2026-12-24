import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";

/** Structure, headings, UI and code. */
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

/** Long-form reading: paragraphs, project descriptions, case studies. */
export const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

export const fontVariables = `${jetbrainsMono.variable} ${plexSans.variable}`;
