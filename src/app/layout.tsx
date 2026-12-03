import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://lse.unand.ac.id"),
  title: "Laboratory of System Enterprise (LSE) | Jurusan Sistem Informasi",
  description: "Website profil resmi Laboratory of System Enterprise (LSE). Pusat pembelajaran dan riset sistem enterprise pada bidang Enterprise Resource Planning (ERP) dan Manajemen Proses Bisnis (MPB).",
  keywords: ["Laboratory of System Enterprise", "LSE", "Sistem Enterprise", "ERP", "SAP S/4HANA", "Odoo", "Manajemen Proses Bisnis", "BPMN", "Sistem Informasi"],
  icons: {
    icon: "/images/lse-logo.png",
    shortcut: "/images/lse-logo.png",
    apple: "/images/lse-logo.png",
  },
  openGraph: {
    title: "Laboratory of System Enterprise (LSE)",
    description: "Pusat pembelajaran & riset Enterprise Resource Planning (ERP) dan Manajemen Proses Bisnis.",
    images: ["/images/lse-logo.png"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.cdnfonts.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Nunito:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.cdnfonts.com/css/coolvetica" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-lse-maroon-rich selection:text-lse-cream">
        {children}
      </body>
    </html>
  );
}
