import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/lib/store";
import { ProtoBar, Toasts } from "@/components/chrome";

export const metadata: Metadata = {
  title: { default: "Essie Rewane — Autism Self-Help Guide", template: "%s · Essie Rewane" },
  description: "Practical, compassionate guidance for families living with autism. Author of the Autism Self-Help Guide.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;1,6..72,300;1,6..72,400&display=swap" rel="stylesheet" />
      </head>
      <body>
        <AppProvider>{children}<ProtoBar /><Toasts /></AppProvider>
      </body>
    </html>
  );
}
