"use client";

import React, { useState, useEffect } from "react";
import { ShieldCheck, Cookie, X, Check, Lock } from "lucide-react";

interface CookieBannerProps {
  darkMode: boolean;
}

export default function CookieBanner({ darkMode }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("aksesku_cookie_consent");
    if (!accepted) {
      // Tampilkan banner setelah sedikit jeda agar halus
      const timer = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("aksesku_cookie_consent", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Pemberitahuan Cookie dan Keamanan Sesi"
      className="fixed bottom-12 right-4 sm:right-6 max-w-md w-[calc(100%-2rem)] z-50 animate-in fade-in slide-in-from-bottom-6 duration-300 select-none"
    >
      <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-2xl p-4 sm:p-5 transition-all space-y-3">
        {/* Header Banner */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="size-9 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-cyan-300 flex items-center justify-center shrink-0 shadow-xs border border-blue-200/60 dark:border-blue-800/60">
              <ShieldCheck className="size-4.5 text-blue-950 dark:text-cyan-300" />
            </div>
            <div>
              <h2 className="font-heading font-extrabold text-xs text-slate-900 dark:text-white leading-tight">
                Pemberitahuan Cookie &amp; Sesi Keamanan
              </h2>
              <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 block mt-0.5">
                Autentikasi SSO UNS Kampus Madiun
              </span>
            </div>
          </div>
          <button
            onClick={() => setVisible(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Tutup Sementara"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Deskripsi Kebijakan */}
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
          Portal ini menggunakan cookie sesi terenkripsi untuk mengamankan token Google Workspace (
          <code className="text-[11px] font-mono font-bold text-blue-900 dark:text-cyan-300 bg-blue-50 dark:bg-blue-950/80 px-1 py-0.5 rounded">
            @student.uns.ac.id
          </code>
          ), memverifikasi gate pass pos satpam, dan mempercepat alur persetujuan laboratorium.
        </p>

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium">
            <Lock className="size-3 text-emerald-600" />
            <span>Terenkripsi SSL 256-bit</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAccept}
              className="px-3.5 py-1.5 rounded-xl bg-blue-950 dark:bg-blue-800 hover:bg-blue-900 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              <Check className="size-3.5 text-amber-400" />
              <span>Setujui &amp; Lanjutkan</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
