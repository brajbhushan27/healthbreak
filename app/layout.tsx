import type { Metadata } from "next";
import { Archivo, Bodoni_Moda } from "next/font/google";
import SmoothScroll from "./component/SmoothScroll";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  variable: "--font-archivo",
  display: "swap",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Healthy Break | Flame-grilled sourdough in Agra",
  description:
    "72-hour sourdough, house-smoked meats and farm produce, grilled over open flame. Order ahead on WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${bodoni.variable} antialiased`}
    >
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
