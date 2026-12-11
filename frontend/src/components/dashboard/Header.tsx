"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Menu,
  Moon,
  Sun,
  Settings,
  Bell,
  Clock,
  ShieldCheck,
  CheckCircle2,
  MessageSquare,
  AlertCircle,
  X,
  ExternalLink,
} from "lucide-react";
import { ActiveMenu, Role } from "./types";

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activeMenu: ActiveMenu;
  currentRole: Role;
  switchRole: (role: Role) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenSettings: () => void;
  currentTime: string;
  studentProfile?: {
    nama?: string;
    nim?: string;
    email?: string;
    prodi?: string;
    no_wa?: string;
  };
}

export default function Header({
  sidebarOpen,
  setSidebarOpen,
  activeMenu,
  currentRole,
  switchRole,
  darkMode,
  onToggleDarkMode,
  onOpenSettings,
  currentTime,
  studentProfile,
}: HeaderProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getPageTitle = (menu: ActiveMenu) => {
    switch (menu) {
      case "dashboard":
        return currentRole === "mahasiswa"
          ? "Dashboard Mahasiswa"
          : currentRole === "kahim"
          ? "Dashboard Ormawa"
          : currentRole === "dosen_pembimbing"
          ? "Dashboard Dosen"
          : currentRole === "satpam"
          ? "Dashboard Satpam"
          : "Dashboard Sistem";
      case "ajukan":
        return "Formulir Izin Ruangan";
      case "daftar_izin":
        return "Daftar Izin Akses";
      case "verifikasi":
        return "Validasi Dosen";
      case "satpam":
        return "Pos Satpam & Check-In";
      case "wa_log":
        return "Log WhatsApp Satpam";
      case "master_data":
        return "Master Data Fasilitas";
      case "data_users":
        return "Manajemen Pengguna";
      case "data_roles":
        return "Role & Permissions";
      case "pengaturan_sistem":
        return "Pengaturan Sistem";
      case "monitoring":
      default:
        return "Radar 15 Ruangan";
    }
  };

  const isSuperAdmin = currentRole === "super_admin" || currentRole === "admin";

  interface NotificationItem {
    id: string;
    title: string;
    desc: string;
    time: string;
    type: "success" | "info" | "warning";
    is_read: boolean;
  }

  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);

  const getActiveUserContext = () => {
    let sess: any = {};
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem("mahalab_session");
        if (raw) sess = JSON.parse(raw);
      } catch {
        // ignore
      }
    }
    return {
      role: currentRole || sess.role || "mahasiswa",
      email: studentProfile?.email || sess.email || "",
      nim: studentProfile?.nim || sess.nim || "",
      nip: sess.nip || "",
      name: studentProfile?.nama || sess.name || sess.nama || "",
    };
  };

  const fetchNotifications = async () => {
    try {
      const ctx = getActiveUserContext();
      const qs = new URLSearchParams({
        role: ctx.role,
        email: ctx.email,
        nim: ctx.nim,
        nip: ctx.nip,
        name: ctx.name,
      }).toString();
      const res = await fetch(`/api/notifications?${qs}`, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.notifications)) {
        setNotifications(data.notifications);
        setUnreadCount(Number(data.unreadCount ?? 0));
      }
    } catch {
      // Abaikan error jaringan sementara saat polling
    }
  };

  useEffect(() => {
    fetchNotifications();
    fetch("/api/wa-reminder", { cache: "no-store" }).catch(() => {});
    const interval = setInterval(() => {
      fetchNotifications();
      fetch("/api/wa-reminder", { cache: "no-store" }).catch(() => {});
    }, 15000);
    return () => clearInterval(interval);
  }, [currentRole, studentProfile?.email, studentProfile?.nim, studentProfile?.nama]);

  const handleToggleNotif = async () => {
    const nextOpen = !notifOpen;
    setNotifOpen(nextOpen);
    if (nextOpen) {
      if (unreadCount > 0) {
        try {
          const res = await fetch("/api/notifications", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ markAll: true, user: getActiveUserContext() }),
          });
          if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data.notifications)) {
              setNotifications(data.notifications);
              setUnreadCount(Number(data.unreadCount ?? 0));
              return;
            }
          }
        } catch {
          // Abaikan jika gagal sementara
        }
      }
      fetchNotifications();
    }
  };

  const handleMarkAsRead = async (notif: NotificationItem) => {
    if (notif.is_read) return;
    try {
      const res = await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: notif.id, user: getActiveUserContext() }),
      });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.notifications)) {
        setNotifications(data.notifications);
        setUnreadCount(Number(data.unreadCount ?? 0));
      }
    } catch {
      // Abaikan jika gagal sementara
    }
  };

  const getNotifVisual = (type: NotificationItem["type"]) => {
    switch (type) {
      case "success":
        return {
          icon: CheckCircle2,
          iconColor: "text-emerald-500",
          bg: "bg-emerald-50 dark:bg-emerald-950/40",
        };
      case "warning":
        return {
          icon: AlertCircle,
          iconColor: "text-amber-500",
          bg: "bg-amber-50 dark:bg-amber-950/40",
        };
      case "info":
      default:
        return {
          icon: ShieldCheck,
          iconColor: "text-blue-500",
          bg: "bg-blue-50 dark:bg-blue-950/40",
        };
    }
  };

  return (
    <header
      className="h-16 sm:h-[72px] min-h-16 sm:min-h-[72px] bg-blue-950/95 dark:bg-slate-950/95 backdrop-blur-2xl border-b border-blue-400/20 dark:border-white/10 text-white flex items-center justify-between px-3 sm:px-6 sticky top-0 z-30 transition-all shadow-[0_4px_24px_rgba(2,6,23,0.35),inset_0_1px_0_rgba(255,255,255,0.15)]"
    >
      {/* Kiri: Tombol Toggle Sidebar Universal & Judul Halaman */}
      <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 my-auto">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="liquid-glass-btn p-2 sm:p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 hover:border-white/40 backdrop-blur-md transition-all duration-300 cursor-pointer shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.3)] flex items-center justify-center active:scale-95 group"
          title={sidebarOpen ? "Sembunyikan Sidebar" : "Tampilkan Sidebar"}
          aria-label="Toggle Sidebar"
        >
          <Menu className="size-4.5 sm:size-5 transition-transform duration-300 group-hover:scale-110" />
        </button>

        <div className="min-w-0 pr-1 sm:pr-2 flex flex-col justify-center gap-0.5">
          <h1 className="text-xs sm:text-base font-black font-heading text-white truncate tracking-tight leading-tight drop-shadow-xs">
            {getPageTitle(activeMenu)}
          </h1>
          <div className="text-[10px] sm:text-xs text-blue-200/90 flex items-center gap-1.5 whitespace-nowrap overflow-hidden text-ellipsis">
            <span className="font-bold text-amber-300 shrink-0">UNS Madiun</span>
            <span className="text-blue-400 hidden sm:inline">&bull;</span>
            <span className="text-blue-200/80 font-medium hidden sm:inline truncate">
              Sistem Terpadu Izin Akses Ruang &amp; Lab
            </span>
          </div>
        </div>
      </div>

      {/* Kanan: Jam Realtime, Dropdown Notifikasi, Dark Mode & Settings */}
      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 my-auto">

        {/* Real-time WIB Clock: Liquid Glass Capsule */}
        <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-white/15 bg-white/10 dark:bg-white/5 backdrop-blur-md text-blue-100 text-xs font-mono font-bold shadow-[0_2px_8px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.2)]">
          <span className="relative flex size-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full size-2 bg-emerald-400 shadow-[0_0_8px_#34d399]"></span>
          </span>
          <Clock className="size-3.5 text-amber-300" />
          <span className="tracking-wide text-white drop-shadow-xs">{currentTime || "--:--:-- WIB"}</span>
        </div>

        {/* NOTIFIKASI DROPDOWN DENGAN LIQUID GLASS */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={handleToggleNotif}
            className={`liquid-glass-btn !overflow-visible p-2 rounded-xl border relative transition-all duration-300 cursor-pointer backdrop-blur-md active:scale-95 ${
              notifOpen
                ? "bg-white text-blue-950 border-white font-bold shadow-[0_0_16px_rgba(255,255,255,0.4)]"
                : "bg-white/10 hover:bg-white/20 text-white border-white/25 hover:border-white/40 shadow-[0_2px_8px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.3)]"
            }`}
            title="Pemberitahuan Sistem & WAG"
            aria-label="Buka Notifikasi"
          >
            <Bell className="size-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 size-4 rounded-full bg-amber-400 text-slate-950 font-black text-[9px] flex items-center justify-center shadow-[0_2px_6px_rgba(245,158,11,0.5)] ring-2 ring-blue-950">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Dropdown Card Liquid Glass */}
          {notifOpen && (
            <div className="fixed left-3 right-3 top-[68px] sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2.5 sm:w-96 sm:max-w-sm rounded-2xl border border-white/80 dark:border-white/15 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.9)] z-50 p-3.5 sm:p-4 space-y-3 animate-in fade-in zoom-in-95 duration-200 text-slate-900 dark:text-white">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/80 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <div className="size-7 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-cyan-300 flex items-center justify-center border border-blue-200/60 dark:border-blue-800/60 shadow-xs">
                    <Bell className="size-3.5" />
                  </div>
                  <span className="font-heading font-extrabold text-xs text-slate-900 dark:text-white">
                    Notifikasi &amp; Broadcast WAG
                  </span>
                </div>
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-900 dark:text-amber-300 border border-amber-400/40 backdrop-blur-xs">
                  {unreadCount > 0 ? `${unreadCount} Baru` : "Semua Dibaca"}
                </span>
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {notifications.length === 0 ? (
                  <div className="py-6 text-center text-xs text-slate-500 dark:text-slate-400 font-medium">
                    Belum ada notifikasi untuk akun Anda.
                  </div>
                ) : notifications.map((n) => {
                  const visual = getNotifVisual(n.type);
                  const IconComp = visual.icon;
                  return (
                    <div
                      key={n.id}
                      onClick={() => handleMarkAsRead(n)}
                      className={`p-3 rounded-xl border transition-all duration-200 flex gap-3 cursor-pointer shadow-xs hover:shadow-sm group backdrop-blur-md ${
                        n.is_read
                          ? "border-slate-200/50 dark:border-white/5 bg-slate-50/50 dark:bg-slate-800/30 opacity-75"
                          : "border-slate-200/70 dark:border-white/10 hover:border-blue-400/50 dark:hover:border-blue-500/50 bg-white/60 dark:bg-slate-800/60 hover:bg-white/80 dark:hover:bg-slate-800/80"
                      }`}
                    >
                      <div className={`size-8 rounded-xl ${visual.bg} flex items-center justify-center shrink-0 border border-slate-200/60 dark:border-white/10 shadow-xs group-hover:scale-105 transition-transform`}>
                        <IconComp className={`size-4 ${visual.iconColor}`} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <h4 className="font-extrabold text-xs text-slate-900 dark:text-white truncate">
                            {n.title}
                          </h4>
                          <span className="text-[10px] text-slate-400 dark:text-slate-400 shrink-0 font-medium">
                            {n.time}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed line-clamp-2">
                          {n.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2.5 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between text-[11px]">
                <span className="text-slate-500 dark:text-slate-400 font-medium">Terhubung ke WhatsApp Gateway BMN</span>
                <button
                  onClick={() => setNotifOpen(false)}
                  className="font-bold text-blue-900 dark:text-cyan-300 hover:underline cursor-pointer px-2 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                >
                  Tutup
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Dark Mode Toggle Button: Liquid Glass */}
        <button
          onClick={onToggleDarkMode}
          className="liquid-glass-btn p-2 rounded-xl bg-white/10 hover:bg-white/20 text-amber-300 border border-white/25 hover:border-white/40 backdrop-blur-md transition-all duration-300 cursor-pointer shadow-[0_2px_8px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.3)] active:scale-95"
          title={darkMode ? "Ganti ke Mode Terang (Light)" : "Ganti ke Mode Gelap (Dark)"}
          aria-label="Toggle Dark Mode"
        >
          {darkMode ? <Sun className="size-4 text-amber-300" /> : <Moon className="size-4 text-white" />}
        </button>

        {/* Settings Button: KHUSUS SUPER ADMIN & ADMIN (Liquid Glass) */}
        {isSuperAdmin && (
          <button
            onClick={onOpenSettings}
            className={`liquid-glass-btn p-2 rounded-xl border transition-all duration-300 cursor-pointer backdrop-blur-md active:scale-95 ${
              activeMenu === "pengaturan_sistem"
                ? "bg-amber-400 text-slate-950 border-amber-300 font-bold shadow-[0_0_16px_rgba(245,158,11,0.5),inset_0_1px_0_rgba(255,255,255,0.6)]"
                : "bg-white/10 hover:bg-white/20 text-white border-white/25 hover:border-white/40 shadow-[0_2px_8px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.3)]"
            }`}
            title="Pengaturan Sistem & Gateway (Khusus Super Admin)"
            aria-label="Buka Pengaturan"
          >
            <Settings className={`size-4 ${activeMenu === "pengaturan_sistem" ? "text-slate-950" : "text-amber-300"}`} />
          </button>
        )}
      </div>
    </header>
  );
}

