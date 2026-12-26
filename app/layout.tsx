import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geist = localFont({
  src: "./fonts/geist.woff2",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "News Agent | Tech & AI news on Telegram",
  description:
    "Explore Pritam Awatade’s open-source Telegram bot for tech and AI news. Try a sample digest and learn how to run your own bot.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={geist.className}>{children}</body>
    </html>
  );
}
