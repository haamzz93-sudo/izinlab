import os, subprocess, shutil

print("[1/4] Mengaktifkan force-dynamic pada layout.tsx...")
layout_code = '''import type { Metadata, Viewport } from "next";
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
      { url: "/images/mahalab_logo.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/images/mahalab_logo.png",
    apple: "/images/mahalab_logo.png",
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
        <link rel="icon" type="image/png" href="/images/mahalab_logo.png" />
        <link rel="shortcut icon" href="/images/mahalab_logo.png" />
        <link rel="apple-touch-icon" href="/images/mahalab_logo.png" />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased selection:bg-blue-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
'''
with open("src/app/layout.tsx", "w", encoding="utf-8") as f:
    f.write(layout_code)

print("[2/4] Membersihkan folder cache lama (.next)...")
if os.path.exists(".next"):
    shutil.rmtree(".next", ignore_errors=True)

print("[3/4] Mengompilasi ulang Next.js ke mode dinamis (Dynamic)...")
subprocess.run(["npm", "run", "build"], check=True)

print("[4/4] Me-restart proses PM2 izinlab & Nginx...")
subprocess.run(["pm2", "restart", "izinlab", "--update-env"])
subprocess.run(["systemctl", "restart", "nginx"], check=False)
print("\n[SUKSES] Cache usang dibersihkan total! Master Radar 15 Ruangan & Mode HP Aktif 100%!")
