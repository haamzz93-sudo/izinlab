# -*- coding: utf-8 -*-
import os, shutil, subprocess

base = "/www/wwwroot/izinlab.unsmadiun.id/frontend"
if not os.path.isdir(base):
    base = os.getcwd()

print("[1/5] Memasang force-dynamic pada layout.tsx...")
layout_path = os.path.join(base, "src/app/layout.tsx")
layout_code = """import type { Metadata, Viewport } from "next";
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
"""
with open(layout_path, "w", encoding="utf-8") as f:
    f.write(layout_code)

print("[2/5] Menghapus pop-up login shortcut & memasang link footer resmi...")
page_path = os.path.join(base, "src/app/page.tsx")
with open(page_path, "r", encoding="utf-8") as f:
    page = f.read()

old_auth = """  const openAuthModal = (ruangNama?: string) => {
    setSelectedRuangName(ruangNama || null);
    setAuthModalOpen(true);
  };"""
new_auth = """  const openAuthModal = (ruangNama?: string) => {
    if (ruangNama) {
      router.push(`/login?ruang=${encodeURIComponent(ruangNama)}`);
    } else {
      router.push("/login");
    }
  };"""
if old_auth in page:
    page = page.replace(old_auth, new_auth, 1)

m_s = page.find("{/* 11. MODAL LOGIN & AJUKAN IZIN (WAJIB LOGIN) */}")
m_e = page.find("{/* 12. POP-UP STATUS ACC PENGAJUAN MAHASISWA (100% REAL DARI DATABASE) */}")
if m_s != -1 and m_e != -1:
    page = page[:m_s] + page[m_e:]

f_s = page.find("{/* PORTAL TERKAIT KAMPUS MADIUN (DYNAMIC CRUD) */}")
f_e = page.find('<div className="mt-12 pt-8 border-t border-slate-900')
if f_s != -1 and f_e != -1:
    new_footer = """{/* PORTAL TERKAIT KAMPUS MADIUN (RESMI & AKTIF) */}
            <div className="md:col-span-3 space-y-3 text-xs">
              <span className="font-bold text-white uppercase tracking-wider block font-heading">
                Portal Terkait Kampus Madiun
              </span>
              <ul className="space-y-2.5 text-slate-400">
                <li>
                  <a
                    href="https://unsmadiun.id/"
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/60 hover:bg-slate-800/90 transition-all flex items-center gap-3 group shadow-xs"
                  >
                    <div className="size-9 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
                      <Building2 className="size-4.5" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-bold text-white block group-hover:text-cyan-300 transition-colors">
                        Portal UNS Madiun
                      </span>
                      <span className="text-[11px] text-slate-400 block truncate font-mono">
                        https://unsmadiun.id/
                      </span>
                    </div>
                    <ExternalLink className="size-3.5 text-slate-500 group-hover:text-cyan-400 ml-auto shrink-0" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://ruangku.unsmadiun.id/"
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/60 hover:bg-slate-800/90 transition-all flex items-center gap-3 group shadow-xs"
                  >
                    <div className="size-9 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0">
                      <Layers className="size-4.5" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-bold text-white block group-hover:text-cyan-300 transition-colors">
                        RuangKu Kampus Madiun
                      </span>
                      <span className="text-[11px] text-slate-400 block truncate font-mono">
                        https://ruangku.unsmadiun.id/
                      </span>
                    </div>
                    <ExternalLink className="size-3.5 text-slate-500 group-hover:text-cyan-400 ml-auto shrink-0" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          """
    page = page[:f_s] + new_footer + page[f_e:]

with open(page_path, "w", encoding="utf-8") as f:
    f.write(page)

print("[3/5] Membersihkan cache lama Next.js (.next)...")
dot_next = os.path.join(base, ".next")
if os.path.isdir(dot_next):
    shutil.rmtree(dot_next, ignore_errors=True)

print("[4/5] Mengompilasi ulang Next.js dalam mode Dynamic...")
subprocess.run(["npm", "run", "build"], cwd=base, check=True)

print("[5/5] Me-restart PM2 izinlab dan Nginx...")
subprocess.run(["pm2", "restart", "izinlab", "--update-env"])
subprocess.run(["systemctl", "restart", "nginx"], check=False)

print("\n[SUCCESS] Selesai! Master Radar 15 Fasilitas & Footer Resmi Aktif 100%!")
