import type { Metadata } from "next";
import "./globals.css";
import { CountryProvider } from "@/components/CountryContext";
import AppShell from "@/components/AppShell";

export const metadata: Metadata = {
  title: "Lúmina ERP · Dispositivos médicos oftalmológicos",
  description: "ERP B2B multipaís para droguería e importadora de dispositivos oftalmológicos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body style={{ ["--font-sans" as any]: "'Inter', system-ui, sans-serif" }}>
        <CountryProvider>
          <AppShell>{children}</AppShell>
        </CountryProvider>
      </body>
    </html>
  );
}
