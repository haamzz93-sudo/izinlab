import type { Metadata, Viewport } from "next";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-heading",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0f172a",
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Izin Akses Lab & Ruangan Mahasiswa — UNS Kampus Madiun",
  description: "Portal mandiri pengajuan izin penggunaan laboratorium dan ruang kuliah mahasiswa di luar jam perkuliahan reguler UNS Kampus Madiun.",
  icons: {
    icon: [
      { url: "/images/izinlab_logo_i.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/images/izinlab_logo_i.png",
    apple: "/images/izinlab_logo_i.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${plusJakarta.variable} scroll-smooth`}
    >
      <head>
        <link rel="icon" type="image/png" href="/images/izinlab_logo_i.png" />
        <link rel="shortcut icon" href="/images/izinlab_logo_i.png" />
        <link rel="apple-touch-icon" href="/images/izinlab_logo_i.png" />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased selection:bg-blue-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
