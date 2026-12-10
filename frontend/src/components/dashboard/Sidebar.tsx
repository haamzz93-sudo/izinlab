"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FileText,
  UserCheck,
  Shield,
  MessageSquare,
  Building2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Settings,
  Moon,
  Sun,
  RotateCcw,
  SlidersHorizontal,
  LogOut,
  Check,
  GraduationCap,
  Users,
  ShieldAlert,
  X,
  LayoutDashboard,
  PenTool,
} from "lucide-react";
import { ActiveMenu, Role } from "./types";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activeMenu: ActiveMenu;
  setActiveMenu: (menu: ActiveMenu) => void;
  currentRole: Role;
  switchRole: (role: Role) => void;
  pendingCount: number;
  darkMode: boolean;
  onOpenSettings: () => void;
  onToggleDarkMode: () => void;
  studentProfile?: {
    nama: string;
    nim: string;
    email: string;
    prodi?: string;
    no_wa?: string;
  };
  onOpenProfileSetup?: () => void;
  onLogout?: () => void;
}

// KOMPONEN TOMBOL NAVIGASI DENGAN EFEK LIQUID GLASS & MICRO-ANIMATION
interface LiquidNavButtonProps {
  onClick: () => void;
  isActive: boolean;
  title: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number | string;
  badgeColor?: "amber" | "blue" | "emerald";
  sidebarOpen: boolean;
}

function LiquidNavButton({
  onClick,
  isActive,
  title,
  label,
  icon: Icon,
  badge,
  badgeColor = "amber",
  sidebarOpen,
}: LiquidNavButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`w-full group flex items-center ${
        sidebarOpen ? "gap-3 px-3 py-2.5" : "justify-center size-11 mx-auto"
      } rounded-2xl text-xs font-bold transition-all duration-300 relative overflow-hidden cursor-pointer select-none ${
        isActive
          ? "bg-gradient-to-r from-blue-950 via-blue-900 to-blue-950 text-white font-extrabold shadow-[0_8px_20px_-4px_rgba(23,37,84,0.45),inset_0_1px_0_0_rgba(255,255,255,0.25)] border border-blue-800/80 ring-1 ring-white/20 backdrop-blur-md"
          : "bg-white/65 dark:bg-slate-800/40 hover:bg-white/95 dark:hover:bg-slate-800/85 text-slate-700 dark:text-slate-200 hover:text-blue-950 dark:hover:text-white border border-white/80 dark:border-white/10 shadow-[0_2px_8px_rgba(0,0,0,0.03),inset_0_1px_0_0_rgba(255,255,255,0.85)] hover:shadow-[0_8px_20px_-4px_rgba(30,64,175,0.15),inset_0_1px_0_0_rgba(255,255,255,1)] backdrop-blur-md hover:-translate-y-0.5 active:translate-y-0"
      }`}
    >
      {/* Animasi Sapuan Kilau Kaca Cair (Liquid Sheen Sweep) Saat Hover */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 dark:via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />

      {/* Garis Refleksi Emas Specular Atas Saat Aktif */}
      {isActive && (
        <span className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-300/80 to-transparent" />
      )}

      {/* Squircle Kaca Frosted untuk Wadah Ikon */}
      <div
        className={`size-7 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 ${
          isActive
            ? "bg-white/15 text-amber-400 border border-white/25 shadow-inner"
            : "bg-blue-50/85 dark:bg-slate-800/80 text-blue-900 dark:text-blue-400 group-hover:bg-blue-100/90 dark:group-hover:bg-blue-950/90 group-hover:text-blue-950 dark:group-hover:text-cyan-300 border border-blue-100/70 dark:border-slate-700/60 shadow-2xs"
        }`}
      >
        <Icon className="size-4" />
      </div>

      {sidebarOpen && (
        <div className="flex items-center justify-between flex-1 min-w-0">
          <span className="truncate">{label}</span>
          {badge !== undefined && (
            <span
              className={`size-5 rounded-full text-[10px] font-black flex items-center justify-center shadow-xs shrink-0 ml-1.5 ${
                badgeColor === "amber"
                  ? "bg-amber-400 text-slate-950 ring-2 ring-amber-300/50"
                  : badgeColor === "emerald"
                  ? "bg-emerald-500 text-white"
                  : "bg-blue-600 text-white"
              }`}
            >
              {badge}
            </span>
          )}
        </div>
      )}

      {/* Titik Indikator Menyala di Sebelah Kanan Saat Aktif */}
      {isActive && sidebarOpen && (
        <span className="size-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(250,204,21,0.9)] shrink-0 ml-1 animate-pulse" />
      )}
    </button>
  );
}

export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  activeMenu,
  setActiveMenu,
  currentRole,
  switchRole,
  pendingCount,
  darkMode,
  onOpenSettings,
  onToggleDarkMode,
  studentProfile,
  onOpenProfileSetup,
  onLogout,
}: SidebarProps) {
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const roleDropdownRef = useRef<HTMLDivElement>(null);
  const [unseenPendingCount, setUnseenPendingCount] = useState(0);

  useEffect(() => {
    const storageKey = "verifikasi_seen_pending_count";
    const rawSeen = typeof window !== "undefined" ? localStorage.getItem(storageKey) : null;
    const seen = rawSeen !== null ? Number(rawSeen) : 0;

    if (activeMenu === "verifikasi") {
      localStorage.setItem(storageKey, String(pendingCount));
      setUnseenPendingCount(0);
      return;
    }

    if (pendingCount > seen) {
      setUnseenPendingCount(pendingCount - seen);
    } else {
      if (pendingCount < seen) {
        localStorage.setItem(storageKey, String(pendingCount));
      }
      setUnseenPendingCount(0);
    }
  }, [pendingCount, activeMenu]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (roleDropdownRef.current && !roleDropdownRef.current.contains(e.target as Node)) {
        setRoleDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const roleOptions: { key: Role; label: string; desc: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: "mahasiswa", label: "Mahasiswa (Google SSO)", desc: "Praktikum & Tugas Akhir", icon: GraduationCap },
    { key: "kahim", label: "Ketua HIMA (Ormawa)", desc: "Peminjaman Aula & Ruang", icon: Users },
    { key: "dosen_pembimbing", label: "Dosen Pembimbing TA", desc: "Verifikasi Lab & Riset Kalab", icon: UserCheck },
    { key: "pembina_hima", label: "Dosen Pembina HIMA", desc: "Verifikasi Kegiatan Ormawa", icon: UserCheck },
    { key: "satpam", label: "Petugas Keamanan (Satpam)", desc: "Pos Gerbang & Scan Check-In", icon: Shield },
    { key: "super_admin", label: "Super Admin (Full Akses)", desc: "Master Data, User & WA Gateway", icon: ShieldAlert },
  ];

  // Filter wewenang tampilan menu berdasarkan role aktif
  const isSuper = currentRole === "super_admin" || currentRole === "admin";
  const isDosen = currentRole === "dosen_pembimbing" || currentRole === "pembina_hima";
  const isSatpam = currentRole === "satpam";
  const isMahasiswa = !isDosen && !isSatpam && !isSuper; // Mahasiswa, Kahim, Civitas & Akun tanpa role setara sebagai pemohon

  const canSeeAjukan = isMahasiswa || isSuper;
  const canSeeDaftarIzin = true; // Semua role bisa melihat daftar izin terkait
  const canSeeVerifikasi = isDosen || isSuper;
  const canSeeSatpam = isSatpam || isSuper;
  const canSeeWaLog = isSuper; // KHUSUS ADMIN: Dosen dan Satpam tidak melihat log WAG
  const canSeeMonitoring = true; // Radar 15 Ruangan bisa dilihat semua pihak
  const canSeeSuperAdmin = isSuper; // KHUSUS SUPER ADMIN!

  const currentRoleMeta = roleOptions.find((r) => r.key === currentRole) || roleOptions[0];

  const getDashboardLabel = () => {
    switch (currentRole) {
      case "mahasiswa":
        return "Dashboard Mahasiswa";
      case "kahim":
        return "Dashboard Kahim HIMA";
      case "dosen_pembimbing":
        return "Dashboard Dosen TA";
      case "pembina_hima":
        return "Dashboard Pembina HIMA";
      case "satpam":
        return "Dashboard Pos Satpam";
      case "super_admin":
      case "admin":
        return "Dashboard Super Admin";
      default:
        return "Dashboard Utama";
    }
  };

  const handleNavClick = (menu: ActiveMenu) => {
    setActiveMenu(menu);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  const handleProfileSetupClick = () => {
    if (onOpenProfileSetup) {
      onOpenProfileSetup();
    }
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 lg:hidden transition-opacity duration-300"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 h-screen flex flex-col justify-between select-none overflow-hidden transition-all duration-300 backdrop-blur-2xl lg:relative lg:inset-auto lg:top-0 lg:z-20 lg:shrink-0 ${
          sidebarOpen
            ? "w-72 sm:w-80 lg:w-64 translate-x-0 visible pointer-events-auto shadow-2xl lg:shadow-[4px_0_24px_-4px_rgba(15,23,42,0.06)]"
            : "w-0 lg:w-20 -translate-x-full lg:translate-x-0 invisible lg:visible pointer-events-none lg:pointer-events-auto shadow-none lg:shadow-[4px_0_24px_-4px_rgba(15,23,42,0.06)]"
        } ${
          darkMode
            ? "bg-slate-900/95 lg:bg-slate-900/85 border-slate-800/80 text-slate-100"
            : "bg-slate-50/95 lg:bg-slate-50/80 border-slate-200/80 text-slate-900"
        } border-r`}
      >
        {/* Ambient Glow Orbs di Belakang Kaca Transparan */}
        <div className="absolute -top-12 -left-12 size-36 rounded-full bg-blue-500/10 dark:bg-blue-600/15 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-12 size-40 rounded-full bg-amber-400/10 dark:bg-amber-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 size-36 rounded-full bg-blue-600/10 dark:bg-blue-700/15 blur-3xl pointer-events-none" />

        <div className="flex flex-col h-full relative z-10">
          {/* Header Logo Sidebar: Efek Liquid Glass & Border Kaca Halus */}
          <div
            className={`h-16 border-b ${
              darkMode ? "border-slate-800/70" : "border-slate-200/70"
            } flex items-center ${
              sidebarOpen ? "justify-between px-4" : "justify-center px-2"
            } bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl`}
          >
            {sidebarOpen ? (
              <>
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative size-9 bg-gradient-to-br from-blue-950 to-blue-900 p-1 rounded-xl shrink-0 flex items-center justify-center border border-white/20 shadow-[0_4px_12px_rgba(23,37,84,0.3)]">
                    <Image
                      src="/images/mahalab_logo.png"
                      alt="MahaLab PASS Logo"
                      width={32}
                      height={32}
                      className="object-contain rounded-lg"
                    />
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`font-heading font-black text-sm tracking-tight ${
                        darkMode ? "text-white" : "text-blue-950"
                      } leading-none`}
                    >
                      IZIN AKSES
                    </div>
                    <div className="text-[10px] font-bold text-amber-500 uppercase tracking-wider mt-0.5">
                      Lab &amp; Ruangan UNS
                    </div>
                  </div>
                </div>

                {/* Tombol Tutup Khusus Layar Mobile HP */}
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="lg:hidden p-1.5 rounded-xl border border-white/80 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 shadow-2xs transition-all cursor-pointer hover:bg-white"
                  title="Tutup Menu"
                  aria-label="Tutup Sidebar"
                >
                  <X className="size-4" />
                </button>
              </>
            ) : (
              <div
                className="relative size-9 bg-gradient-to-br from-blue-950 to-blue-900 p-1 rounded-xl shrink-0 flex items-center justify-center border border-white/20 shadow-[0_4px_12px_rgba(23,37,84,0.3)] cursor-pointer hover:ring-2 hover:ring-amber-400 transition-all"
                title="MahaLab PASS - Buka via Header"
                onClick={() => setSidebarOpen(true)}
              >
                <Image
                  src="/images/mahalab_logo.png"
                  alt="MahaLab PASS Logo"
                  width={32}
                  height={32}
                  className="object-contain rounded-lg"
                />
              </div>
            )}
          </div>

          {/* Navigasi Utama Terfilter Role & Menggunakan LiquidNavButton */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {/* GROUP 0: DASHBOARD UTAMA SESUAI ROLE */}
            <div className="space-y-1">
              {sidebarOpen && (
                <div className="px-3 pt-1 pb-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-blue-600/70" />
                  <span>Menu Utama</span>
                </div>
              )}
              <LiquidNavButton
                onClick={() => handleNavClick("dashboard")}
                isActive={activeMenu === "dashboard"}
                title={getDashboardLabel()}
                label={getDashboardLabel()}
                icon={LayoutDashboard}
                sidebarOpen={sidebarOpen}
              />
            </div>

            {/* GROUP 1: LAYANAN PENGAJUAN (MAHASISWA & KAHIM & ADMIN) */}
            {(canSeeAjukan || canSeeDaftarIzin) && (
              <div className="space-y-1 pt-1">
                {sidebarOpen ? (
                  <div className="px-3 pt-1.5 pb-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-amber-500/70" />
                    <span>{currentRole === "kahim" ? "Layanan Ormawa / HIMA" : isMahasiswa ? "Layanan Mahasiswa" : "Permohonan Izin"}</span>
                  </div>
                ) : (
                  <div className="h-px bg-slate-200/70 dark:bg-slate-800/80 my-2 mx-2" />
                )}

                {canSeeAjukan && (
                  <LiquidNavButton
                    onClick={() => handleNavClick("ajukan")}
                    isActive={activeMenu === "ajukan"}
                    title="Ajukan Izin Akses"
                    label="Ajukan Izin Akses"
                    icon={FileText}
                    sidebarOpen={sidebarOpen}
                  />
                )}

                {canSeeDaftarIzin && (
                  <LiquidNavButton
                    onClick={() => handleNavClick("daftar_izin")}
                    isActive={activeMenu === "daftar_izin"}
                    title="Daftar Izin Akses"
                    label="Daftar Izin"
                    icon={FileText}
                    sidebarOpen={sidebarOpen}
                  />
                )}
              </div>
            )}

            {/* GROUP 2: VERIFIKASI & KEAMANAN (DOSEN, KALAB, PEMBINA, SATPAM, ADMIN) */}
            {(canSeeVerifikasi || canSeeSatpam) && (
              <div className="space-y-1 pt-1">
                {sidebarOpen ? (
                  <div className="px-3 pt-2 pb-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-emerald-500/70" />
                    <span>{isDosen ? "Panel Verifikator" : isSatpam ? "Pos Jaga Satpam" : "Verifikasi & Satpam"}</span>
                  </div>
                ) : (
                  <div className="h-px bg-slate-200/70 dark:bg-slate-800/80 my-2 mx-2" />
                )}

                {canSeeVerifikasi && (
                  <LiquidNavButton
                    onClick={() => handleNavClick("verifikasi")}
                    isActive={activeMenu === "verifikasi"}
                    title="Verifikasi Dosen / Pembina"
                    label={currentRole === "pembina_hima" ? "Verifikasi Pembina" : "Verifikasi Dosen / Kalab"}
                    icon={UserCheck}
                    badge={unseenPendingCount > 0 ? unseenPendingCount : undefined}
                    badgeColor="amber"
                    sidebarOpen={sidebarOpen}
                  />
                )}

                {canSeeSatpam && (
                  <LiquidNavButton
                    onClick={() => handleNavClick("satpam")}
                    isActive={activeMenu === "satpam"}
                    title="Pos Satpam / Check-In"
                    label="Pos Satpam / Check-In"
                    icon={Shield}
                    sidebarOpen={sidebarOpen}
                  />
                )}
              </div>
            )}

            {/* GROUP 3: MONITORING FASILITAS (SEMUA ROLE) */}
            {canSeeMonitoring && (
              <div className="space-y-1 pt-1">
                {sidebarOpen ? (
                  <div className="px-3 pt-2 pb-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-blue-500/70" />
                    <span>Data Fasilitas</span>
                  </div>
                ) : (
                  <div className="h-px bg-slate-200/70 dark:bg-slate-800/80 my-2 mx-2" />
                )}

                <LiquidNavButton
                  onClick={() => handleNavClick("monitoring")}
                  isActive={activeMenu === "monitoring"}
                  title="Radar 15 Ruangan Kampus Madiun"
                  label="Radar 15 Ruangan"
                  icon={Building2}
                  sidebarOpen={sidebarOpen}
                />
              </div>
            )}

            {/* GROUP 4: MASTER DATA & PENGATURAN (KHUSUS SUPER ADMIN & ADMIN) */}
            {canSeeSuperAdmin && (
              <div className="space-y-1 pt-1">
                {sidebarOpen ? (
                  <div className="px-3 pt-2 pb-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full bg-amber-500" />
                      <span>Master Data &amp; Sistem</span>
                    </span>
                    <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-amber-200/80 dark:bg-amber-950 text-amber-900 dark:text-amber-300">
                      ADMIN
                    </span>
                  </div>
                ) : (
                  <div className="h-px bg-slate-200/70 dark:bg-slate-800/80 my-2 mx-2" />
                )}

                <LiquidNavButton
                  onClick={() => handleNavClick("master_data")}
                  isActive={activeMenu === "master_data"}
                  title="Master Data (Ruang & Sesi)"
                  label="Master Data (Ruang & Sesi)"
                  icon={SlidersHorizontal}
                  sidebarOpen={sidebarOpen}
                />

                <LiquidNavButton
                  onClick={() => handleNavClick("data_users")}
                  isActive={activeMenu === "data_users"}
                  title="Setting User Civitas"
                  label="Data Users (Setting User)"
                  icon={UserCheck}
                  sidebarOpen={sidebarOpen}
                />

                <LiquidNavButton
                  onClick={() => handleNavClick("data_roles")}
                  isActive={activeMenu === "data_roles"}
                  title="Setting Role & Permissions"
                  label="Data Role (Setting Role)"
                  icon={Shield}
                  sidebarOpen={sidebarOpen}
                />

                <LiquidNavButton
                  onClick={() => handleNavClick("pengaturan_sistem")}
                  isActive={activeMenu === "pengaturan_sistem"}
                  title="Pengaturan Portal & 5 Template WA Wablas"
                  label="Pengaturan & WA Gateway"
                  icon={Settings}
                  sidebarOpen={sidebarOpen}
                />

                <LiquidNavButton
                  onClick={() => handleNavClick("wa_log")}
                  isActive={activeMenu === "wa_log"}
                  title="Log Notifikasi WhatsApp Gateway"
                  label="Log Notifikasi WAG"
                  icon={MessageSquare}
                  sidebarOpen={sidebarOpen}
                />
              </div>
            )}
          </div>

          {/* Action Controls, Custom Role Dropdown Tailwind & Tombol Logout di Bawah Sidebar */}
          <div
            className={`p-3 border-t ${
              darkMode ? "border-slate-800/80 bg-slate-900/60" : "border-slate-200/70 bg-white/45"
            } backdrop-blur-xl space-y-2.5 relative z-10 shadow-[0_-4px_16px_rgba(0,0,0,0.02)]`}
          >
            {sidebarOpen ? (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    Mode Tampilan:
                  </span>
                  <button
                    type="button"
                    onClick={onToggleDarkMode}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5 border transition-all duration-200 cursor-pointer shadow-2xs hover:-translate-y-0.5 active:translate-y-0 ${
                      darkMode
                        ? "bg-slate-800/80 border-slate-700/80 text-amber-300 hover:bg-slate-700/90 shadow-inner"
                        : "bg-white/80 border-white text-slate-700 hover:bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.9)]"
                    }`}
                  >
                    {darkMode ? <Sun className="size-3 text-amber-400" /> : <Moon className="size-3 text-slate-600" />}
                    <span>{darkMode ? "Dark" : "Light"}</span>
                  </button>
                </div>

                {/* PROFIL CIVITAS TERAUTENTIKASI (DATABASE REAL & SSO UNS) */}
                <div className="p-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-800/80 space-y-2 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="size-8 rounded-xl bg-blue-900 text-white flex items-center justify-center shrink-0 shadow-xs border border-blue-800">
                      <currentRoleMeta.icon className="size-4 text-amber-300" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-extrabold text-slate-900 dark:text-white truncate">
                        {isMahasiswa && studentProfile?.nama && studentProfile.nama !== studentProfile.email
                          ? studentProfile.nama
                          : isMahasiswa && studentProfile?.email
                          ? studentProfile.email
                          : currentRoleMeta.label}
                      </div>
                      <div className="text-[9px] text-slate-500 dark:text-slate-400 truncate">
                        {isMahasiswa && studentProfile?.nim
                          ? `${studentProfile.nim} • ${studentProfile.prodi || "D3 TI"}`
                          : currentRoleMeta.desc}
                      </div>
                    </div>
                  </div>

                  {isMahasiswa && onOpenProfileSetup && (
                    <button
                      type="button"
                      onClick={handleProfileSetupClick}
                      className="w-full py-1.5 px-2 rounded-xl bg-blue-50/90 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-900 dark:text-blue-200 text-[10px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-blue-200/80 dark:border-blue-800/80"
                    >
                      <PenTool className="size-3 text-amber-500" />
                      <span>{studentProfile?.prodi ? "Edit / Lengkapi Data Profil" : "Setup Awal Data Mahasiswa"}</span>
                    </button>
                  )}

                  <div className="pt-1.5 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[9px]">
                    <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                      <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>{isMahasiswa ? "Google SSO Aktif" : "SSO & DB Aktif"}</span>
                    </span>
                    <span className="font-mono text-slate-400 dark:text-slate-500">MySQL 3307</span>
                  </div>
                </div>

                {/* TOMBOL LOGOUT RESMI LIQUID ROSE GLASS */}
                <button
                  type="button"
                  onClick={() => {
                    if (onLogout) {
                      onLogout();
                    } else {
                      try {
                        localStorage.removeItem("mahalab_session");
                        fetch("/api/auth/session", { method: "DELETE" }).finally(() => {
                          window.location.href = "/login";
                        });
                      } catch {
                        window.location.href = "/login";
                      }
                    }
                  }}
                  className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-rose-700 dark:text-rose-300 bg-rose-50/80 dark:bg-rose-950/40 hover:bg-rose-100/90 dark:hover:bg-rose-900/50 border border-rose-200/80 dark:border-rose-900/50 shadow-[0_2px_8px_rgba(225,29,72,0.06),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer group relative overflow-hidden"
                  title="Keluar dari Akun / Logout"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
                  <LogOut className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                  <span>Keluar (Logout)</span>
                </button>

                <Link
                  href="/"
                  className={`text-[11px] ${
                    darkMode ? "text-slate-400 hover:text-cyan-300" : "text-slate-500 hover:text-blue-900"
                  } font-semibold flex items-center justify-center gap-1.5 pt-0.5 transition-colors`}
                >
                  <RotateCcw className="size-3" />
                  <span>Kembali ke Landing Page</span>
                </Link>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 py-1">
                <button
                  type="button"
                  onClick={onToggleDarkMode}
                  className={`size-10 rounded-xl border flex items-center justify-center cursor-pointer transition-all hover:-translate-y-0.5 ${
                    darkMode ? "bg-slate-800/80 border-slate-700 text-amber-400 shadow-inner" : "bg-white/80 border-white text-slate-600 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
                  }`}
                  title={darkMode ? "Beralih ke Light Mode" : "Beralih ke Dark Mode"}
                >
                  {darkMode ? <Sun className="size-4" /> : <Moon className="size-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (onLogout) {
                      onLogout();
                    } else {
                      try {
                        localStorage.removeItem("mahalab_session");
                        fetch("/api/auth/session", { method: "DELETE" }).finally(() => {
                          window.location.href = "/login";
                        });
                      } catch {
                        window.location.href = "/login";
                      }
                    }
                  }}
                  className="size-10 rounded-xl border border-rose-200/80 dark:border-rose-900/50 bg-rose-50/80 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center shadow-2xs hover:bg-rose-100 transition-all hover:-translate-y-0.5 cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="size-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
