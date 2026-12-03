import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL || "http://localhost:3000"), // Netlify sets URL automatically
  title: "Olla's Recipe Book | Vaurolla Azzahra",
  description:
    "Portfolio of Vaurolla Azzahra, Informatics student at Universitas Multimedia Nusantara, building frontend and mobile experiences.",
  icons: { icon: "/assets/favicon.svg" },
  openGraph: {
    title: "Olla's Recipe Book | Vaurolla Azzahra",
    description: "Frontend, mobile and software engineering portfolio.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=DM+Sans:wght@400;500;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
