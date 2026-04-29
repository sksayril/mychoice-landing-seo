import { Inter, Merriweather } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const merriweather = Merriweather({ 
  weight: ['300', '400', '700', '900'], 
  subsets: ["latin"],
  variable: "--font-merriweather"
});

export const metadata = {
  title: "MyChoice | Premium Cooking Oils",
  description: "Experience the authentic taste of health and purity with MyChoice Cooking Oils. 100% natural and cold-pressed.",
};

import OilDrops from "@/components/OilDrops";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${merriweather.variable} font-sans antialiased relative`}>
        <OilDrops />
        {children}
      </body>
    </html>
  );
}
