"use client";

import React from "react";
import { ShieldCheck, CheckCircle2, MessageSquare, PhoneCall, ExternalLink } from "lucide-react";

interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  return (
    <footer
      className="mt-auto bg-amber-400/90 dark:bg-amber-500/85 backdrop-blur-2xl border-t border-amber-300/80 dark:border-amber-400/40 text-slate-950 py-2.5 px-4 sm:px-6 shadow-[0_-8px_32px_rgba(245,158,11,0.2),inset_0_1px_0_rgba(255,255,255,0.7)] text-[11px] font-semibold transition-all select-none"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        {/* Kiri: SOP Regulasi Jam Akses Kampus */}
        <div className="flex items-center gap-2 text-[10px] text-slate-950 font-bold w-full sm:w-auto justify-center sm:justify-start">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-300/60 dark:bg-white/20 border border-amber-500/30 dark:border-white/30 backdrop-blur-xs text-center sm:text-left">
            <ShieldCheck className="size-3.5 text-slate-950 shrink-0" />
            <span className="sm:hidden">SOP: 17.15&ndash;21.00 WIB | Wknd: 08.00&ndash;20.00 WIB</span>
            <span className="hidden sm:inline">SOP Jam Malam: 17.15&ndash;21.00 WIB (Senin&ndash;Jumat) &bull; Akhir Pekan: 08.00&ndash;20.00 WIB</span>
          </div>
        </div>

        {/* Kanan: Identitas Kampus & Pos Keamanan */}
        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-1.5 sm:gap-2 text-[10px] text-slate-900 font-bold w-full sm:w-auto">
          <span className="px-2 sm:px-2.5 py-0.5 rounded-lg bg-white/25 border border-white/40 backdrop-blur-xs text-[9px] sm:text-[10px]">
            Pos Keamanan: <strong className="font-mono text-slate-950 font-black">Ext. 102</strong>
          </span>
          <span className="text-amber-700/60 hidden sm:inline">&bull;</span>
          <span className="drop-shadow-xs text-center sm:text-left text-[10px]">
            &copy; {new Date().getFullYear()} MahaLab PASS &bull; <span className="hidden sm:inline">Universitas Sebelas Maret (Kampus Caruban Madiun)</span><span className="sm:hidden">UNS Madiun</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
