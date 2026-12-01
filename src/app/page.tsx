"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import {
  Clock,
  Shield,
  Calendar,
  Building2,
  ArrowRight,
  Menu,
  X,
  Lock,
  MapPin,
  Laptop,
  GraduationCap,
  Info,
  Layers,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  BellRing,
  CheckCircle2,
  AlertCircle,
  FileCheck,
  Search,
  SlidersHorizontal,
  ExternalLink,
  ChevronUp,
  Cpu,
  FlaskConical,
  Beaker,
  UserCheck,
  Loader2,
  Globe,
} from "lucide-react";

interface RuangItem {
  id: number;
  kode: string;
  nama: string;
  gedung: "GEDUNG BIRU" | "GEDUNG ORANYE";
  kategori: "lab" | "ruang";
  kursi: number;
  verifikator: "Kalab" | "Pembina HIMA";
  deskripsi: string;
  image: string;
}

const RUANG_LIST: RuangItem[] = [
  { id: 1, kode: "LAB-AI", nama: "Lab Multimedia & Artificial Intelligence", gedung: "GEDUNG BIRU", kategori: "lab", kursi: 30, verifikator: "Kalab", deskripsi: "Fasilitas riset kecerdasan buatan, workstation GPU, dan pengembangan perangkat lunak mahasiswa.", image: "/images/lab_ai.jpg" },
  { id: 2, kode: "LAB-MK", nama: "Lab Mekatronika & Robotika", gedung: "GEDUNG BIRU", kategori: "lab", kursi: 30, verifikator: "Kalab", deskripsi: "Area perakitan hardware, mikrokontroller IoT, sensorika, dan robotika riset tugas akhir.", image: "/images/lab_robotika.jpg" },
  { id: 3, kode: "LAB-1", nama: "Lab Komputer 1 (L2R2)", gedung: "GEDUNG ORANYE", kategori: "lab", kursi: 30, verifikator: "Kalab", deskripsi: "Laboratorium komputasi basis data, cloud computing, dan pemrograman web mahasiswa.", image: "/images/lab_komputer.jpg" },
  { id: 4, kode: "LAB-2", nama: "Lab Komputer 2 (L2R3)", gedung: "GEDUNG ORANYE", kategori: "lab", kursi: 30, verifikator: "Kalab", deskripsi: "Laboratorium rekayasa jaringan, simulasi sistem, dan testing software.", image: "/images/lab_komputer.jpg" },
  { id: 5, kode: "LAB-THP", nama: "Laboratorium Sains & THP 2", gedung: "GEDUNG ORANYE", kategori: "lab", kursi: 30, verifikator: "Kalab", deskripsi: "Fasilitas pengujian analitik pangan, bioproses, dan praktikum riset mikrobiologi.", image: "/images/lab_robotika.jpg" },
  { id: 6, kode: "AUL", nama: "Aula Utama Kampus", gedung: "GEDUNG BIRU", kategori: "ruang", kursi: 40, verifikator: "Pembina HIMA", deskripsi: "Ruang representatif untuk seminar mahasiswa, pelantikan ormawa, dan workshop akademik.", image: "/images/aula_kampus.jpg" },
  { id: 7, kode: "RUA", nama: "Ruang Pertemuan & Diskusi Ormawa", gedung: "GEDUNG BIRU", kategori: "ruang", kursi: 30, verifikator: "Pembina HIMA", deskripsi: "Ruang koordinasi resmi kegiatan ormawa, forum mahasiswa, dan evaluasi kepanitiaan.", image: "/images/aula_kampus.jpg" },
  { id: 8, kode: "KLS-A", nama: "Kelas Teori Aula A", gedung: "GEDUNG BIRU", kategori: "ruang", kursi: 40, verifikator: "Pembina HIMA", deskripsi: "Ruang kuliah multimedia lantai 1 untuk belajar mandiri kelompok dan diskusi tugas akhir.", image: "/images/lab_komputer.jpg" },
];

export default function LandingPage() {
  const router = useRouter();

  // Dynamic Portal & Landing Page Settings from MySQL Database
  const [portalSettings, setPortalSettings] = useState<any>({
    nama_portal: "MahaLab PASS UNS Kampus Caruban Madiun",
    subjudul_portal: "Universitas Sebelas Maret (UNS) Kampus Caruban Madiun",
    deskripsi_sistem: "Sistem Terpadu Izin Akses Laboratorium, Ruang Kuliah & Fasilitas Kampus",
    hero_tagline: "MahaLab UNS • Sistem Perizinan Akses Lab & Ruangan",
    hero_title: "Izin Riset, Lab & Fasilitas Mandiri Mahasiswa",
    hero_description:
      "Portal resmi mahasiswa Kampus Caruban Madiun untuk perizinan penggunaan laboratorium praktikum, riset TA, dan kegiatan HIMA di luar jam kuliah dengan verifikasi dosen dan notifikasi otomatis ke WAG Satpam.",
    logo_url: "/images/mahalab_logo.png",
    logo_institusi_url: "/images/logo_uns_transparent.png",
    hero_banner_image: "/images/hero_slide3.jpg",
    stat_lab_count: "15 Lab & Riset",
    stat_lab_sub: "Gedung Biru & Oranye",
    stat_clash_text: "Zero Clash",
    stat_clash_sub: "100% Bebas Bentrok",
    stat_satpam_text: "WAG Satpam",
    stat_satpam_sub: "Auto Notif Disetujui",
    footer_alamat: "Jl. Imam Bonjol No. 34, Sumbersari, Kec. Mejayan (Caruban), Kabupaten Madiun, Jawa Timur 63153",
    footer_jam_ops: "Senin – Jumat (07.30 – 16.30 WIB)",
    footer_email: "kampusmadiun@unit.uns.ac.id",
    footer_phone: "+62 897-1194-648",
    maps_url: "https://maps.google.com/?q=UNS+Kampus+Caruban+Madiun",
    copyright_text: "© 2026 Universitas Sebelas Maret (UNS) Kampus Madiun. Hak Cipta Dilindungi.",
    footer_portals: [
      {
        id: "portal-1",
        nama: "Portal UNS Madiun",
        url: "https://unsmadiun.id/",
        deskripsi: "Portal Utama Kampus Madiun",
        icon: "building",
        aktif: true,
      },
      {
        id: "portal-2",
        nama: "RuangKu Kampus Madiun",
        url: "https://ruangku.unsmadiun.id/",
        deskripsi: "Sistem Peminjaman Ruang",
        icon: "layers",
        aktif: true,
      },
    ],
  });

  useEffect(() => {
    fetch("/api/pengaturan")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          const s = data.settings;
          setPortalSettings({
            nama_portal: s.namaPortal || "MahaLab PASS UNS Kampus Caruban Madiun",
            subjudul_portal: s.subjudulPortal || "Universitas Sebelas Maret (UNS) Kampus Caruban Madiun",
            deskripsi_sistem: s.deskripsiSistem || "Sistem Terpadu Izin Akses Laboratorium, Ruang Kuliah & Fasilitas Kampus",
            hero_tagline: s.heroTagline || "MahaLab UNS • Sistem Perizinan Akses Lab & Ruangan",
            hero_title: s.heroTitle || "Izin Riset, Lab & Fasilitas Mandiri Mahasiswa",
            hero_description: s.heroDescription || "Portal resmi mahasiswa Kampus Caruban Madiun untuk perizinan penggunaan laboratorium praktikum, riset TA, dan kegiatan HIMA di luar jam kuliah dengan verifikasi dosen dan notifikasi otomatis ke WAG Satpam.",
            logo_url: s.logoUrl || "/images/mahalab_logo.png",
            logo_institusi_url: s.logoInstitusiUrl || "/images/logo_uns_transparent.png",
            hero_banner_image: s.heroBannerImage || "/images/hero_slide3.jpg",
            stat_lab_count: s.statLabCount || "15 Lab & Riset",
            stat_lab_sub: s.statLabSub || "Gedung Biru & Oranye",
            stat_clash_text: s.statClashText || "Zero Clash",
            stat_clash_sub: s.statClashSub || "100% Bebas Bentrok",
            stat_satpam_text: s.statSatpamText || "WAG Satpam",
            stat_satpam_sub: s.statSatpamSub || "Auto Notif Disetujui",
            footer_alamat: s.footerAlamat || "Jl. Imam Bonjol No. 34, Sumbersari, Kec. Mejayan (Caruban), Kabupaten Madiun, Jawa Timur 63153",
            footer_jam_ops: s.footerJamOps || "Senin – Jumat (07.30 – 16.30 WIB)",
            footer_email: s.footerEmail || "kampusmadiun@unit.uns.ac.id",
            footer_phone: s.footerPhone || "+62 897-1194-648",
            maps_url: s.mapsUrl || "https://maps.google.com/?q=UNS+Kampus+Caruban+Madiun",
            copyright_text: s.copyrightText || "© 2026 Universitas Sebelas Maret (UNS) Kampus Madiun. Hak Cipta Dilindungi.",
            footer_portals: s.footerPortals || data.footerPortals || [
              {
                id: "portal-1",
                nama: "Portal UNS Madiun",
                url: "https://unsmadiun.id/",
                deskripsi: "Portal Utama Kampus Madiun",
                icon: "building",
                aktif: true,
              },
              {
                id: "portal-2",
                nama: "RuangKu Kampus Madiun",
                url: "https://ruangku.unsmadiun.id/",
                deskripsi: "Sistem Peminjaman Ruang",
                icon: "layers",
                aktif: true,
              },
            ],
          });
        }
      })
      .catch((err) => console.error("Gagal mengambil pengaturan:", err));
  }, []);

  // Fetch data permohonan real dari MySQL untuk pelacakan tiket instan
  const [recentPermohonans, setRecentPermohonans] = useState<any[]>([]);
  useEffect(() => {
    fetch("/api/permohonan")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setRecentPermohonans(data.data);
          if (data.data.length > 0) {
            const first = data.data[0];
            const firstNo = first.noTiket || first.no_tiket;
            if (firstNo) setTicketInput(firstNo);
          }
        }
      })
      .catch((err) => console.error("Gagal mengambil daftar tiket permohonan:", err));
  }, []);

  // 1. Real-Time Clock WIB
  const [mounted, setMounted] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 2. Scroll Progress Percentage (Top Bar Indicator) & Dynamic Island Navbar
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrollPercent = (totalScroll / windowHeight) * 100;
      setScrollProgress(scrollPercent);
      setShowScrollTop(totalScroll > 400);
      setIsScrolled(totalScroll > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 3. Scroll Reveal Engine with IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(".reveal-init");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // 4. Hero Slideshow State
  const [heroIndex, setHeroIndex] = useState(0);
  const totalHeroSlides = 3;

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % totalHeroSlides);
    }, 6500);
    return () => clearInterval(slideTimer);
  }, [totalHeroSlides]);

  const heroPrev = () => setHeroIndex((prev) => (prev - 1 + totalHeroSlides) % totalHeroSlides);
  const heroNext = () => setHeroIndex((prev) => (prev + 1) % totalHeroSlides);

  // 5. Radar Calendar & Filter State
  const daysIndo = ["minggu", "senin", "selasa", "rabu", "kamis", "jumat", "sabtu"];
  const dayNamesIndo: Record<string, string> = {
    senin: "Senin",
    selasa: "Selasa",
    rabu: "Rabu",
    kamis: "Kamis",
    jumat: "Jumat",
    sabtu: "Sabtu",
    minggu: "Minggu"
  };
  const dayList = ["senin", "selasa", "rabu", "kamis", "jumat", "sabtu", "minggu"];

  const todayIndex = currentTime.getDay();
  const todayKey = daysIndo[todayIndex] || "minggu";

  const [activeDay, setActiveDay] = useState(todayKey);
  const [activeGedung, setActiveGedung] = useState<"semua" | "biru" | "oranye">("semua");
  const [activeKategori, setActiveKategori] = useState<"semua" | "lab" | "ruang">("semua");

  const formatYMD = (d: Date) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const [selectedDate, setSelectedDate] = useState(formatYMD(new Date()));

  const handleSelectDay = (dayKey: string) => {
    setActiveDay(dayKey);
    const targetDayIdx = daysIndo.indexOf(dayKey);
    const currDayIdx = currentTime.getDay();
    const diff = targetDayIdx - currDayIdx;

    const targetDate = new Date(currentTime);
    targetDate.setDate(currentTime.getDate() + diff);
    setSelectedDate(formatYMD(targetDate));
  };

  const handleDateChange = (val: string) => {
    if (!val) return;
    setSelectedDate(val);
    const d = new Date(val + "T00:00:00");
    const dIdx = d.getDay();
    setActiveDay(daysIndo[dIdx] || "senin");
  };

  // 6. Interactive Eligibility Checker (Kalkulator Kelayakan Jam)
  const [cekTanggal, setCekTanggal] = useState(formatYMD(new Date()));
  const [cekJamMulai, setCekJamMulai] = useState("17:30");
  const [cekJamSelesai, setCekJamSelesai] = useState("20:30");
  const [cekKategori, setCekKategori] = useState<"lab" | "ruang">("lab");
  const [cekHasil, setCekHasil] = useState<{
    valid: boolean;
    judul: string;
    pesan: string;
    verifikator: string;
  } | null>(null);

  const handleCekKelayakan = (e: React.FormEvent) => {
    e.preventDefault();
    const dateObj = new Date(cekTanggal + "T00:00:00");
    const dayOfWeek = dateObj.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    const [h1, m1] = cekJamMulai.split(":").map(Number);
    const [h2, m2] = cekJamSelesai.split(":").map(Number);
    const startM = h1 * 60 + m1;
    const endM = h2 * 60 + m2;

    if (endM <= startM) {
      setCekHasil({
        valid: false,
        judul: "Rentang Jam Tidak Sah",
        pesan: "Jam selesai izin wajib lebih besar dari jam mulai permohonan.",
        verifikator: "-"
      });
      return;
    }

    if (!isWeekend) {
      if (startM < 17 * 60 + 15) {
        setCekHasil({
          valid: false,
          judul: "Bentrok dengan Jadwal Kuliah Reguler",
          pesan: "Senin s.d. Jumat: Fasilitas laboratorium & ruangan hanya dibuka mulai pukul 17.15 WIB setelah seluruh perkuliahan reguler selesai.",
          verifikator: "-"
        });
        return;
      }
      if (endM > 21 * 60) {
        setCekHasil({
          valid: false,
          judul: "Melebihi Batas Jam Malam Kampus",
          pesan: "Senin s.d. Jumat: Batas jam malam kampus berakhir tepat pukul 21.00 WIB. Demi keamanan, aktivitas wajib selesai sebelum jam tersebut.",
          verifikator: "-"
        });
        return;
      }
    } else {
      if (startM < 8 * 60) {
        setCekHasil({
          valid: false,
          judul: "Di Luar Jam Buka Akhir Pekan",
          pesan: "Sabtu s.d. Minggu: Fasilitas kampus dibuka mulai pukul 08.00 WIB.",
          verifikator: "-"
        });
        return;
      }
      if (endM > 20 * 60) {
        setCekHasil({
          valid: false,
          judul: "Melebihi Batas Waktu Akhir Pekan",
          pesan: "Sabtu s.d. Minggu: Penggunaan fasilitas berakhir maksimal pukul 20.00 WIB.",
          verifikator: "-"
        });
        return;
      }
    }

    const assignedVerifikator = cekKategori === "lab" ? "Kepala Lab (Kalab)" : "Pembina HIMA";
    setCekHasil({
      valid: true,
      judul: "Jadwal Memenuhi Regulasi MahaLab UNS",
      pesan: `Permohonan Anda sah pada sesi ${isWeekend ? "Akhir Pekan (08.00-20.00 WIB)" : "Jam Malam (17.15-21.00 WIB)"}. Otomatis diteruskan ke ${assignedVerifikator}.`,
      verifikator: assignedVerifikator
    });
  };

  // 7. Live Ticket Tracker State (Pencarian NIM, Nama Mahasiswa, atau Nomor Tiket)
  const [ticketInput, setTicketInput] = useState("V3924005");
  interface StudentPermohonanItem {
    noTiket: string;
    ruang: string;
    gedung: string;
    waktu: string;
    agenda: string;
    verifikator: string;
    status: string;
    isApproved: boolean;
    isRejected: boolean;
    isPending: boolean;
  }
  interface StudentQueryResult {
    query: string;
    nama: string;
    nim: string;
    prodi: string;
    total: number;
    approvedCount: number;
    pendingCount: number;
    items: StudentPermohonanItem[];
  }
  const [studentResult, setStudentResult] = useState<StudentQueryResult | null>(null);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [isSearchingTicket, setIsSearchingTicket] = useState(false);
  const [ticketSearchError, setTicketSearchError] = useState<string | null>(null);

  const executeCheckTiket = async (queryParam?: string) => {
    const targetQuery = (queryParam || ticketInput).trim();
    if (!targetQuery) return;

    setIsSearchingTicket(true);
    setTicketSearchError(null);
    try {
      const res = await fetch("/api/permohonan");
      const data = await res.json();
      const list = data.data || [];
      const query = targetQuery.toLowerCase();

      // Filter berdasarkan NIM, Nama Mahasiswa, atau Nomor Tiket
      const matches = list.filter((p: any) => {
        const nimMatch = p.nim && p.nim.toLowerCase().includes(query);
        const namaMatch = p.nama && p.nama.toLowerCase().includes(query);
        const ticketMatch =
          (p.noTiket && p.noTiket.toLowerCase().includes(query)) ||
          (p.no_tiket && p.no_tiket.toLowerCase().includes(query));
        return nimMatch || namaMatch || ticketMatch;
      });

      if (matches.length > 0) {
        const primary = matches[0];
        const formattedItems: StudentPermohonanItem[] = matches.map((m: any) => {
          const isApproved = m.status === "disetujui" || m.status === "checkin";
          const isRejected = m.status === "ditolak";
          return {
            noTiket: m.noTiket || m.no_tiket || "-",
            ruang: m.ruang || "Ruang Laboratorium",
            gedung: m.gedung || "GEDUNG BIRU",
            waktu: `${m.tgl} • ${m.jam}`,
            agenda: m.agenda || "Kegiatan Riset & Praktikum Laboratorium",
            verifikator: m.verifikator || "Dosen / Kalab Verifikator",
            status: m.status || "menunggu",
            isApproved,
            isRejected,
            isPending: !isApproved && !isRejected,
          };
        });

        const approvedCount = formattedItems.filter((i) => i.isApproved).length;
        const pendingCount = formattedItems.filter((i) => i.isPending).length;

        setStudentResult({
          query: targetQuery,
          nama: primary.nama || "Mahasiswa UNS",
          nim: primary.nim || targetQuery.toUpperCase(),
          prodi: primary.prodi || "D3 Teknik Informatika",
          total: formattedItems.length,
          approvedCount,
          pendingCount,
          items: formattedItems,
        });
        setTicketModalOpen(true);
      } else {
        setTicketSearchError(`Tidak ditemukan pengajuan dengan NIM, Nama, atau Nomor Tiket "${targetQuery}" di database.`);
      }
    } catch {
      setTicketSearchError("Gagal menghubungkan ke database permohonan.");
    } finally {
      setIsSearchingTicket(false);
    }
  };

  const handleLacakTiket = async (e: React.FormEvent) => {
    e.preventDefault();
    executeCheckTiket();
  };

  // 8. Auth & Ajukan Izin Modal State
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authRoleTab, setAuthRoleTab] = useState<"mahasiswa" | "staff">("mahasiswa");
  const [selectedStaffRole, setSelectedStaffRole] = useState("Kalab");
  const [selectedRuangName, setSelectedRuangName] = useState<string | null>(null);

  const openAuthModal = (ruangNama?: string) => {
    setSelectedRuangName(ruangNama || null);
    setAuthModalOpen(true);
  };

  // 9. Status Jam Operasional Kampus Saat Ini
  const getCampusStatus = () => {
    const day = currentTime.getDay();
    const hour = currentTime.getHours();
    const minute = currentTime.getMinutes();
    const totalMinutes = hour * 60 + minute;
    const isWeekend = day === 0 || day === 6;

    if (!isWeekend) {
      if (totalMinutes >= 7 * 60 + 30 && totalMinutes < 17 * 60 + 15) {
        return {
          status: "Kuliah Reguler Berlangsung",
          desc: "Akses MahaLab dibuka tepat 17.15 WIB setelah perkuliahan selesai.",
          color: "bg-blue-50 text-blue-900 border-blue-200",
          dot: "bg-blue-600"
        };
      } else if (totalMinutes >= 17 * 60 + 15 && totalMinutes <= 21 * 60) {
        return {
          status: "Sesi Izin Malam MahaLab Aktif",
          desc: "Laboratorium & ruang riset sedang dibuka hingga 21.00 WIB.",
          color: "bg-emerald-50 text-emerald-900 border-emerald-300",
          dot: "bg-emerald-500 animate-pulse"
        };
      } else {
        return {
          status: "Fasilitas Kampus Tutup (Jam Malam)",
          desc: "Batas waktu 21.00 WIB. Pengajuan online untuk hari esok tetap buka 24 jam.",
          color: "bg-slate-800 text-slate-200 border-slate-700",
          dot: "bg-slate-400"
        };
      }
    } else {
      if (totalMinutes >= 8 * 60 && totalMinutes <= 20 * 60) {
        return {
          status: "Sesi Akhir Pekan MahaLab Buka",
          desc: "Akses terbuka untuk riset mandiri, workshop & ormawa s.d. 20.00 WIB.",
          color: "bg-emerald-50 text-emerald-900 border-emerald-300",
          dot: "bg-emerald-500 animate-pulse"
        };
      } else {
        return {
          status: "Fasilitas Akhir Pekan Tutup",
          desc: "Jam buka akhir pekan: 08.00 s.d. 20.00 WIB.",
          color: "bg-slate-800 text-slate-200 border-slate-700",
          dot: "bg-slate-400"
        };
      }
    }
  };

  const campusStatus = getCampusStatus();

  // Filtered Ruang untuk Radar
  const filteredRuangs = RUANG_LIST.filter((r) => {
    if (activeGedung === "biru" && r.gedung !== "GEDUNG BIRU") return false;
    if (activeGedung === "oranye" && r.gedung !== "GEDUNG ORANYE") return false;
    if (activeKategori === "lab" && r.kategori !== "lab") return false;
    if (activeKategori === "ruang" && r.kategori !== "ruang") return false;
    return true;
  });

  const getSlotStatus = (ruangId: number, slot: "pagi" | "sore" | "malam") => {
    if (activeDay === todayKey) {
      if (ruangId === 1 && slot === "malam") {
        return { type: "live", title: "Riset Skripsi AI & Computer Vision", pic: "Ilham Eka Saputra (NIM V3924005)" };
      }
      if (ruangId === 2 && slot === "malam") {
        return { type: "booked", title: "Persiapan Robot KRSTI UNS", pic: "Tim Robotika Madiun" };
      }
      if (ruangId === 3 && slot === "sore") {
        return { type: "booked", title: "Praktikum Mandiri Basis Data", pic: "HIMA TI Madiun" };
      }
      if (ruangId === 6 && slot === "malam") {
        return { type: "live", title: "Rapat Koordinasi BEM Kampus", pic: "Pengurus Harian BEM" };
      }
    } else if (activeDay === "sabtu" || activeDay === "minggu") {
      if (ruangId === 1 && slot === "pagi") {
        return { type: "booked", title: "Bootcamp UI/UX & Web Modern", pic: "Komunitas Koding UNS" };
      }
      if (ruangId === 6 && slot === "pagi") {
        return { type: "booked", title: "Seminar Karir Vokasi", pic: "Panitia Ormawa" };
      }
    }
    return { type: "available", title: "Tersedia untuk Pengajuan", pic: "" };
  };

  const selectedDateObj = new Date(selectedDate + "T00:00:00");
  const formattedSelectedDate = selectedDateObj.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  const isToday = selectedDate === formatYMD(currentTime);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-cyan-500 selection:text-slate-950 relative">
      {/* 0. DYNAMIC TOP SCROLL PROGRESS BAR */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-600 to-amber-400 z-50 transition-all duration-150 ease-out shadow-sm"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      {/* 1. TOP BAR RESMI INSTITUSI DENGAN LIVE REAL-TIME CLOCK */}
      <div className="bg-slate-950 text-white text-[11px] font-medium py-2.5 px-4 sm:px-8 border-b border-slate-800/80 shadow-xs relative z-40">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-3">
          {/* LEFT: MAHALAB CAMPUS BADGE */}
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-xs bg-cyan-400 inline-block animate-pulse shadow-xs shadow-cyan-400/50"></span>
            <span className="font-semibold tracking-wide text-slate-200">
              MahaLab PASS &bull; Portal Resmi Izin Riset &amp; Fasilitas UNS Kampus Madiun
            </span>
          </div>

          {/* RIGHT: LOCATION, LIVE OPERATING STATUS & LIVE CLOCK */}
          <div className="hidden sm:flex items-center gap-3 text-slate-300 text-[11px]">
            <a
              href={portalSettings?.maps_url || "https://maps.google.com/?q=UNS+Kampus+Caruban+Madiun"}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
              title="Buka Lokasi Kampus di Google Maps"
            >
              <MapPin className="size-3.5 text-amber-400 shrink-0" />
              <span>Caruban, Kab. Madiun</span>
              <ExternalLink className="size-2.5 text-slate-400" />
            </a>

            <div className="h-3.5 w-px bg-slate-800"></div>

            {/* LIVE OPERATIONAL STATUS PILL */}
            <div className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border text-[10px] font-bold ${campusStatus.color}`}>
              <span className={`size-1.5 rounded-full ${campusStatus.dot}`}></span>
              <span>{campusStatus.status}</span>
            </div>

            <div className="h-3.5 w-px bg-slate-800"></div>

            {/* LIVE REAL-TIME WIB CLOCK */}
            <span suppressHydrationWarning className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-blue-950/90 border border-cyan-500/40 text-cyan-300 font-semibold shadow-xs">
              <Calendar className="size-3.5 text-amber-400 shrink-0" />
              <span suppressHydrationWarning>
                {mounted ? currentTime.toLocaleDateString("id-ID", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                  year: "numeric"
                }) : "..."}
              </span>
              <span>&bull;</span>
              <span suppressHydrationWarning className="font-mono font-bold text-white tracking-wider">
                {mounted ? `${currentTime.toLocaleTimeString("id-ID").replace(/:/g, ".")} WIB` : "--.--.-- WIB"}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVBAR: DYNAMIC ISLAND WITH LIQUID GLASS */}
      <div className={`sticky top-0 z-40 w-full transition-all duration-300 pointer-events-none ${isScrolled ? "pt-2.5 px-3 sm:px-6" : ""}`}>
        <header
          className={`pointer-events-auto mx-auto dynamic-island-header transition-all duration-300 ${isScrolled
              ? "dynamic-island-scrolled"
              : "w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs"
            }`}
        >
          <div
            className={`mx-auto px-4 sm:px-6 transition-all duration-300 flex items-center justify-between gap-2 lg:gap-4 ${isScrolled ? "h-14" : "max-w-7xl h-20"
              }`}
          >
            {/* BRANDING: MAHALAB EMBLEM + UNS TRANSPARAN */}
            <div className="flex items-center gap-3 shrink-0">
              <Link href="/" className="flex items-center gap-2.5 group">
                {!isScrolled && (
                  <>
                    <img
                      src={portalSettings?.logo_institusi_url || "/images/logo_uns_transparent.png"}
                      alt="Logo UNS"
                      className="h-10 w-auto object-contain shrink-0 group-hover:scale-105 transition-all"
                      style={{ maxHeight: "40px", width: "auto" }}
                      onError={(e) => {
                        (e.target as HTMLElement).setAttribute("src", "/images/logo_uns.png");
                      }}
                    />
                    <div className="h-7 w-px bg-slate-200 hidden md:block"></div>
                  </>
                )}

                {/* Distinct MahaLab Emblem */}
                <div className="flex items-center gap-2 shrink-0">
                  <img
                    src={portalSettings?.logo_url || "/images/mahalab_logo.png"}
                    alt="MahaLab PASS Logo"
                    className={`rounded-xl object-contain shadow-xs border border-blue-950/15 group-hover:scale-105 transition-all ${isScrolled ? "size-8" : "size-10"
                      }`}
                  />
                  <div className="shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-1.5">
                      <span className={`font-black tracking-tight text-slate-900 font-heading transition-all ${isScrolled ? "text-base" : "text-lg"
                        }`}>
                        Maha<span className="text-cyan-600">Lab</span>
                      </span>
                      <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded-md bg-amber-400 text-slate-950 font-heading tracking-wider">
                        PASS
                      </span>
                    </div>
                    {!isScrolled && (
                      <span className="text-[10px] font-semibold text-slate-500 tracking-wider block">
                        UNS Kampus Caruban Madiun
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </div>

            {/* DESKTOP NAVIGATION LINKS (CLEAN & BALANCED) */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-semibold text-slate-700 font-heading shrink-0">
              <a href="#fitur" className="px-2.5 py-1.5 rounded-lg hover:text-blue-900 hover:bg-slate-100/80 transition-all whitespace-nowrap">
                Pilar Sistem
              </a>
              <a href="#alur" className="px-2.5 py-1.5 rounded-lg hover:text-blue-900 hover:bg-slate-100/80 transition-all whitespace-nowrap">
                Alur Izin
              </a>
              <a href="#kalkulator" className="px-2.5 py-1.5 rounded-lg hover:text-blue-900 hover:bg-slate-100/80 transition-all flex items-center gap-1 whitespace-nowrap">
                <span>Cek Jam</span>
                <span className="px-1.5 py-0.2 rounded text-[9px] bg-cyan-100 text-cyan-800 font-extrabold">Instant</span>
              </a>
              <a href="#radar" className="px-2.5 py-1.5 rounded-lg hover:text-blue-900 hover:bg-slate-100/80 transition-all whitespace-nowrap">
                Radar Ruang
              </a>
              <a href="#lacak" className="px-2.5 py-1.5 rounded-lg hover:text-blue-900 hover:bg-slate-100/80 transition-all whitespace-nowrap">
                Status Izin
              </a>
              <a
                href={portalSettings?.maps_url || "https://maps.google.com/?q=UNS+Kampus+Caruban+Madiun"}
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1.5 rounded-lg hover:text-blue-900 hover:bg-slate-100/80 transition-all flex items-center gap-1 text-blue-950 font-bold whitespace-nowrap"
                title="Buka Google Maps Lokasi Kampus UNS Madiun"
              >
                <MapPin className="size-3.5 text-amber-500" />
                <span>Maps Kampus</span>
                <ExternalLink className="size-3 text-slate-400" />
              </a>
            </nav>

            {/* ACTIONS: LACAK & MASUK DASHBOARD */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="#lacak"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-slate-700 hover:text-blue-900 bg-slate-100/90 hover:bg-slate-200/90 border border-slate-200 text-xs font-bold font-heading transition-all shrink-0"
              >
                <BellRing className="size-3.5 text-cyan-600" />
                <span>Lacak Tiket</span>
              </a>

              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-amber-300 hover:text-white text-xs font-bold font-heading bg-blue-950 hover:bg-blue-900 border border-blue-900 shadow-xs transition-all shrink-0 whitespace-nowrap"
              >
                <Lock className="size-3.5 text-amber-400" />
                <span>Masuk Dashboard</span>
                <ArrowRight className="size-3.5" />
              </Link>

              {/* Mobile hamburger menu toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-1.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
                aria-label="Buka Menu Navigasi"
              >
                {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Dropdown Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto mx-auto mt-2 max-w-lg px-3 lg:hidden">
            <div className="rounded-2xl bg-white/98 backdrop-blur-xl border border-slate-200/95 shadow-xl p-3 flex flex-col gap-1 text-xs font-bold font-heading">
              <a
                href="#fitur"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100 hover:text-blue-900 transition-colors"
              >
                Pilar Sistem
              </a>
              <a
                href="#alur"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100 hover:text-blue-900 transition-colors"
              >
                Alur Izin
              </a>
              <a
                href="#kalkulator"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100 hover:text-blue-900 transition-colors flex items-center justify-between"
              >
                <span>Cek Jam Malam</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] bg-cyan-100 text-cyan-800 font-extrabold">Instant</span>
              </a>
              <a
                href="#radar"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100 hover:text-blue-900 transition-colors"
              >
                Radar Ruang & Lab
              </a>
              <a
                href="#lacak"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100 hover:text-blue-900 transition-colors"
              >
                Status Izin / Lacak Tiket
              </a>
              <a
                href={portalSettings?.maps_url || "https://maps.google.com/?q=UNS+Kampus+Caruban+Madiun"}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-blue-950 hover:bg-blue-50 transition-colors flex items-center justify-between"
              >
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-amber-500" />
                  <span>Google Maps Kampus Madiun</span>
                </span>
                <ExternalLink className="size-3 text-slate-400" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* 3. HERO SECTION PANORAMIC: MAHALAB SMART PASS EXPERIENCE */}
      <section className="relative min-h-[620px] lg:min-h-[680px] flex flex-col justify-between text-white overflow-hidden py-16 lg:py-24">
        {/* BACKGROUND SLIDESHOW WITH SMOOTH CROSS-FADE */}
        <div className="absolute inset-0 z-0">
          <div
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${heroIndex === 0 ? "opacity-100 scale-105" : "opacity-0 scale-100"
              } transform transition-transform duration-10000`}
            style={{ backgroundImage: "url('/images/hero_slide1.jpg')" }}
          ></div>
          <div
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${heroIndex === 1 ? "opacity-100 scale-105" : "opacity-0 scale-100"
              } transform transition-transform duration-10000`}
            style={{ backgroundImage: "url('/images/hero_slide2.jpg')" }}
          ></div>
          <div
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${heroIndex === 2 ? "opacity-100 scale-105" : "opacity-0 scale-100"
              } transform transition-transform duration-10000`}
            style={{ backgroundImage: `url('${portalSettings?.hero_banner_image || "/images/hero_slide3.jpg"}')` }}
          ></div>

          {/* DUSK GRADIENT & DOT MATRIX OVERLAYS */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/98 via-slate-950/90 to-slate-900/50"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-transparent to-black/60"></div>
          <div className="absolute inset-0 hero-dot-grid opacity-25 pointer-events-none"></div>

          {/* WATERMARK EMBLEM: MAHALAB SMART PASS (Top-Right Floating Liquid Glass) */}
          <div className="absolute top-6 right-6 lg:top-8 lg:right-10 z-20 flex items-center gap-3 px-4 py-2 rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-white/20 shadow-2xl">
            <img
              src={portalSettings?.logo_url || "/images/mahalab_logo.png"}
              alt="MahaLab Logo"
              className="size-8 rounded-xl object-contain shrink-0 p-0.5 bg-blue-950/70 border border-blue-400/30"
            />
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2 leading-tight">
                <span className="text-sm font-black text-white font-heading tracking-tight">
                  {portalSettings?.nama_portal ? portalSettings.nama_portal.split(" ")[0] : "MahaLab"} <span className="text-amber-400">PASS</span>
                </span>
                <span className="text-[10px] font-extrabold text-cyan-300 uppercase tracking-wider bg-cyan-950/90 px-1.5 py-0.5 rounded border border-cyan-400/30">
                  UNS Madiun
                </span>
              </div>
              <span className="text-[10px] text-amber-300 font-medium tracking-wide leading-tight mt-0.5">
                * Gambar hanya pemanis
              </span>
            </div>
          </div>
        </div>

        {/* HERO CONTENT */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-1 flex flex-col justify-center my-auto">
          <div className="max-w-3xl space-y-6">
            {/* SLIDE 0 */}
            {heroIndex === 0 && (
              <div className="space-y-4 animate-in fade-in duration-500">
                <div className="capsule-liquid-hero px-4 py-2 gap-2 text-xs font-extrabold tracking-wider uppercase mb-2 text-cyan-200 shadow-xl">
                  <span className="size-2 rounded-full bg-cyan-400 animate-ping shadow-[0_0_10px_#22d3ee]"></span>
                  <span>{portalSettings?.hero_tagline || "MahaLab UNS • Sistem Perizinan Akses Lab & Ruangan"}</span>
                </div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight font-heading drop-shadow-md">
                  {portalSettings?.hero_title || "Izin Riset, Lab & Fasilitas Mandiri Mahasiswa"}
                </h1>
                <p className="text-sm sm:text-lg text-slate-100 leading-relaxed font-normal max-w-2xl drop-shadow-sm">
                  {portalSettings?.hero_description || "Portal resmi mahasiswa Kampus Caruban Madiun untuk perizinan penggunaan laboratorium praktikum, riset TA, dan kegiatan HIMA di luar jam kuliah dengan verifikasi dosen dan notifikasi otomatis ke WAG Satpam."}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={() => openAuthModal()}
                    className="px-7 py-4 rounded-xl text-slate-950 text-xs sm:text-sm font-extrabold font-heading cursor-pointer liquid-glass-btn liquid-btn-gold inline-flex items-center gap-2.5 shadow-xl"
                  >
                    <span>AJUKAN IZIN MAHALAB</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                  <a
                    href="#radar"
                    className="px-7 py-4 rounded-xl text-white text-xs sm:text-sm font-bold font-heading liquid-glass-btn liquid-glass-dark inline-flex items-center gap-2 hover:border-white/40"
                  >
                    <span>RADAR OKUPANSI LIVE</span>
                  </a>
                </div>
              </div>
            )}

            {/* SLIDE 1 */}
            {heroIndex === 1 && (
              <div className="space-y-4 animate-in fade-in duration-500">
                <div className="capsule-liquid-hero px-4 py-2 gap-2 text-xs font-extrabold tracking-wider uppercase mb-2 text-emerald-200 shadow-xl">
                  <span className="size-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#34d399]"></span>
                  <span>Otentikasi Cerdas Kalab &amp; Pembina HIMA</span>
                </div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight font-heading drop-shadow-md">
                  Alur Verifikasi Cepat &amp; Bebas Bentrok
                </h1>
                <p className="text-sm sm:text-lg text-slate-100 leading-relaxed font-normal max-w-2xl drop-shadow-sm">
                  Pengajuan otomatis diarahkan ke pejabat berwenang: Kepala Lab (Kalab) untuk laboratorium praktikum &amp; sains, atau Pembina HIMA untuk ruang kegiatan organisasi mahasiswa.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#alur"
                    className="px-7 py-4 rounded-xl text-slate-950 text-xs sm:text-sm font-extrabold font-heading liquid-glass-btn liquid-btn-gold inline-flex items-center gap-2.5 shadow-xl"
                  >
                    <span>PELAJARI 4 LANGKAH APPROVAL</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </a>
                  <a
                    href="#kalkulator"
                    className="px-7 py-4 rounded-xl text-white text-xs sm:text-sm font-bold font-heading liquid-glass-btn liquid-glass-dark inline-flex items-center gap-2 hover:border-white/40"
                  >
                    <span>CEK KELAYAKAN JAM</span>
                  </a>
                </div>
              </div>
            )}

            {/* SLIDE 2 */}
            {heroIndex === 2 && (
              <div className="space-y-4 animate-in fade-in duration-500">
                <div className="capsule-liquid-hero px-4 py-2 gap-2 text-xs font-extrabold tracking-wider uppercase mb-2 text-cyan-200 shadow-xl">
                  <span className="size-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_#22d3ee]"></span>
                  <span>Integrasi Pos Pengamanan Satpam &amp; WA Notifikasi</span>
                </div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight font-heading drop-shadow-md">
                  Notifikasi Otomatis ke WhatsApp Group Satpam
                </h1>
                <p className="text-sm sm:text-lg text-slate-100 leading-relaxed font-normal max-w-2xl drop-shadow-sm">
                  Izin yang telah disetujui menerbitkan tiket digital Resmi resmi untuk pemindaian saat Check-In di gerbang kampus malam hari dan akhir pekan.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#lacak"
                    className="px-7 py-4 rounded-xl text-slate-950 text-xs sm:text-sm font-extrabold font-heading liquid-glass-btn liquid-btn-gold inline-flex items-center gap-2.5 shadow-xl"
                  >
                    <span>CEK STATUS PERSETUJUAN IZIN</span>
                    <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                  </a>
                  <button
                    onClick={() => openAuthModal()}
                    className="px-7 py-4 rounded-xl text-white text-xs sm:text-sm font-bold font-heading liquid-glass-btn liquid-glass-dark inline-flex items-center gap-2 hover:border-white/40 cursor-pointer"
                  >
                    <span>LOGIN AKUN MAHASISWA</span>
                  </button>
                </div>
              </div>
            )}

            {/* 3 KLAIM MAHALAB (UNIFORM RESPONSIVE 3-COLUMN GRID DARI DATABASE) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-3 w-full max-w-3xl">
              {/* KLAIM 1 */}
              <div className="flex items-center gap-3 bg-slate-950/85 backdrop-blur-xl px-4 py-3 rounded-2xl border border-cyan-500/40 shadow-xl hover:border-cyan-400 transition-all group">
                <div className="size-10 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center border border-cyan-400/40 shrink-0 group-hover:scale-105 transition-transform">
                  <Cpu className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-black text-white font-heading tracking-tight block truncate">
                    {portalSettings?.stat_lab_count || "15 Lab & Riset"}
                  </span>
                  <span className="text-xs text-slate-200 block font-semibold truncate mt-0.5">
                    {portalSettings?.stat_lab_sub || "Gedung Biru & Oranye"}
                  </span>
                </div>
              </div>

              {/* KLAIM 2 */}
              <div className="flex items-center gap-3 bg-slate-950/85 backdrop-blur-xl px-4 py-3 rounded-2xl border border-amber-500/40 shadow-xl hover:border-amber-400 transition-all group">
                <div className="size-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-400/40 shrink-0 group-hover:scale-105 transition-transform">
                  <Shield className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-black text-amber-400 font-heading tracking-tight block truncate">
                    {portalSettings?.stat_clash_text || "Zero Clash"}
                  </span>
                  <span className="text-xs text-slate-200 block font-semibold truncate mt-0.5">
                    {portalSettings?.stat_clash_sub || "100% Bebas Bentrok"}
                  </span>
                </div>
              </div>

              {/* KLAIM 3 */}
              <div className="flex items-center gap-3 bg-slate-950/85 backdrop-blur-xl px-4 py-3 rounded-2xl border border-emerald-500/40 shadow-xl hover:border-emerald-400 transition-all group">
                <div className="size-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center border border-emerald-400/40 shrink-0 group-hover:scale-105 transition-transform">
                  <BellRing className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-black text-emerald-300 font-heading tracking-tight block truncate">
                    {portalSettings?.stat_satpam_text || "WAG Satpam"}
                  </span>
                  <span className="text-xs text-slate-200 block font-semibold truncate mt-0.5">
                    {portalSettings?.stat_satpam_sub || "Auto Notif Disetujui"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM CONTROLS & SLIDER */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-6">
          <div className="flex items-end justify-between flex-wrap gap-4 border-t border-white/15 pt-4">
            <div>
              <a
                href="#fitur"
                className="capsule-liquid-glass px-5 py-2.5 gap-2 text-xs font-bold text-slate-900 hover:text-blue-900 transition-all shadow-md bg-white/90"
              >
                <span>Eksplorasi Fitur MahaLab</span>
                <ChevronDown className="w-3.5 h-3.5 text-blue-800 animate-bounce" />
              </a>
            </div>

            <div className="flex flex-col items-end gap-2.5">
              <div className="flex items-center gap-3 capsule-liquid-hero px-4 py-2 text-white shadow-2xl">
                <button
                  type="button"
                  onClick={heroPrev}
                  className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/20 transition-all cursor-pointer"
                  aria-label="Slide Sebelumnya"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
                </button>

                <div className="flex items-center gap-1.5 px-2">
                  <div
                    className={`hero-dot h-1.5 rounded-full transition-all duration-300 ${
                      heroIndex === 0 ? "w-6 bg-cyan-400 shadow-[0_0_8px_#22d3ee]" : "w-2 bg-white/30"
                    }`}
                  ></div>
                  <div
                    className={`hero-dot h-1.5 rounded-full transition-all duration-300 ${
                      heroIndex === 1 ? "w-6 bg-cyan-400 shadow-[0_0_8px_#22d3ee]" : "w-2 bg-white/30"
                    }`}
                  ></div>
                  <div
                    className={`hero-dot h-1.5 rounded-full transition-all duration-300 ${
                      heroIndex === 2 ? "w-6 bg-cyan-400 shadow-[0_0_8px_#22d3ee]" : "w-2 bg-white/30"
                    }`}
                  ></div>
                </div>

                <span className="text-xs font-mono font-extrabold text-cyan-300 tracking-wider px-1">
                  0{heroIndex + 1} / 0{totalHeroSlides}
                </span>

                <button
                  type="button"
                  onClick={heroNext}
                  className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/20 transition-all cursor-pointer"
                  aria-label="Slide Selanjutnya"
                >
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              <div className="capsule-liquid-hero px-3.5 py-1.5 text-xs text-slate-100 font-medium tracking-wide flex items-center gap-2 shadow-lg">
                <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>
                  <strong className="text-amber-300 font-bold">* Gambar hanya pemanis:</strong>{" "}
                  {heroIndex === 0 && "Laboratorium Komputer & Riset AI • Kampus Caruban UNS Madiun"}
                  {heroIndex === 1 && "Ruang Diskusi Akademik & Verifikasi Dosen • Kampus Caruban UNS Madiun"}
                  {heroIndex === 2 && "Gerbang Resmi & Fasilitas Gedung Kampus Caruban UNS Madiun"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTION 4 PILAR UTAMA MAHALAB (REVEAL-ON-SCROLL) */}
      <section id="fitur" className="py-20 sm:py-24 bg-white border-b border-slate-200 relative overflow-hidden scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal-init">
            <div className="capsule-liquid-blue px-4 py-2 gap-2 text-xs font-extrabold uppercase tracking-wider mb-3 shadow-xs">
              <Layers className="w-3.5 h-3.5 text-blue-900" />
              <span>Ekosistem Terintegrasi Khusus Mahasiswa</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 font-heading tracking-tight">
              4 Pilar Keunggulan Sistem MahaLab UNS
            </h2>
            <p className="text-sm sm:text-base text-slate-700 font-medium mt-2.5 leading-relaxed">
              Dirancang dengan standar keamanan kampus tinggi, kepatuhan jam malam, dan transparansi persetujuan pejabat verifikator.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* PILAR 1 */}
            <div className="rounded-2xl border-2 border-slate-200/90 bg-white p-6 hover:border-cyan-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between reveal-init group">
              <div>
                <div className="size-12 rounded-xl bg-cyan-100 text-cyan-900 flex items-center justify-center mb-5 group-hover:bg-cyan-600 group-hover:text-white transition-colors shadow-xs">
                  <Laptop className="size-6" />
                </div>
                <h3 className="text-base font-extrabold text-slate-950 font-heading mb-2 group-hover:text-cyan-800 transition-colors">
                  1. Smart Lab Reservation
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  Akses reservasi mandiri untuk Lab Komputer, Lab AI Workstation, Lab Mekatronika, dan Laboratorium Sains Pangan untuk riset &amp; skripsi.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200 text-xs font-bold text-cyan-900 flex items-center justify-between">
                <span>Riset Tugas Akhir &bull; Mandiri</span>
                <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* PILAR 2 */}
            <div className="rounded-2xl border-2 border-slate-200/90 bg-white p-6 hover:border-amber-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between reveal-init group">
              <div>
                <div className="size-12 rounded-xl bg-amber-100 text-amber-950 flex items-center justify-center mb-5 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors shadow-xs">
                  <BellRing className="size-6" />
                </div>
                <h3 className="text-base font-extrabold text-slate-950 font-heading mb-2 group-hover:text-amber-800 transition-colors">
                  2. Notifikasi Real-time WAG Satpam
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  Penerbitan tiket digital Resmi unik yang terhubung otomatis ke pos Satpam gerbang kampus untuk verifikasi Check-In fisik mahasiswa.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200 text-xs font-bold text-amber-900 flex items-center justify-between">
                <span>Pass Pos Satpam &bull; Anti-Pemalsuan</span>
                <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* PILAR 3 */}
            <div className="rounded-2xl border-2 border-slate-200/90 bg-white p-6 hover:border-blue-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between reveal-init group">
              <div>
                <div className="size-12 rounded-xl bg-blue-100 text-blue-950 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-xs">
                  <UserCheck className="size-6" />
                </div>
                <h3 className="text-base font-extrabold text-slate-950 font-heading mb-2 group-hover:text-blue-800 transition-colors">
                  3. Role Routing Approval
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  Sistem otomatis mengarahkan permohonan ke Kalab untuk fasilitas laboratorium, dan Pembina HIMA untuk ruang ormawa/ruang kelas.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200 text-xs font-bold text-blue-900 flex items-center justify-between">
                <span>Kalab &amp; Pembina HIMA &bull; Transparan</span>
                <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* PILAR 4 */}
            <div className="rounded-2xl border-2 border-slate-200/90 bg-white p-6 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between reveal-init group">
              <div>
                <div className="size-12 rounded-xl bg-indigo-100 text-indigo-950 flex items-center justify-center mb-5 group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-xs">
                  <Layers className="size-6" />
                </div>
                <h3 className="text-base font-extrabold text-slate-950 font-heading mb-2 group-hover:text-indigo-800 transition-colors">
                  4. Live Radar Jam Malam
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  Pemantauan okupansi real-time memastikan izin hanya terbit di luar jam perkuliahan reguler (Senin-Jumat 17.15-21.00 WIB &amp; Weekend 08.00-20.00 WIB).
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200 text-xs font-bold text-indigo-950 flex items-center justify-between">
                <span>Validasi Jam Malam &bull; Aman</span>
                <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SECTION ALUR IZIN AKSES RUANG & LAB (STEP CONNECTOR) */}
      <section id="alur" className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200 relative scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal-init">
            <div className="capsule-liquid-blue px-4 py-2 gap-2 text-xs font-extrabold uppercase tracking-wider mb-3 shadow-xs">
              <span className="size-2 rounded-full bg-blue-600 animate-pulse"></span>
              <span>Alur Kerja Terpadu Mahasiswa</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 font-heading tracking-tight">
              4 Langkah Alur Pengajuan Izin Akses
            </h2>
            <p className="text-sm sm:text-base text-slate-700 font-medium mt-2.5 leading-relaxed">
              Sistem terdigitalisasi bebas birokrasi manual kertas. Setiap tahap tercatat transparan dan langsung terhubung ke WhatsApp Satpam pos gerbang.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* STEP 1 */}
            <div className="bg-white rounded-2xl p-6 border-2 border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-cyan-500 group flex flex-col justify-between reveal-init">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="size-12 rounded-xl bg-blue-950 text-cyan-300 font-black text-lg flex items-center justify-center font-heading shadow-md group-hover:scale-110 transition-transform">
                    01
                  </span>
                  <span className="text-xs font-extrabold text-blue-950 bg-blue-100 px-3 py-1 rounded-md border border-blue-300">
                    Google Student
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-950 font-heading mb-2 group-hover:text-blue-900 transition-colors">
                  Login Akun Mahasiswa
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  Masuk menggunakan email Google Student UNS resmi (<code className="text-blue-800 font-bold">@student.uns.ac.id</code>). Identitas nama, NIM, dan prodi otomatis terkunci sebagai PIC.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-200 text-xs font-bold text-slate-800">
                Otentikasi Akun Otomatis
              </div>
            </div>

            {/* STEP 2 */}
            <div className="bg-white rounded-2xl p-6 border-2 border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-amber-500 group flex flex-col justify-between reveal-init">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="size-12 rounded-xl bg-amber-500 text-slate-950 font-black text-lg flex items-center justify-center font-heading shadow-md group-hover:scale-110 transition-transform">
                    02
                  </span>
                  <span className="text-xs font-extrabold text-amber-950 bg-amber-100 px-3 py-1 rounded-md border border-amber-300">
                    Radar Okupansi
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-950 font-heading mb-2 group-hover:text-amber-800 transition-colors">
                  Pilih Lab &amp; Cek Jam
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  Cek ketersediaan pada Radar Okupansi. Pilih jam izin yang sah: malam hari (17.15-21.00 WIB) atau akhir pekan (08.00-20.00 WIB).
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-200 text-xs font-bold text-slate-800">
                Kepatuhan Batas Jam Malam
              </div>
            </div>

            {/* STEP 3 */}
            <div className="bg-white rounded-2xl p-6 border-2 border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-blue-500 group flex flex-col justify-between reveal-init">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="size-12 rounded-xl bg-blue-900 text-white font-black text-lg flex items-center justify-center font-heading shadow-md group-hover:scale-110 transition-transform">
                    03
                  </span>
                  <span className="text-xs font-extrabold text-blue-950 bg-blue-100 px-3 py-1 rounded-md border border-blue-300">
                    Role Verification
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-950 font-heading mb-2 group-hover:text-blue-800 transition-colors">
                  Verifikasi Kalab / Pembina
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  Unggah surat pengantar tugas akhir / proposal ormawa. Permohonan diverifikasi Kalab untuk lab atau Pembina HIMA untuk ruang kelas.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-200 text-xs font-bold text-slate-800">
                Approval Digital Terpadu
              </div>
            </div>

            {/* STEP 4 */}
            <div className="bg-white rounded-2xl p-6 border-2 border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-emerald-500 group flex flex-col justify-between reveal-init">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="size-12 rounded-xl bg-emerald-600 text-white font-black text-lg flex items-center justify-center font-heading shadow-md group-hover:scale-110 transition-transform">
                    04
                  </span>
                  <span className="text-xs font-extrabold text-emerald-950 bg-emerald-100 px-3 py-1 rounded-md border border-emerald-300">
                    Notif WAG Satpam
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-950 font-heading mb-2 group-hover:text-emerald-800 transition-colors">
                  ACC &amp; Notif WAG Satpam
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  Surat Izin Digital terbit instan. Satpam pos gerbang memverifikasi identitas mahasiswa (KTM) saat mahasiswa masuk dan konfirmasi kepulangan tepat sebelum jam malam.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-200 text-xs font-bold text-emerald-800">
                Check-In &bull; Validasi Pos Satpam
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE ELIGIBILITY CHECKER (KALKULATOR KELAYAKAN JAM IZIN) */}
      <section id="kalkulator" className="py-20 bg-white border-b border-slate-200 scroll-mt-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-950 rounded-3xl p-8 sm:p-12 text-white shadow-2xl border border-cyan-500/20 reveal-init">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/90 border border-cyan-400/50 text-cyan-300 text-xs font-extrabold uppercase tracking-wider mb-3 shadow-md backdrop-blur-md">
                <Clock className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Simulasi Cepat Kepatuhan Jam Kampus</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black font-heading text-white tracking-tight">
                Cek Kelayakan Jadwal Izin MahaLab
              </h2>
              <p className="text-sm sm:text-base text-slate-200 mt-2 leading-relaxed font-normal">
                Uji apakah tanggal dan jam kegiatan Anda memenuhi SOP jam malam kampus (Hari Kerja 17.15-21.00 WIB &bull; Akhir Pekan 08.00-20.00 WIB) sebelum login.
              </p>
            </div>

            <form onSubmit={handleCekKelayakan} className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-2 uppercase tracking-wider font-heading">
                  Pilih Tanggal:
                </label>
                <input
                  type="date"
                  value={cekTanggal}
                  onChange={(e) => setCekTanggal(e.target.value)}
                  className="w-full h-11 bg-slate-950/90 border border-slate-600 hover:border-cyan-400 focus:border-cyan-400 rounded-xl px-3.5 text-sm font-semibold text-white focus:ring-2 focus:ring-cyan-400/30 focus:outline-none [color-scheme:dark] transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-2 uppercase tracking-wider font-heading">
                  Jam Mulai:
                </label>
                <input
                  type="time"
                  value={cekJamMulai}
                  onChange={(e) => setCekJamMulai(e.target.value)}
                  className="w-full h-11 bg-slate-950/90 border border-slate-600 hover:border-cyan-400 focus:border-cyan-400 rounded-xl px-3.5 text-sm font-semibold text-white focus:ring-2 focus:ring-cyan-400/30 focus:outline-none font-mono [color-scheme:dark] transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-2 uppercase tracking-wider font-heading">
                  Jam Selesai:
                </label>
                <input
                  type="time"
                  value={cekJamSelesai}
                  onChange={(e) => setCekJamSelesai(e.target.value)}
                  className="w-full h-11 bg-slate-950/90 border border-slate-600 hover:border-cyan-400 focus:border-cyan-400 rounded-xl px-3.5 text-sm font-semibold text-white focus:ring-2 focus:ring-cyan-400/30 focus:outline-none font-mono [color-scheme:dark] transition-colors"
                  required
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full h-11 px-4 rounded-xl bg-cyan-400 hover:bg-cyan-300 active:scale-[0.98] text-slate-950 font-black text-sm font-heading shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Search className="w-4 h-4 text-slate-950 stroke-[2.5]" />
                  <span>Uji Kelayakan</span>
                </button>
              </div>
            </form>

            {/* HASIL UJI */}
            {cekHasil && (
              <div
                className={`mt-6 p-5 rounded-2xl border ${
                  cekHasil.valid
                    ? "bg-emerald-950/80 border-emerald-400 text-emerald-100"
                    : "bg-red-950/80 border-red-400 text-red-100"
                } animate-in fade-in zoom-in-95 duration-200 shadow-xl`}
              >
                <div className="flex items-start gap-3">
                  {cekHasil.valid ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <h4 className="text-sm font-black font-heading">{cekHasil.judul}</h4>
                    <p className="text-xs text-slate-100 mt-1 leading-relaxed font-medium">{cekHasil.pesan}</p>
                    {cekHasil.valid && (
                      <div className="mt-3 flex items-center gap-3">
                        <button
                          onClick={() => openAuthModal()}
                          className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs font-heading transition-all cursor-pointer shadow-sm"
                        >
                          Lanjut Ajukan Izin Sekarang &rarr;
                        </button>
                        <span className="text-xs text-emerald-300 font-bold">
                          Target Verifikator: {cekHasil.verifikator}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. SECTION RADAR OKUPANSI REAL-TIME MAHALAB */}
      <section id="radar" className="py-20 sm:py-24 bg-white border-b border-slate-200 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 reveal-init">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/90 text-blue-950 text-xs font-black uppercase tracking-wider mb-3 shadow-xs">
                <span className="relative flex size-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full size-2.5 bg-blue-700"></span>
                </span>
                <span>Sinkronisasi Jadwal Kampus &amp; Sesi Izin Malam</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 font-heading tracking-tight">
                Radar Okupansi Laboratorium &amp; Fasilitas Mahasiswa
              </h2>
              <p className="text-sm sm:text-base text-slate-700 mt-2 font-medium leading-relaxed">
                Ketersediaan ruang berlaku eksklusif pada 1 tanggal spesifik. Slot berlabel biru siap dipilih untuk pengajuan izin.
              </p>
            </div>
            <div className="shrink-0 flex items-center">
              <button
                onClick={() => openAuthModal()}
                className="h-11 px-5 sm:px-6 rounded-xl bg-blue-950 hover:bg-blue-900 active:scale-[0.98] text-white font-black text-xs sm:text-sm font-heading shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-2.5 group whitespace-nowrap"
              >
                <span>Ajukan Izin Fasilitas</span>
                <div className="size-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <ArrowRight className="size-3.5 stroke-[2.5]" />
                </div>
              </button>
            </div>
          </div>

          {/* LEGENDA WARNA & FILTER BAR */}
          <div className="p-5 rounded-2xl bg-slate-50 border-2 border-slate-200/90 shadow-sm mb-6 reveal-init">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* LEGENDA WARNA */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-heading font-bold">
                <span className="text-slate-800 font-extrabold text-xs uppercase tracking-wider">Keterangan:</span>
                <div className="flex items-center gap-2 bg-emerald-100 text-emerald-950 px-3 py-1.5 rounded-lg border border-emerald-300 font-extrabold shadow-2xs">
                  <span className="size-2.5 rounded-sm bg-emerald-600 animate-pulse"></span>
                  <span>Hijau = Sedang Digunakan (Live)</span>
                </div>
                <div className="flex items-center gap-2 bg-amber-100 text-amber-950 px-3 py-1.5 rounded-lg border border-amber-300 font-extrabold shadow-2xs">
                  <span className="size-2.5 rounded-sm bg-amber-600"></span>
                  <span>Oren = Terjadwal (Izin Sah)</span>
                </div>
                <div className="flex items-center gap-2 bg-blue-100 text-blue-950 px-3 py-1.5 rounded-lg border border-blue-300 font-extrabold shadow-2xs">
                  <span className="size-2.5 rounded-sm bg-blue-600"></span>
                  <span>Biru = Tersedia untuk Izin</span>
                </div>
              </div>

              {/* FILTER GEDUNG */}
              <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setActiveGedung("semua")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold font-heading transition-all cursor-pointer ${
                    activeGedung === "semua"
                      ? "bg-blue-950 text-white shadow-xs"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  Semua Gedung
                </button>
                <button
                  type="button"
                  onClick={() => setActiveGedung("biru")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold font-heading transition-all cursor-pointer ${
                    activeGedung === "biru"
                      ? "bg-blue-950 text-white shadow-xs"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  Gedung Biru
                </button>
                <button
                  type="button"
                  onClick={() => setActiveGedung("oranye")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold font-heading transition-all cursor-pointer ${
                    activeGedung === "oranye"
                      ? "bg-blue-950 text-white shadow-xs"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  Gedung Oranye
                </button>
              </div>
            </div>

            {/* TABS HARI & DATE PICKER */}
            <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {dayList.map((d) => {
                  const isActive = d === activeDay;
                  const isRealToday = d === todayKey;

                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => handleSelectDay(d)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
                        isActive
                          ? "bg-blue-950 text-white shadow-xs"
                          : "bg-white border border-slate-300 text-slate-800 hover:bg-slate-100 shadow-2xs"
                      }`}
                    >
                      <span>{dayNamesIndo[d]}</span>
                      {isRealToday && (
                        <span
                          className={`px-1.5 py-0.2 rounded text-[10px] font-black ${
                            isActive
                              ? "bg-amber-400 text-blue-950"
                              : "bg-amber-100 text-amber-950 border border-amber-300"
                          }`}
                        >
                          Hari Ini
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5 bg-white px-4 py-2 rounded-xl border border-cyan-400 shadow-xs hover:border-cyan-600 transition-all">
                <div className="size-8 rounded-lg bg-cyan-100 text-cyan-900 flex items-center justify-center shrink-0 border border-cyan-200">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-black text-cyan-900 uppercase tracking-wider">
                    Pilih Tanggal Booking:
                  </span>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => handleDateChange(e.target.value)}
                    className="text-xs font-black text-slate-950 bg-transparent border-0 focus:ring-0 p-0 cursor-pointer font-heading"
                  />
                </div>
              </div>
            </div>

            {/* INFO TANGGAL AKTIF */}
            <div className="mt-3.5 pt-3 border-t border-slate-200 flex items-center justify-between flex-wrap gap-2 text-xs font-bold text-slate-700">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-cyan-500 animate-pulse"></span>
                <span>
                  Menampilkan Okupansi MahaLab: <strong className="text-slate-950 font-black">{formattedSelectedDate} {isToday ? "(Hari Ini)" : ""}</strong>
                </span>
              </div>
              <div className="text-slate-600 text-xs font-semibold">
                * Peminjaman berlaku eksklusif pada 1 tanggal pelaksanaan saja.
              </div>
            </div>
          </div>

          {/* TABEL RADAR 3 SESI */}
          <div className="overflow-x-auto rounded-2xl border-2 border-slate-200/90 bg-white shadow-sm reveal-init">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-slate-950 text-white text-xs font-black font-heading uppercase tracking-wider">
                  <th className="p-4 sm:p-5 w-1/4 border-r border-slate-800">Ruangan &amp; Gedung</th>
                  <th className="p-4 sm:p-5 w-1/4 text-center border-r border-slate-800 bg-blue-950">
                    <div>Halfday Pagi</div>
                    <div className="text-[11px] text-cyan-300 font-mono font-bold normal-case mt-0.5">
                      07:30 - 12:00 WIB
                    </div>
                  </th>
                  <th className="p-4 sm:p-5 w-1/4 text-center border-r border-slate-800 bg-blue-950/80">
                    <div>Halfday Sore</div>
                    <div className="text-[11px] text-amber-300 font-mono font-bold normal-case mt-0.5">
                      12:30 - 17:00 WIB
                    </div>
                  </th>
                  <th className="p-4 sm:p-5 w-1/4 text-center bg-slate-900">
                    <div>Sesi Izin Malam / Weekend</div>
                    <div className="text-[11px] text-cyan-300 font-mono font-bold normal-case mt-0.5">
                      17:15 - 21:00 WIB (Batas Malam)
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs text-slate-800">
                {filteredRuangs.map((r) => {
                  const slotPagi = getSlotStatus(r.id, "pagi");
                  const slotSore = getSlotStatus(r.id, "sore");
                  const slotMalam = getSlotStatus(r.id, "malam");

                  const renderSlot = (slot: { type: string; title: string; pic: string }) => {
                    if (slot.type === "live") {
                      return (
                        <div className="p-3 rounded-xl bg-emerald-600 text-white border-2 border-emerald-400 font-heading shadow-xs">
                          <div className="text-xs font-black leading-snug line-clamp-1">{slot.title}</div>
                          <div className="text-[10px] text-emerald-100 font-bold mt-1">PIC: {slot.pic}</div>
                          <div className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded text-[9px] bg-emerald-800 font-bold uppercase tracking-wider text-white">
                            <span className="size-1.5 rounded-sm bg-emerald-300 animate-ping"></span>
                            <span>Sedang Digunakan (Live)</span>
                          </div>
                        </div>
                      );
                    }
                    if (slot.type === "booked") {
                      return (
                        <div className="p-3 rounded-xl bg-amber-600 text-white font-heading shadow-xs border border-amber-500">
                          <div className="text-xs font-black leading-snug line-clamp-1">{slot.title}</div>
                          <div className="text-[10px] text-amber-100 font-bold mt-1">PIC: {slot.pic}</div>
                          <div className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded text-[9px] bg-amber-800 font-bold uppercase tracking-wider text-white">
                            <span className="size-1.5 rounded-sm bg-amber-300"></span>
                            <span>Sudah Dibooking (Oren)</span>
                          </div>
                        </div>
                      );
                    }
                    return (
                      <div className="h-full min-h-[72px] rounded-xl border-2 border-slate-200 bg-slate-50/90 p-3 flex flex-col items-center justify-center text-center hover:bg-blue-50/90 hover:border-blue-400 transition-all shadow-2xs">
                        <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                          <span className="size-2 rounded-full bg-blue-600 shadow-[0_0_6px_#2563eb]"></span>
                          <span>Tersedia untuk Izin</span>
                        </div>
                        <button
                          onClick={() => openAuthModal(r.nama)}
                          className="text-xs font-black text-blue-700 hover:text-blue-950 underline mt-1.5 cursor-pointer flex items-center gap-1"
                        >
                          + Ajukan Izin MahaLab
                        </button>
                      </div>
                    );
                  };

                  return (
                    <tr key={r.id} className="hover:bg-slate-50 transition-colors group">
                      <td className="p-4 sm:p-5 border-r border-slate-200">
                        <div className="flex items-center gap-3.5">
                          <div className="relative size-16 rounded-xl overflow-hidden shadow-xs shrink-0 border border-slate-200 group-hover:border-blue-500 transition-colors">
                            <img
                              src={r.image}
                              alt={r.nama}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-blue-950 text-cyan-300 font-black text-[9px] font-heading border border-cyan-500/30">
                              {r.kode}
                            </div>
                          </div>
                          <div>
                            <div className="font-extrabold text-slate-950 text-sm sm:text-base font-heading group-hover:text-blue-900 transition-colors">
                              {r.nama}
                            </div>
                            <div className="text-xs text-slate-700 font-semibold mt-1 flex items-center gap-1.5 flex-wrap">
                              <span className="px-2 py-0.5 rounded bg-slate-200/80 font-bold text-slate-900 text-[11px] border border-slate-300">
                                {r.gedung}
                              </span>
                              <span>&bull;</span>
                              <span>{r.kursi} Kursi</span>
                              <span>&bull;</span>
                              <span>Verifikator: <strong className="text-slate-950 font-bold">{r.verifikator}</strong></span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5 sm:p-4 border-r border-slate-200 align-middle">
                        {renderSlot(slotPagi)}
                      </td>
                      <td className="p-3.5 sm:p-4 border-r border-slate-200 align-middle">
                        {renderSlot(slotSore)}
                      </td>
                      <td className="p-3.5 sm:p-4 align-middle bg-cyan-50/30">
                        {renderSlot(slotMalam)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. SECTION CEK STATUS PERSETUJUAN & NOTIFIKASI WAG */}
      <section id="lacak" className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200 scroll-mt-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-slate-200 shadow-xl reveal-init">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <div className="capsule-liquid-emerald px-4 py-2 gap-2 text-xs font-extrabold mb-3 shadow-xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Sistem Verifikasi Pos Satpam &amp; ACC Dosen</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 font-heading tracking-tight">
                  Cek Status Pengajuan Izin Mahasiswa
                </h2>
                <p className="text-sm sm:text-base text-slate-700 mt-2 font-medium leading-relaxed">
                  Masukkan <strong>NIM</strong> (contoh: <code className="text-blue-800 font-mono font-bold">V3924005</code>), <strong>Nama Mahasiswa</strong>, atau <strong>Nomor Tiket</strong> untuk memeriksa secara live apakah permohonan izin lab/ruangan Anda sudah di-ACC atau masih menunggu verifikasi.
                </p>
              </div>
              <div className="size-14 rounded-2xl bg-cyan-100 border border-cyan-300 text-cyan-950 flex items-center justify-center shrink-0 shadow-sm">
                <BellRing className="size-8 text-cyan-800" />
              </div>
            </div>

            <form onSubmit={handleLacakTiket} className="flex flex-wrap gap-3">
              <div className="relative flex-1 min-w-[240px]">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-500" />
                <input
                  type="text"
                  value={ticketInput}
                  onChange={(e) => {
                    setTicketInput(e.target.value);
                    if (ticketSearchError) setTicketSearchError(null);
                  }}
                  placeholder="Ketik NIM (contoh: V3924005), Nama Mahasiswa, atau No. Tiket..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-slate-300 text-sm font-semibold text-slate-950 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none placeholder:text-slate-400 shadow-2xs"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isSearchingTicket}
                className="px-7 py-3.5 rounded-xl bg-blue-950 hover:bg-blue-900 text-amber-300 font-extrabold text-xs font-heading shadow-md transition-all cursor-pointer flex items-center gap-2 disabled:opacity-50"
              >
                {isSearchingTicket ? (
                  <>
                    <Loader2 className="size-4 animate-spin text-amber-300" />
                    <span>Mengecek Database...</span>
                  </>
                ) : (
                  <>
                    <span>Cek Status Pengajuan</span>
                    <ArrowRight className="size-4" />
                  </>
                )}
              </button>
            </form>

            {ticketSearchError && (
              <div className="mt-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="size-4 text-rose-600 shrink-0" />
                <span>{ticketSearchError}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 9. FOOTER INSTITUSI RESMI */}
      <footer className="bg-slate-950 text-white py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* BRANDING DUAL LOGO: UNS & MAHALAB */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={portalSettings?.logo_institusi_url || "/images/logo_uns_transparent.png"}
                  alt="Logo UNS"
                  className="h-12 w-auto object-contain shrink-0"
                  style={{ height: "48px", maxHeight: "48px", width: "auto" }}
                  onError={(e) => {
                    (e.target as HTMLElement).setAttribute("src", "/images/logo_uns.png");
                  }}
                />
                <div className="h-8 w-px bg-slate-800"></div>
                <img
                  src={portalSettings?.logo_url || "/images/mahalab_logo.png"}
                  alt="Logo MahaLab PASS"
                  className="h-12 w-12 rounded-xl object-contain shrink-0 bg-white/10 p-1 border border-cyan-500/30 shadow-xs"
                />
                <div>
                  <span className="text-base font-black text-white block font-heading leading-tight">
                    UNIVERSITAS SEBELAS MARET
                  </span>
                  <span className="text-xs font-bold text-cyan-400 block mt-0.5">
                    MahaLab PASS &bull; {portalSettings?.subjudul_portal || "Kampus Caruban Madiun"}
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {portalSettings?.deskripsi_sistem || "Sistem Terpadu Izin Akses Laboratorium, Ruang Kuliah & Fasilitas Kampus"}
              </p>
            </div>

            {/* ALAMAT & MAPS LINK */}
            <div className="md:col-span-3 space-y-3 text-xs">
              <span className="font-bold text-white uppercase tracking-wider block font-heading">Alamat Kampus</span>
              <p className="text-slate-400 leading-relaxed">
                {portalSettings?.footer_alamat || "Jl. Imam Bonjol No. 34, Sumbersari, Kec. Mejayan (Caruban), Kabupaten Madiun, Jawa Timur 63153"}
              </p>
              <p className="text-slate-400">
                Jam Operasional Kampus: {portalSettings?.footer_jam_ops || "Senin – Jumat (07.30 – 16.30 WIB)"}
              </p>
              <div className="pt-1">
                <a
                  href={portalSettings?.maps_url || "https://maps.google.com/?q=UNS+Kampus+Caruban+Madiun"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-950 text-cyan-300 border border-cyan-500/30 hover:bg-blue-900 transition-colors font-bold text-[11px]"
                >
                  <MapPin className="size-3.5 text-amber-400" />
                  <span>Petunjuk Arah Google Maps</span>
                  <ExternalLink className="size-3" />
                </a>
              </div>
            </div>

            {/* PINTASAN MAHALAB */}
            <div className="md:col-span-2 space-y-3 text-xs">
              <span className="font-bold text-white uppercase tracking-wider block font-heading">Pintasan MahaLab</span>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <button
                    onClick={() => openAuthModal()}
                    className="hover:text-cyan-400 transition-colors text-left cursor-pointer"
                  >
                    Login Akun Google Student (@student.uns.ac.id)
                  </button>
                </li>
                <li>
                  <a href="#radar" className="hover:text-cyan-400 transition-colors">
                    Radar Okupansi Lab &amp; Ruang
                  </a>
                </li>
                <li>
                  <a href="#kalkulator" className="hover:text-cyan-400 transition-colors">
                    Cek Kepatuhan Jam Malam
                  </a>
                </li>
                <li>
                  <a href="#lacak" className="hover:text-cyan-400 transition-colors">
                    Cek Status Pengajuan Izin
                  </a>
                </li>
                <li>
                  <a
                    href={portalSettings?.maps_url || "https://maps.google.com/?q=UNS+Kampus+Caruban+Madiun"}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-cyan-400 transition-colors flex items-center gap-1"
                  >
                    <span>Peta Lokasi Google Maps</span>
                    <ExternalLink className="size-3" />
                  </a>
                </li>
              </ul>
            </div>

            {/* PORTAL TERKAIT KAMPUS MADIUN (DYNAMIC CRUD) */}
            <div className="md:col-span-3 space-y-3 text-xs">
              <span className="font-bold text-white uppercase tracking-wider block font-heading">
                Portal Terkait
              </span>
              <ul className="space-y-2.5 text-slate-400">
                {(portalSettings?.footer_portals || [])
                  .filter((p: any) => p.aktif !== false)
                  .map((portal: any, idx: number) => {
                    const isBuilding = portal.icon === "building" || !portal.icon;
                    const isLayers = portal.icon === "layers";
                    const isGrad = portal.icon === "graduation";
                    const isGlobe = portal.icon === "globe";
                    return (
                      <li key={portal.id || idx}>
                        <a
                          href={portal.url || "#"}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-800/80 transition-all flex items-center gap-2.5 group"
                        >
                          <div
                            className={`size-8 rounded-lg border flex items-center justify-center shrink-0 ${
                              isBuilding
                                ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                                : isLayers
                                ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-400"
                                : isGrad
                                ? "bg-blue-500/10 border-blue-500/30 text-blue-400"
                                : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                            }`}
                          >
                            {isBuilding && <Building2 className="size-4" />}
                            {isLayers && <Layers className="size-4" />}
                            {isGrad && <GraduationCap className="size-4" />}
                            {isGlobe && <Globe className="size-4" />}
                            {!isBuilding && !isLayers && !isGrad && !isGlobe && <ExternalLink className="size-4" />}
                          </div>
                          <div className="min-w-0">
                            <span className="font-bold text-white block group-hover:text-cyan-300 transition-colors truncate">
                              {portal.nama}
                            </span>
                            <span className="text-[11px] text-slate-400 block truncate">
                              {portal.deskripsi || portal.url}
                            </span>
                          </div>
                          <ExternalLink className="size-3 text-slate-500 group-hover:text-cyan-400 ml-auto shrink-0" />
                        </a>
                      </li>
                    );
                  })}
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-900 flex flex-wrap justify-between items-center gap-4 text-xs text-slate-500">
            <span>{portalSettings?.copyright_text || "© 2026 Universitas Sebelas Maret (UNS) Kampus Madiun. Hak Cipta Dilindungi."}</span>
            <span className="text-cyan-400 font-semibold">{portalSettings?.nama_portal || "MahaLab UNS"} &bull; Smart Pass &amp; Lab Access Portal</span>
          </div>
        </div>
      </footer>

      {/* 10. FLOATING SCROLL-TO-TOP & QUICK ACTION BUTTON */}
      {showScrollTop && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="p-3 rounded-xl bg-blue-950/90 text-cyan-300 hover:text-white border border-cyan-500/40 shadow-xl backdrop-blur-md transition-all hover:scale-110 cursor-pointer"
            aria-label="Kembali ke atas"
          >
            <ChevronUp className="size-5" />
          </button>
        </div>
      )}

      {/* 11. MODAL LOGIN & AJUKAN IZIN (WAJIB LOGIN) */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-cyan-950 text-white p-6 relative border-b border-cyan-500/30">
              <button
                onClick={() => setAuthModalOpen(false)}
                className="absolute top-5 right-5 text-slate-300 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <img
                  src="/images/mahalab_logo.png"
                  alt="MahaLab Logo"
                  className="size-12 rounded-xl object-contain shadow-xs border border-white/20 shrink-0"
                />
                <div>
                  <h3 className="text-lg font-bold font-heading text-white">Portal Masuk MahaLab UNS</h3>
                  <p className="text-xs text-cyan-200 mt-0.5">
                    {selectedRuangName
                      ? `Permohonan Akses: ${selectedRuangName}`
                      : "Pilih jenis akun untuk mengakses perizinan dan tiket digital."}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-xl mb-6">
                <button
                  type="button"
                  onClick={() => setAuthRoleTab("mahasiswa")}
                  className={`py-2.5 rounded-lg text-xs font-bold font-heading transition-all cursor-pointer ${authRoleTab === "mahasiswa"
                      ? "bg-white text-blue-950 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  Mahasiswa UNS
                </button>
                <button
                  type="button"
                  onClick={() => setAuthRoleTab("staff")}
                  className={`py-2.5 rounded-lg text-xs font-bold font-heading transition-all cursor-pointer ${authRoleTab === "staff"
                      ? "bg-white text-blue-950 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  Staff &amp; Verifikator
                </button>
              </div>

              {authRoleTab === "mahasiswa" ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-cyan-50/70 border border-cyan-200/80 text-xs text-slate-700 leading-relaxed">
                    <p className="font-semibold text-cyan-950 mb-1">Single Sign-On Google Student UNS</p>
                    Masuk langsung menggunakan email akun resmi Google Mahasiswa UNS (<code className="font-mono bg-cyan-100 text-cyan-900 px-1.5 py-0.5 rounded font-bold">@student.uns.ac.id</code>) untuk mengajukan izin lab, praktikum riset, atau kegiatan ormawa.
                  </div>

                  <button
                    onClick={() => {
                      router.push(
                        `/dashboard?role=mahasiswa&user=Budi%20Santoso&nim=V3423001&action=ajukan${selectedRuangName ? `&ruangNama=${encodeURIComponent(selectedRuangName)}` : ""
                        }`
                      );
                    }}
                    className="w-full flex items-center justify-center gap-3 px-5 py-3.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs shadow-xs hover:shadow-md transition-all hover:border-slate-400 cursor-pointer"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    <span>Masuk dengan Google Student UNS</span>
                  </button>

                  <div className="text-center">
                    <Link
                      href="/login"
                      className="text-xs font-semibold text-cyan-700 hover:text-cyan-900 underline"
                    >
                      Buka Form Login Utama &rarr;
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                      Pilih Jabatan Verifikator:
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {["Kalab", "Pembina HIMA", "Satpam Pos", "Admin BMN"].map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setSelectedStaffRole(role)}
                          className={`p-2.5 rounded-xl border text-xs font-bold font-heading text-center transition-all cursor-pointer ${selectedStaffRole === role
                              ? "bg-blue-950 text-amber-300 border-blue-950 shadow-xs"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                            }`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1 font-heading">
                      Email / NIP Terdaftar
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={
                        selectedStaffRole === "Kalab"
                          ? "darmawan@staff.uns.ac.id"
                          : selectedStaffRole === "Pembina HIMA"
                            ? "faisal@staff.uns.ac.id"
                            : selectedStaffRole === "Satpam Pos"
                              ? "pos.satpam@uns.ac.id"
                              : "admin.bmn@uns.ac.id"
                      }
                      className="w-full text-xs font-mono px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1 font-heading">
                      Kata Sandi (Password)
                    </label>
                    <input
                      type="password"
                      readOnly
                      value="--------"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 font-mono"
                    />
                  </div>

                  <button
                    onClick={() => {
                      const roleParam =
                        selectedStaffRole === "Kalab"
                          ? "kalab"
                          : selectedStaffRole === "Pembina HIMA"
                            ? "pembina"
                            : selectedStaffRole === "Satpam Pos"
                              ? "satpam"
                              : "admin";
                      router.push(`/dashboard?role=${roleParam}`);
                    }}
                    className="w-full py-3 rounded-xl bg-blue-950 hover:bg-blue-900 text-amber-300 font-extrabold text-xs font-heading shadow-md transition-all cursor-pointer"
                  >
                    Masuk Sebagai {selectedStaffRole.toUpperCase()}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 12. POP-UP STATUS ACC PENGAJUAN MAHASISWA (100% REAL DARI DATABASE) */}
      {ticketModalOpen && studentResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-cyan-950 text-white p-6 relative border-b border-cyan-500/30 shrink-0">
              <button
                onClick={() => setTicketModalOpen(false)}
                className="absolute top-5 right-5 text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-start gap-3.5">
                <div className="size-12 rounded-2xl bg-blue-900/80 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0 shadow-inner">
                  <GraduationCap className="size-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500/30 text-cyan-200 border border-cyan-400/30">
                      STATUS PENGAJUAN MAHASISWA
                    </span>
                    <span className="text-[10px] font-bold text-slate-300">
                      {studentResult.total} Pengajuan Terdata
                    </span>
                  </div>
                  <h3 className="text-lg font-black font-heading text-white mt-1">
                    {studentResult.nama}
                  </h3>
                  <p className="text-xs text-cyan-200 font-mono mt-0.5">
                    NIM: {studentResult.nim} &bull; <span className="font-sans font-medium text-slate-300">{studentResult.prodi}</span>
                  </p>
                </div>
              </div>

              {/* Status Summary Pill */}
              <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10 text-xs">
                {studentResult.approvedCount > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 font-bold text-[11px]">
                    <CheckCircle2 className="size-3.5 text-emerald-400" />
                    <span>{studentResult.approvedCount} Sudah di-ACC</span>
                  </span>
                )}
                {studentResult.pendingCount > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/30 text-amber-200 border border-amber-400/30 font-bold text-[11px]">
                    <Clock className="size-3.5 text-amber-300" />
                    <span>{studentResult.pendingCount} Menunggu Verifikasi</span>
                  </span>
                )}
              </div>
            </div>

            {/* Modal Scrollable Content: Daftar Pengajuan */}
            <div className="p-5 overflow-y-auto space-y-4 text-xs">
              {studentResult.items.map((item, idx) => (
                <div
                  key={item.noTiket || idx}
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    item.isApproved
                      ? "bg-emerald-50/70 border-emerald-400/70 shadow-xs"
                      : item.isRejected
                        ? "bg-rose-50/70 border-rose-300 shadow-xs"
                        : "bg-amber-50/70 border-amber-300 shadow-xs"
                  }`}
                >
                  {/* Status ACC Badge Besar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b border-slate-200">
                    <div>
                      {item.isApproved ? (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-600 text-white font-black text-xs font-heading shadow-xs">
                          <CheckCircle2 className="size-4" />
                          <span>SUDAH DI-ACC (Disetujui)</span>
                        </div>
                      ) : item.isRejected ? (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-rose-600 text-white font-black text-xs font-heading shadow-xs">
                          <AlertCircle className="size-4" />
                          <span>DITOLAK VERIFIKATOR</span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500 text-slate-950 font-black text-xs font-heading shadow-xs">
                          <Clock className="size-4 text-slate-950" />
                          <span>BELUM DI-ACC (Menunggu Verifikasi)</span>
                        </div>
                      )}
                    </div>
                    <span className="font-mono font-extrabold text-xs text-blue-950 bg-white px-2.5 py-1 rounded-lg border border-slate-300 shadow-2xs">
                      {item.noTiket}
                    </span>
                  </div>

                  {/* Keterangan Status Satpam & Approval */}
                  <div className="mb-3 text-[11px] leading-relaxed">
                    {item.isApproved ? (
                      <p className="text-emerald-900 font-semibold flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-emerald-500 inline-block"></span>
                        Tiket resmi terbit dan tersinkron ke pos Satpam gerbang kampus.
                      </p>
                    ) : item.isRejected ? (
                      <p className="text-rose-900 font-semibold flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-rose-500 inline-block"></span>
                        Pengajuan tidak disetujui oleh verifikator kampus.
                      </p>
                    ) : (
                      <p className="text-amber-900 font-semibold flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-amber-500 inline-block animate-pulse"></span>
                        Pengajuan sedang dalam antrean verifikasi Kalab / Pembina HIMA.
                      </p>
                    )}
                  </div>

                  {/* Rincian Permohonan */}
                  <div className="bg-white rounded-xl p-3.5 space-y-2 border border-slate-200">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-medium">Ruang / Lab:</span>
                      <span className="font-extrabold text-blue-950">{item.ruang} ({item.gedung})</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-medium">Jadwal Akses:</span>
                      <span className="font-bold text-slate-900">{item.waktu}</span>
                    </div>
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-slate-500 font-medium shrink-0">Keperluan:</span>
                      <span className="font-semibold text-slate-800 text-right">{item.agenda}</span>
                    </div>
                    <div className="flex justify-between items-center pt-1 border-t border-slate-100">
                      <span className="text-slate-500 font-medium">Verifikator:</span>
                      <span className="font-bold text-emerald-800">{item.verifikator}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
              <span className="text-[11px] text-slate-500 italic">
                Data real-time dari database MySQL MahaLab UNS.
              </span>
              <button
                onClick={() => setTicketModalOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs cursor-pointer transition-colors"
              >
                Tutup Pop-Up
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
