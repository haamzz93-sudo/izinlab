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



  LayoutGrid,



  Table,



  Eye,



  ShieldCheck,



  Video,



  VideoOff,



  Camera,



  Copy,



  Check,
  RefreshCw,
} from "lucide-react";







interface RuangItem {



  id: number;



  kode: string;



  nama: string;



  gedung: "GEDUNG BIRU" | "GEDUNG OREN" | "GEDUNG ORANYE";



  kategori: "lab" | "ruang" | "aula";



  kursi: number;



  meja: number;



  fasilitas: string[];



  verifikator: string;



  deskripsi: string;



  image: string;



  proyektor?: boolean;



  tv?: boolean;



  papanTulis?: boolean;



  cctv?: {



    ada: boolean;



    ip?: string;



    rtspUrl?: string;



    channel?: string;



    nvrModel?: string;



    lokasiDetail?: string;
    port?: number | string;
    ipLan?: string;
    streamUrl?: string;
    snapshotUrl?: string;
  };



}







const RUANG_LIST: RuangItem[] = [



  // GEDUNG BIRU (8 Fasilitas)



  {



    id: 1,



    kode: "KLS-A",



    nama: "Kelas Aula A",



    gedung: "GEDUNG BIRU",



    kategori: "ruang",



    kursi: 40,



    meja: 20,



    fasilitas: ["Proyektor", "Smart TV", "AC", "Sound System"],



    verifikator: "Dosen Pembimbing HIMA",



    deskripsi: "Ruang kelas pertemuan representatif dengan smart TV dan sound system untuk kegiatan belajar dan ormawa.",



    image: "/images/aula_kampus.jpg",



    cctv: {



      ada: false,



      lokasiDetail: "Gedung Biru Lantai 1 (Dalam Antrean Sarpras)",



    },



  },



  {



    id: 2,



    kode: "KLS-C",



    nama: "Kelas Aula C",



    gedung: "GEDUNG BIRU",



    kategori: "ruang",



    kursi: 40,



    meja: 20,



    fasilitas: ["Proyektor", "Smart TV", "AC", "Papan Tulis"],



    verifikator: "Dosen Pembimbing HIMA",



    deskripsi: "Ruang kelas aula serbaguna berkapasitas besar untuk perkuliahan, presentasi, dan diskusi mahasiswa.",



    image: "/images/aula_kampus.jpg",



    cctv: {



      ada: false,



      lokasiDetail: "Gedung Biru Lantai 2 (Dalam Antrean Sarpras)",



    },



  },



  {



    id: 3,



    kode: "KLS-D",



    nama: "Kelas Aula D",



    gedung: "GEDUNG BIRU",



    kategori: "ruang",



    kursi: 40,



    meja: 20,



    fasilitas: ["Proyektor", "Smart TV", "AC", "Sound System"],



    verifikator: "Dosen Pembimbing HIMA",



    deskripsi: "Ruang kuliah multimedia interaktif untuk kegiatan ormawa, sidang, dan forum akademik.",



    image: "/images/aula_kampus.jpg",



    cctv: {



      ada: false,



      lokasiDetail: "Gedung Biru Lantai 2 (Dalam Antrean Sarpras)",



    },



  },



  {



    id: 4,



    kode: "LAB-AI",



    nama: "Lab AI",



    gedung: "GEDUNG BIRU",



    kategori: "lab",



    kursi: 30,



    meja: 30,



    fasilitas: ["Proyektor", "Papan Tulis", "PC High-End GPU", "Gigabit LAN", "AC"],



    verifikator: "Dosen Pembimbing Akademik / Matkul",



    deskripsi: "Pusat riset kecerdasan buatan, deep learning, computer vision, dan komputasi performa tinggi.",



    image: "/images/lab_ai.jpg",



    cctv: {



      ada: false,



      lokasiDetail: "Gedung Biru Lantai 2 (Dalam Antrean Sarpras)",



    },



  },



  {



    id: 5,



    kode: "LAB-MK",



    nama: "Lab Mikrokontroller",



    gedung: "GEDUNG BIRU",



    kategori: "lab",



    kursi: 30,



    meja: 30,



    fasilitas: ["Proyektor", "Smart TV", "Oscilloscope", "Kit Arduino & ESP32"],



    verifikator: "Dosen Pembimbing Akademik / Matkul",



    deskripsi: "Laboratorium sistem tertanam, IoT, instrumentasi elektronika, dan perakitan hardware robotika.",



    image: "/images/lab_robotika.jpg",



    cctv: {
      ada: true,
      port: 5542,
      ip: "36.64.78.211",
      ipLan: "172.16.6.11",
      rtspUrl: "rtsp://admin:bismillah9x@36.64.78.211:5542/Streaming/Channels/102",
      streamUrl: "/api/cctv/stream?cam=5542",
      snapshotUrl: "/api/cctv/snapshot?cam=5542",
      channel: "Ch 102 (Sub-Stream)",
      nvrModel: "Hikvision NVR-116MH-C",
      lokasiDetail: "Ruang 4 Lantai 2 Gedung 2 (Biru)",
    },



  },



  {



    id: 6,



    kode: "LAB-MM",



    nama: "Lab Multimedia",



    gedung: "GEDUNG BIRU",



    kategori: "lab",



    kursi: 30,



    meja: 30,



    fasilitas: ["Proyektor", "Papan Tulis", "Workstation Video Editing", "Lighting Studio"],



    verifikator: "Dosen Pembimbing Akademik / Matkul",



    deskripsi: "Studio produksi konten digital, rendering 3D, animasi, dan multimedia broadcast mahasiswa.",



    image: "/images/lab_komputer.jpg",



    cctv: {



      ada: false,



      lokasiDetail: "Gedung Biru Lantai 2 (Dalam Antrean Sarpras)",



    },



  },



  {



    id: 7,



    kode: "LAB-1B",



    nama: "RUANG LAB 1",



    gedung: "GEDUNG BIRU",



    kategori: "lab",



    kursi: 30,



    meja: 30,



    fasilitas: ["Proyektor", "Papan Tulis", "Jaringan Switch Cisco", "AC"],



    verifikator: "Dosen Pembimbing Akademik / Matkul",



    deskripsi: "Laboratorium rekayasa jaringan komputer, simulasi infrastruktur server, dan praktikum TI.",



    image: "/images/lab_komputer.jpg",



    cctv: {
      ada: true,
      port: 5541,
      ip: "36.64.78.211",
      ipLan: "172.16.6.9",
      rtspUrl: "rtsp://admin:bismillah9x@36.64.78.211:5541/Streaming/Channels/102",
      streamUrl: "/api/cctv/stream?cam=5541",
      snapshotUrl: "/api/cctv/snapshot?cam=5541",
      channel: "Ch 102 (Sub-Stream)",
      nvrModel: "Hikvision NVR-116MH-C",
      lokasiDetail: "Ruang Lab. Komputer 2 (Ruang 3 Lantai 2 Gedung Biru)",
    },



  },



  {



    id: 8,



    kode: "RUA-1",



    nama: "Ruang Pertemuan Lantai 1",



    gedung: "GEDUNG BIRU",



    kategori: "aula",



    kursi: 40,



    meja: 20,



    fasilitas: ["Proyektor", "Smart TV", "Sound System Wireless", "Meja Konferensi"],



    verifikator: "Dosen Pembimbing HIMA",



    deskripsi: "Ruang rapat formal dan aula pertemuan lantai 1 untuk koordinasi pimpinan ormawa dan dosen.",



    image: "/images/aula_kampus.jpg",



    cctv: {



      ada: false,



      lokasiDetail: "Gedung Biru Lantai 1 (Dalam Antrean Sarpras)",



    },



  },







  // GEDUNG OREN (7 Fasilitas)



  {



    id: 9,



    kode: "LAB-THP2",



    nama: "L1R4(LAB THP 2)",



    gedung: "GEDUNG OREN",



    kategori: "lab",



    kursi: 30,



    meja: 30,



    fasilitas: ["Proyektor", "Papan Tulis", "Wastafel", "Meja Praktikum THP"],



    verifikator: "Dosen Pembimbing Akademik / Matkul",



    deskripsi: "Laboratorium sains pangan dan teknologi hasil pertanian untuk praktikum kimia dan formulasi pangan.",



    image: "/images/lab_robotika.jpg",



    cctv: {
      ada: true,
      port: 5543,
      ip: "36.64.78.211",
      ipLan: "172.16.6.10",
      rtspUrl: "rtsp://admin:bismillah9x@36.64.78.211:5543/Streaming/Channels/102",
      streamUrl: "/api/cctv/stream?cam=5543",
      snapshotUrl: "/api/cctv/snapshot?cam=5543",
      channel: "Ch 102 (Sub-Stream)",
      nvrModel: "Hikvision NVR-116MH-C",
      lokasiDetail: "Ruang 2 Lantai 1 Gedung 2 (Gedung Oren)",
    },



  },



  {



    id: 10,



    kode: "L3R3",



    nama: "L3R3",



    gedung: "GEDUNG OREN",



    kategori: "ruang",



    kursi: 30,



    meja: 30,



    fasilitas: ["Proyektor", "Papan Tulis", "AC", "Stopkontak"],



    verifikator: "Dosen Pembimbing HIMA",



    deskripsi: "Ruang kelas lantai 3 Gedung Oren untuk perkuliahan teori dan ruang diskusi kelompok mahasiswa.",



    image: "/images/lab_komputer.jpg",



    cctv: {



      ada: false,



      lokasiDetail: "Gedung Oren Lantai 3 (Dalam Antrean Sarpras)",



    },



  },



  {



    id: 11,



    kode: "L3R4",



    nama: "L3R4",



    gedung: "GEDUNG OREN",



    kategori: "ruang",



    kursi: 30,



    meja: 30,



    fasilitas: ["Proyektor", "Papan Tulis", "AC", "Stopkontak"],



    verifikator: "Dosen Pembimbing HIMA",



    deskripsi: "Ruang perkuliahan teori mandiri dan simulasi akademik lantai 3 Gedung Oren.",



    image: "/images/lab_komputer.jpg",



    cctv: {



      ada: false,



      lokasiDetail: "Gedung Oren Lantai 3 (Dalam Antrean Sarpras)",



    },



  },



  {



    id: 12,



    kode: "LAB-THP3",



    nama: "Lab 3 THP",



    gedung: "GEDUNG OREN",



    kategori: "lab",



    kursi: 30,



    meja: 30,



    fasilitas: ["Proyektor", "Papan Tulis", "Peralatan Uji Sensorik", "Freezer Lab"],



    verifikator: "Dosen Pembimbing Akademik / Matkul",



    deskripsi: "Laboratorium pengujian mutu produk pangan, evaluasi sensorik, dan riset biokimia terapan.",



    image: "/images/lab_robotika.jpg",



    cctv: {
      ada: true,
      port: 5544,
      ip: "36.64.78.211",
      ipLan: "172.16.6.12",
      rtspUrl: "rtsp://admin:bismillah9x@36.64.78.211:5544/Streaming/Channels/102",
      streamUrl: "/api/cctv/stream?cam=5544",
      snapshotUrl: "/api/cctv/snapshot?cam=5544",
      channel: "Ch 102 (Sub-Stream)",
      nvrModel: "Hikvision NVR-116MH-C",
      lokasiDetail: "Ruang 1 Lantai 1 Gedung 2 (Gedung Oren)",
    },



  },



  {



    id: 13,



    kode: "LAB-KOM1",



    nama: "Lab Komputer 1 (L2R2)",



    gedung: "GEDUNG OREN",



    kategori: "lab",



    kursi: 30,



    meja: 30,



    fasilitas: ["Proyektor", "Papan Tulis", "30 PC All-in-One", "AC", "Mikrotik Router"],



    verifikator: "Dosen Pembimbing Akademik / Matkul",



    deskripsi: "Laboratorium pemrograman dasar, web framework, basis data, dan praktikum komputasi terapan.",



    image: "/images/lab_komputer.jpg",



    cctv: {



      ada: false,



      lokasiDetail: "Gedung Oren Lantai 2 (Dalam Antrean Sarpras)",



    },



  },



  {



    id: 14,



    kode: "L3R1",



    nama: "Ruang Kelas (L3R1)",



    gedung: "GEDUNG OREN",



    kategori: "ruang",



    kursi: 30,



    meja: 30,



    fasilitas: ["Proyektor", "Papan Tulis", "AC", "Podium Kuliah"],



    verifikator: "Dosen Pembimbing HIMA",



    deskripsi: "Ruang perkuliahan teori lantai 3 Gedung Oren dengan fasilitas presentasi lengkap.",



    image: "/images/lab_komputer.jpg",



    cctv: {



      ada: false,



      lokasiDetail: "Gedung Oren Lantai 3 (Dalam Antrean Sarpras)",



    },



  },



  {



    id: 15,



    kode: "L3R2",



    nama: "Ruang Kelas III (L3R2)",



    gedung: "GEDUNG OREN",



    kategori: "ruang",



    kursi: 30,



    meja: 30,



    fasilitas: ["Proyektor", "Papan Tulis", "AC", "Podium Kuliah"],



    verifikator: "Dosen Pembimbing HIMA",



    deskripsi: "Ruang kelas teori perkuliahan dan bimbingan belajar mahasiswa Gedung Oren lantai 3.",



    image: "/images/lab_komputer.jpg",



    cctv: {
      ada: false,
      lokasiDetail: "Gedung Oren Lantai 3 (Dalam Antrean Sarpras)",
    },
  },
  {
    id: 16,
    kode: "TRS-LT2",
    nama: "Teras Lantai 2",
    gedung: "GEDUNG BIRU",
    kategori: "ruang",
    kursi: 25,
    meja: 15,
    fasilitas: ["Pencahayaan Outdoor", "Koneksi Wi-Fi UNS SSO", "Stopkontak Outdoor", "Kamera CCTV Pengawas"],
    verifikator: "Dosen Pembimbing HIMA",
    deskripsi: "Area selasar dan teras lantai 2 Gedung Biru untuk koordinasi terbuka, diskusi santai, dan ruang istirahat mahasiswa ber-CCTV 24 jam.",
    image: "/images/aula_kampus.jpg",
    cctv: {
      ada: true,
      port: 5546,
      ip: "36.64.78.211",
      ipLan: "172.16.6.14",
      rtspUrl: "rtsp://admin:bismillah9x@36.64.78.211:5546/Streaming/Channels/102",
      streamUrl: "/api/cctv/stream?cam=5546",
      snapshotUrl: "/api/cctv/snapshot?cam=5546",
      channel: "Ch 102 (Sub-Stream)",
      nvrModel: "Hikvision NVR-116MH-C",
      lokasiDetail: "Teras Selasar Lantai 2 Gedung Biru",
    },
  },
  {
    id: 17,
    kode: "BKG-GDB",
    nama: "Belakang Gedung Biru",
    gedung: "GEDUNG BIRU",
    kategori: "ruang",
    kursi: 20,
    meja: 10,
    fasilitas: ["Area Terbuka", "Penerangan Malam", "Kamera CCTV Pengawas 24 Jam", "Area Parkir Riset"],
    verifikator: "Dosen Pembimbing HIMA",
    deskripsi: "Area terbuka belakang barat Gedung Biru untuk uji coba perakitan alat/robotika outdoor, kegiatan lapangan, dan pantauan keamanan gerbang samping.",
    image: "/images/aula_kampus.jpg",
    cctv: {
      ada: true,
      port: 5545,
      ip: "36.64.78.211",
      ipLan: "172.16.6.13",
      rtspUrl: "rtsp://admin:bismillah9x@36.64.78.211:5545/Streaming/Channels/102",
      streamUrl: "/api/cctv/stream?cam=5545",
      snapshotUrl: "/api/cctv/snapshot?cam=5545",
      channel: "Ch 102 (Sub-Stream)",
      nvrModel: "Hikvision NVR-116MH-C",
      lokasiDetail: "Belakang Gedung Biru (Pojok Barat) - Area Parkir & Outdoor",
    },
  },
];







export default function LandingPage() {



  const router = useRouter();







  // Dynamic Portal & Landing Page Settings from MySQL Database



  const [portalSettings, setPortalSettings] = useState<any>({



    nama_portal: "IzinLab PASS UNS Kampus Caruban Madiun",



    subjudul_portal: "Universitas Sebelas Maret (UNS) Kampus Caruban Madiun",



    deskripsi_sistem: "Sistem Terpadu Izin Akses Laboratorium, Ruang Kuliah & Fasilitas Kampus",



    hero_tagline: "IzinLab UNS • Sistem Perizinan Akses Lab & Ruangan",



    hero_title: "Izin Riset, Lab & Fasilitas Mandiri Mahasiswa",



    hero_description:



      "Portal resmi mahasiswa Kampus Caruban Madiun untuk perizinan penggunaan laboratorium praktikum, riset TA, dan kegiatan HIMA di luar jam kuliah dengan verifikasi dosen dan notifikasi otomatis ke WAG Satpam.",



    logo_url: "/images/izinlab_logo_i.png",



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



            nama_portal: s.namaPortal || "IzinLab PASS UNS Kampus Caruban Madiun",



            subjudul_portal: s.subjudulPortal || "Universitas Sebelas Maret (UNS) Kampus Caruban Madiun",



            deskripsi_sistem: s.deskripsiSistem || "Sistem Terpadu Izin Akses Laboratorium, Ruang Kuliah & Fasilitas Kampus",



            hero_tagline: s.heroTagline || "IzinLab UNS • Sistem Perizinan Akses Lab & Ruangan",



            hero_title: s.heroTitle || "Izin Riset, Lab & Fasilitas Mandiri Mahasiswa",



            hero_description: s.heroDescription || "Portal resmi mahasiswa Kampus Caruban Madiun untuk perizinan penggunaan laboratorium praktikum, riset TA, dan kegiatan HIMA di luar jam kuliah dengan verifikasi dosen dan notifikasi otomatis ke WAG Satpam.",



            logo_url: s.logoUrl || "/images/izinlab_logo_i.png",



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







  // Fetch data permohonan real dari MySQL untuk radar okupansi & pelacakan tiket instan



  const [recentPermohonans, setRecentPermohonans] = useState<any[]>([]);



  const [masterRuangList, setMasterRuangList] = useState<RuangItem[]>(RUANG_LIST);



  const [searchRuangQuery, setSearchRuangQuery] = useState("");



  const [radarViewMode, setRadarViewMode] = useState<"kartu" | "tabel">("kartu");



  const [selectedDetailRuang, setSelectedDetailRuang] = useState<RuangItem | null>(null);
  const [detailPhotoIndex, setDetailPhotoIndex] = useState(0);
  const [cctvMode, setCctvMode] = useState<"stream" | "snapshot">("stream");
  const [cctvSnapshotSrc, setCctvSnapshotSrc] = useState<string>("");

  useEffect(() => {
    setDetailPhotoIndex(0);
  }, [selectedDetailRuang]);

  // Handler segarkan frame snapshot tanpa flickering (pre-decode in memory)
  const refreshSnapshotSeamless = () => {
    if (!selectedDetailRuang?.cctv?.port) return;
    const port = selectedDetailRuang.cctv.port;
    const nextUrl = `/api/cctv/snapshot?cam=${port}&t=${Date.now()}`;
    if (typeof window !== "undefined") {
      const preloadImg = new window.Image();
      preloadImg.onload = () => {
        setCctvSnapshotSrc(nextUrl);
      };
      preloadImg.src = nextUrl;
    }
  };

  // Sinkronisasi snapshot saat modal dibuka atau berpindah mode
  useEffect(() => {
    if (!selectedDetailRuang?.cctv?.ada) return;
    const port = selectedDetailRuang.cctv?.port || "5542";
    setCctvSnapshotSrc(`/api/cctv/snapshot?cam=${port}&t=${Date.now()}`);

    if (cctvMode === "snapshot") {
      const interval = setInterval(refreshSnapshotSeamless, 2500);
      return () => clearInterval(interval);
    }
  }, [selectedDetailRuang, cctvMode]);







  const refreshPermohonans = () => {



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



  };







  useEffect(() => {



    refreshPermohonans();



    const interval = setInterval(refreshPermohonans, 20000);



    return () => clearInterval(interval);



  }, []);







  // Fetch 15 Ruangan Nyata dari Database MySQL / API Master Data



  useEffect(() => {



    fetch("/api/master-data")



      .then((res) => res.json())



      .then((data) => {



        if (data.success && Array.isArray(data.ruangans) && data.ruangans.length > 0) {



          const mapped: RuangItem[] = data.ruangans.map((r: any, idx: number) => {



            const base =



              RUANG_LIST.find((b) => b.nama.toLowerCase().trim() === r.nama.toLowerCase().trim()) ||



              RUANG_LIST[idx % RUANG_LIST.length];



            return {



              id: r.id || idx + 1,



              kode: base.kode || `R-${r.id}`,



              nama: r.nama,



              gedung: r.gedung === "GEDUNG OREN" ? "GEDUNG OREN" : "GEDUNG BIRU",



              kategori: r.kategori || base.kategori,



              kursi: r.kursi || base.kursi,



              meja: r.meja || base.meja,



              fasilitas: Array.isArray(r.fasilitas) ? r.fasilitas : base.fasilitas,



              verifikator: r.verifikator_default || base.verifikator,



              deskripsi: base.deskripsi || "Fasilitas resmi UNS Kampus Madiun.",



              image: base.image || "/images/lab_ai.jpg",



              proyektor: r.proyektor !== undefined ? !!r.proyektor : (base.fasilitas?.some((f: string) => f.toLowerCase().includes("proyektor")) ?? true),



              tv: r.tv !== undefined ? !!r.tv : (base.fasilitas?.some((f: string) => f.toLowerCase().includes("tv")) ?? false),



              papanTulis: r.papan_tulis !== undefined ? !!r.papan_tulis : (base.fasilitas?.some((f: string) => f.toLowerCase().includes("papan") || f.toLowerCase().includes("whiteboard")) ?? true),



              cctv: r.cctv || base.cctv,



            };



          });



          setMasterRuangList(mapped);



        }



      })



      .catch((err) => console.warn("Menggunakan master 15 ruang default:", err));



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



      judul: "Jadwal Memenuhi Regulasi IzinLab UNS",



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



  const [copiedRtsp, setCopiedRtsp] = useState<string | null>(null);







  const handleCopyRtsp = (url: string) => {



    if (navigator?.clipboard) {



      navigator.clipboard.writeText(url);



      setCopiedRtsp(url);



      setTimeout(() => setCopiedRtsp(null), 2500);



    }



  };







  const handleDownloadVlc = (namaRuang: string, url: string) => {



    const safeName = namaRuang.replace(/[^a-zA-Z0-9]/g, "_");



    const content = `#EXTM3U\n#EXTINF:-1,CCTV IzinLab UNS - ${namaRuang}\n${url}\n`;



    const blob = new Blob([content], { type: "audio/x-mpegurl" });



    const blobUrl = URL.createObjectURL(blob);



    const link = document.createElement("a");



    link.href = blobUrl;



    link.download = `CCTV_${safeName}.m3u`;



    document.body.appendChild(link);



    link.click();



    document.body.removeChild(link);



    URL.revokeObjectURL(blobUrl);



  };







  const openAuthModal = (ruangNama?: string) => {



    if (ruangNama) {



      router.push(`/login?ruang=${encodeURIComponent(ruangNama)}`);



    } else {



      router.push("/login");



    }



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



          desc: "Akses IzinLab dibuka tepat 17.15 WIB setelah perkuliahan selesai.",



          color: "bg-blue-50 text-blue-900 border-blue-200",



          dot: "bg-blue-600"



        };



      } else if (totalMinutes >= 17 * 60 + 15 && totalMinutes <= 21 * 60) {



        return {



          status: "Sesi Izin Malam IzinLab Aktif",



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



          status: "Sesi Akhir Pekan IzinLab Buka",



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







  // Filtered Ruang untuk Radar 15 Ruangan



  const filteredRuangs = masterRuangList.filter((r) => {



    if (activeGedung === "biru" && r.gedung !== "GEDUNG BIRU") return false;



    if (activeGedung === "oranye" && (r.gedung as string) !== "GEDUNG OREN" && (r.gedung as string) !== "GEDUNG ORANYE") return false;



    if (activeKategori === "lab" && r.kategori !== "lab") return false;



    if (activeKategori === "ruang" && r.kategori !== "ruang" && r.kategori !== "aula") return false;



    if (searchRuangQuery.trim() && !r.nama.toLowerCase().includes(searchRuangQuery.toLowerCase().trim())) return false;



    return true;



  });







  const getSlotStatus = (ruangNama: string, slot: "pagi" | "sore" | "malam") => {



    const cleanRoom = ruangNama.toLowerCase().replace(/[\(\)]/g, "").trim();







    // Cari permohonan yang match dengan nama ruangan dan selectedDate dari database MySQL



    const matchingPermohonan = recentPermohonans.find((p) => {



      if (!p.tgl || p.tgl !== selectedDate) return false;



      if (p.status === "ditolak") return false;







      const pRuang = (p.ruang || "").toLowerCase().replace(/[\(\)]/g, "").trim();



      const isRoomMatch =



        pRuang === cleanRoom ||



        pRuang.includes(cleanRoom) ||



        cleanRoom.includes(pRuang);



      if (!isRoomMatch) return false;







      const jamStr = (p.jam || "").toLowerCase();



      if (slot === "pagi") {



        return (



          jamStr.includes("pagi") ||



          jamStr.includes("07:") ||



          jamStr.includes("08:") ||



          jamStr.includes("09:") ||



          jamStr.includes("10:") ||



          jamStr.includes("11:")



        );



      }



      if (slot === "sore") {



        return (



          jamStr.includes("sore") ||



          jamStr.includes("siang") ||



          jamStr.includes("12:") ||



          jamStr.includes("13:") ||



          jamStr.includes("14:") ||



          jamStr.includes("15:") ||



          jamStr.includes("16:")



        );



      }



      if (slot === "malam") {



        return (



          jamStr.includes("malam") ||



          jamStr.includes("17:") ||



          jamStr.includes("18:") ||



          jamStr.includes("19:") ||



          jamStr.includes("20:") ||



          jamStr.includes("21:")



        );



      }



      return false;



    });







    if (matchingPermohonan) {



      const isApproved =



        matchingPermohonan.status === "disetujui" ||



        matchingPermohonan.status === "checkin" ||



        matchingPermohonan.status === "selesai";







      const now = new Date();



      const isSelectedToday = selectedDate === formatYMD(now);



      const currentHour = now.getHours();



      const currentMinute = now.getMinutes();



      const currentTotalMin = currentHour * 60 + currentMinute;







      let isLiveNow = false;



      if (isSelectedToday && isApproved) {



        if (slot === "pagi" && currentTotalMin >= 7 * 60 + 30 && currentTotalMin < 12 * 60) {



          isLiveNow = true;



        } else if (slot === "sore" && currentTotalMin >= 12 * 60 + 30 && currentTotalMin < 17 * 60) {



          isLiveNow = true;



        } else if (slot === "malam" && currentTotalMin >= 17 * 60 + 15 && currentTotalMin <= 21 * 60) {



          isLiveNow = true;



        }



      }







      if (isLiveNow) {



        return {



          type: "live",



          title: matchingPermohonan.agenda || "Kegiatan Riset / Praktikum",



          pic: `${matchingPermohonan.nama} (${matchingPermohonan.nim || "Civitas UNS"})`,



          noTiket: matchingPermohonan.noTiket || matchingPermohonan.no_tiket,



          jam: matchingPermohonan.jam,



        };



      }







      if (isApproved) {



        return {



          type: "booked",



          title: matchingPermohonan.agenda || "Terjadwal (Izin Disahkan)",



          pic: `${matchingPermohonan.nama} (${matchingPermohonan.nim || "Civitas UNS"})`,



          noTiket: matchingPermohonan.noTiket || matchingPermohonan.no_tiket,



          jam: matchingPermohonan.jam,



        };



      }







      return {



        type: "pending",



        title: matchingPermohonan.agenda || "Dalam Antrean Verifikasi",



        pic: `${matchingPermohonan.nama} (${matchingPermohonan.nim || "Civitas UNS"})`,



        noTiket: matchingPermohonan.noTiket || matchingPermohonan.no_tiket,



        jam: matchingPermohonan.jam,



      };



    }







    return { type: "available", title: "Tersedia untuk Izin", pic: "" };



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



    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-cyan-500 selection:text-slate-950 relative w-full max-w-full overflow-x-clip">



      {/* 0. DYNAMIC TOP SCROLL PROGRESS BAR */}



      <div



        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-600 to-amber-400 z-50 transition-all duration-150 ease-out shadow-sm"



        style={{ width: `${scrollProgress}%` }}



      ></div>







      {/* 1. TOP BAR RESMI INSTITUSI DENGAN LIVE REAL-TIME CLOCK */}



      <div className="bg-slate-950 text-white text-[11px] font-medium py-2 px-3 sm:py-2.5 sm:px-8 border-b border-slate-800/80 shadow-xs relative z-40 w-full overflow-hidden">



        <div className="max-w-7xl mx-auto flex justify-between items-center gap-2">



          {/* LEFT: IZINLAB CAMPUS BADGE */}



          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">



            <span className="size-2 rounded-xs bg-cyan-400 inline-block animate-pulse shadow-xs shadow-cyan-400/50 shrink-0"></span>



            <span className="font-semibold tracking-wide text-slate-200 truncate text-[10px] sm:text-[11px]">



              <span className="hidden sm:inline">IzinLab PASS &bull; Portal Resmi Izin Riset &amp; Fasilitas UNS Kampus Madiun</span>



              <span className="sm:hidden font-bold">IzinLab PASS &bull; UNS Madiun</span>



            </span>



          </div>







          {/* RIGHT ON MOBILE: LIVE CLOCK */}



          <div className="flex sm:hidden items-center gap-1.5 text-cyan-300 font-mono font-bold text-[10px] shrink-0">



            <Clock className="size-3 text-amber-400" />



            <span suppressHydrationWarning>



              {mounted ? `${currentTime.toLocaleTimeString("id-ID").replace(/:/g, ".")} WIB` : "--.-- WIB"}



            </span>



          </div>







          {/* RIGHT ON DESKTOP: LOCATION, LIVE OPERATING STATUS & LIVE CLOCK */}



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



            {/* BRANDING: IZINLAB EMBLEM + UNS TRANSPARAN */}



            <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">



              <Link href="/" className="flex items-center gap-2 group">



                {!isScrolled && (



                  <>



                    <img



                      src={portalSettings?.logo_institusi_url || "/images/logo_uns_transparent.png"}



                      alt="Logo UNS"



                      className="h-8 sm:h-10 w-auto object-contain shrink-0 group-hover:scale-105 transition-all hidden md:block"



                      style={{ maxHeight: "40px", width: "auto" }}



                      onError={(e) => {



                        (e.target as HTMLElement).setAttribute("src", "/images/logo_uns.png");



                      }}



                    />



                    <div className="h-7 w-px bg-slate-200 hidden md:block"></div>



                  </>



                )}







                {/* Distinct IzinLab Emblem */}



                <div className="flex items-center gap-2 shrink-0">



                  <img



                    src={portalSettings?.logo_url || "/images/izinlab_logo_i.png"}



                    alt="IzinLab PASS Logo"



                    className={`rounded-xl object-contain shadow-xs border border-blue-950/15 group-hover:scale-105 transition-all ${isScrolled ? "size-7 sm:size-8" : "size-8 sm:size-10"



                      }`}



                  />



                  <div className="shrink-0 flex flex-col justify-center">



                    <div className="flex items-center gap-1 sm:gap-1.5">



                      <span className={`font-black tracking-tight text-slate-900 font-heading transition-all ${isScrolled ? "text-sm sm:text-base" : "text-base sm:text-lg"



                        }`}>



                        Izin<span className="text-cyan-600">Lab</span>



                      </span>



                      <span className="text-[9px] sm:text-[10px] font-black uppercase px-1.5 py-0.5 rounded-md bg-amber-400 text-slate-950 font-heading tracking-wider">



                        PASS



                      </span>



                    </div>



                    {!isScrolled && (



                      <span className="text-[10px] font-semibold text-slate-500 tracking-wider hidden sm:block">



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



            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">



              <a



                href="#lacak"



                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-slate-700 hover:text-blue-900 bg-slate-100/90 hover:bg-slate-200/90 border border-slate-200 text-xs font-bold font-heading transition-all shrink-0"



              >



                <BellRing className="size-3.5 text-cyan-600" />



                <span>Lacak Tiket</span>



              </a>







              <Link



                href="/login"



                className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-amber-300 hover:text-white text-xs font-bold font-heading bg-blue-950 hover:bg-blue-900 border border-blue-900 shadow-xs transition-all shrink-0 whitespace-nowrap"



              >



                <Lock className="size-3.5 text-amber-400 shrink-0" />



                <span>Masuk</span>



                <span className="hidden sm:inline"> Dashboard</span>



                <ArrowRight className="size-3.5 hidden sm:inline" />



              </Link>







              {/* Mobile hamburger menu toggle */}



              <button



                type="button"



                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}



                className="lg:hidden p-2 rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-100 active:bg-slate-200 transition-colors shrink-0 flex items-center justify-center"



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







      {/* 3. HERO SECTION PANORAMIC: IZINLAB SMART PASS EXPERIENCE */}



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







          {/* WATERMARK EMBLEM: IZINLAB SMART PASS (Top-Right Floating Liquid Glass - HIDDEN ON MOBILE TO PREVENT OVERLAP) */}



          <div className="hidden sm:flex absolute top-6 right-6 lg:top-8 lg:right-10 z-20 items-center gap-3 px-4 py-2 rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-white/20 shadow-2xl">



            <img



              src={portalSettings?.logo_url || "/images/izinlab_logo_i.png"}



              alt="IzinLab Logo"



              className="size-8 rounded-xl object-contain shrink-0 p-0.5 bg-blue-950/70 border border-blue-400/30"



            />



            <div className="flex flex-col justify-center">



              <div className="flex items-center gap-2 leading-tight">



                <span className="text-sm font-black text-white font-heading tracking-tight">



                  {portalSettings?.nama_portal ? portalSettings.nama_portal.split(" ")[0] : "IzinLab"} <span className="text-amber-400">PASS</span>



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



              <div className="space-y-3.5 sm:space-y-4 animate-in fade-in duration-500">



                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-slate-950/85 backdrop-blur-xl border border-cyan-400/30 text-[10px] sm:text-xs font-extrabold tracking-wider uppercase mb-1 sm:mb-2 text-cyan-200 shadow-xl max-w-full">



                  <span className="size-2 rounded-full bg-cyan-400 animate-ping shadow-[0_0_10px_#22d3ee] shrink-0"></span>



                  <span className="truncate">{portalSettings?.hero_tagline || "IzinLab UNS • Sistem Perizinan Akses Lab & Ruangan"}</span>



                </div>



                <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight font-heading drop-shadow-md">



                  {portalSettings?.hero_title || "Izin Riset, Lab & Fasilitas Mandiri Mahasiswa"}



                </h1>



                <p className="text-xs sm:text-base md:text-lg text-slate-100 leading-relaxed font-normal max-w-2xl drop-shadow-sm">



                  {portalSettings?.hero_description || "Portal resmi mahasiswa Kampus Caruban Madiun untuk perizinan penggunaan laboratorium praktikum, riset TA, dan kegiatan HIMA di luar jam kuliah dengan verifikasi dosen dan notifikasi otomatis ke WAG Satpam."}



                </p>



                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">



                  <button



                    onClick={() => openAuthModal()}



                    className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-4 rounded-xl text-slate-950 text-xs sm:text-sm font-extrabold font-heading cursor-pointer liquid-glass-btn liquid-btn-gold inline-flex items-center justify-center gap-2.5 shadow-xl"



                  >



                    <span>AJUKAN IZIN IZINLAB</span>



                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />



                  </button>



                  <a



                    href="#radar"



                    className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-4 rounded-xl text-white text-xs sm:text-sm font-bold font-heading liquid-glass-btn liquid-glass-dark inline-flex items-center justify-center gap-2 hover:border-white/40"



                  >



                    <span>RADAR OKUPANSI LIVE</span>



                  </a>



                </div>



              </div>



            )}







            {/* SLIDE 1 */}



            {heroIndex === 1 && (



              <div className="space-y-3.5 sm:space-y-4 animate-in fade-in duration-500">



                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-slate-950/85 backdrop-blur-xl border border-emerald-400/30 text-[10px] sm:text-xs font-extrabold tracking-wider uppercase mb-1 sm:mb-2 text-emerald-200 shadow-xl max-w-full">



                  <span className="size-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#34d399] shrink-0"></span>



                  <span className="truncate">Otentikasi Cerdas Kalab &amp; Pembina HIMA</span>



                </div>



                <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight font-heading drop-shadow-md">



                  Alur Verifikasi Cepat &amp; Bebas Bentrok



                </h1>



                <p className="text-xs sm:text-base md:text-lg text-slate-100 leading-relaxed font-normal max-w-2xl drop-shadow-sm">



                  Pengajuan otomatis diarahkan ke pejabat berwenang: Kepala Lab (Kalab) untuk laboratorium praktikum &amp; sains, atau Pembina HIMA untuk ruang kegiatan organisasi mahasiswa.



                </p>



                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">



                  <a



                    href="#alur"



                    className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-4 rounded-xl text-slate-950 text-xs sm:text-sm font-extrabold font-heading liquid-glass-btn liquid-btn-gold inline-flex items-center justify-center gap-2.5 shadow-xl"



                  >



                    <span>PELAJARI 4 LANGKAH APPROVAL</span>



                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />



                  </a>



                  <a



                    href="#kalkulator"



                    className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-4 rounded-xl text-white text-xs sm:text-sm font-bold font-heading liquid-glass-btn liquid-glass-dark inline-flex items-center justify-center gap-2 hover:border-white/40"



                  >



                    <span>CEK KELAYAKAN JAM</span>



                  </a>



                </div>



              </div>



            )}







            {/* SLIDE 2 */}



            {heroIndex === 2 && (



              <div className="space-y-3.5 sm:space-y-4 animate-in fade-in duration-500">



                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-slate-950/85 backdrop-blur-xl border border-cyan-400/30 text-[10px] sm:text-xs font-extrabold tracking-wider uppercase mb-1 sm:mb-2 text-cyan-200 shadow-xl max-w-full">



                  <span className="size-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_#22d3ee] shrink-0"></span>



                  <span className="truncate">Integrasi Pos Pengamanan Satpam &amp; WA Notifikasi</span>



                </div>



                <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight font-heading drop-shadow-md">



                  Notifikasi Otomatis ke WhatsApp Group Satpam



                </h1>



                <p className="text-xs sm:text-base md:text-lg text-slate-100 leading-relaxed font-normal max-w-2xl drop-shadow-sm">



                  Izin yang telah disetujui menerbitkan tiket digital Resmi resmi untuk pemindaian saat Check-In di gerbang kampus malam hari dan akhir pekan.



                </p>



                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">



                  <a



                    href="#lacak"



                    className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-4 rounded-xl text-slate-950 text-xs sm:text-sm font-extrabold font-heading liquid-glass-btn liquid-btn-gold inline-flex items-center justify-center gap-2.5 shadow-xl"



                  >



                    <span>CEK STATUS PERSETUJUAN IZIN</span>



                    <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />



                  </a>



                  <button



                    onClick={() => openAuthModal()}



                    className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-4 rounded-xl text-white text-xs sm:text-sm font-bold font-heading liquid-glass-btn liquid-glass-dark inline-flex items-center justify-center gap-2 hover:border-white/40 cursor-pointer"



                  >



                    <span>LOGIN AKUN MAHASISWA</span>



                  </button>



                </div>



              </div>



            )}







            {/* 3 KLAIM IZINLAB (UNIFORM RESPONSIVE 3-COLUMN GRID DARI DATABASE) */}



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



          <div className="flex items-center justify-between flex-wrap gap-3 border-t border-white/15 pt-4">



            <div>



              <a



                href="#fitur"



                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-white/95 hover:bg-white shadow-md transition-all"



              >



                <span>Eksplorasi Fitur</span>



                <ChevronDown className="w-3.5 h-3.5 text-blue-900 animate-bounce" />



              </a>



            </div>







            <div className="flex items-center gap-2">



              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/20 text-white shadow-lg">



                <button



                  type="button"



                  onClick={heroPrev}



                  className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/20 transition-all cursor-pointer"



                  aria-label="Slide Sebelumnya"



                >



                  <ChevronLeft className="w-4 h-4 stroke-[2.5]" />



                </button>







                <span className="text-[11px] font-mono font-extrabold text-cyan-300 tracking-wider px-1">



                  0{heroIndex + 1} / 0{totalHeroSlides}



                </span>







                <button



                  type="button"



                  onClick={heroNext}



                  className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/20 transition-all cursor-pointer"



                  aria-label="Slide Selanjutnya"



                >



                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />



                </button>



              </div>



            </div>



          </div>



        </div>



      </section>







      {/* 4. SECTION 4 PILAR UTAMA IZINLAB (REVEAL-ON-SCROLL) */}



      <section id="fitur" className="py-12 sm:py-20 bg-white border-b border-slate-200 relative overflow-hidden scroll-mt-28">



        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">



          <div className="text-center max-w-3xl mx-auto mb-16 reveal-init">



            <div className="capsule-liquid-blue px-4 py-2 gap-2 text-xs font-extrabold uppercase tracking-wider mb-3 shadow-xs">



              <Layers className="w-3.5 h-3.5 text-blue-900" />



              <span>Ekosistem Terintegrasi Khusus Mahasiswa</span>



            </div>



            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 font-heading tracking-tight">



              4 Pilar Keunggulan Sistem IzinLab UNS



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



      <section id="alur" className="py-12 sm:py-20 bg-slate-50 border-b border-slate-200 relative scroll-mt-28">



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



      <section id="kalkulator" className="py-12 sm:py-20 bg-white border-b border-slate-200 scroll-mt-28">



        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">



          <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-950 rounded-3xl p-6 sm:p-10 lg:p-12 text-white shadow-2xl border border-cyan-500/20 reveal-init">



            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">



              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/90 border border-cyan-400/50 text-cyan-300 text-xs font-extrabold uppercase tracking-wider mb-3 shadow-md backdrop-blur-md">



                <Clock className="w-3.5 h-3.5 text-cyan-400 shrink-0" />



                <span>Simulasi Cepat Kepatuhan Jam Kampus</span>



              </div>



              <h2 className="text-2xl sm:text-3xl font-black font-heading text-white tracking-tight">



                Cek Kelayakan Jadwal Izin IzinLab



              </h2>



              <p className="text-sm sm:text-base text-slate-200 mt-2 leading-relaxed font-normal">



                Uji apakah tanggal dan jam kegiatan Anda memenuhi SOP jam malam kampus (Hari Kerja 17.15-21.00 WIB &bull; Akhir Pekan 08.00-20.00 WIB) sebelum login.



              </p>



            </div>
            <a
              href="https://izinlab.unsmadiun.id"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 w-[200px] sm:w-[220px] rounded-2xl overflow-hidden shadow-xl border border-amber-400/30 self-center lg:self-auto hover:scale-[1.02] transition-transform cursor-pointer block"
              title="Buka https://izinlab.unsmadiun.id"
            >
              <img src="/images/qr-portal-izinlab.jpg?v=2" alt="QR Code Portal IzinLab - https://izinlab.unsmadiun.id" className="w-full h-auto object-contain" />
            </a>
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







      {/* 7. SECTION RADAR OKUPANSI REAL-TIME IZINLAB */}



      <section id="radar" className="py-12 sm:py-20 bg-white border-b border-slate-200 scroll-mt-28">



        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">



          {/* HEADER SECTION DENGAN TOGGLE MODE TAMPILAN */}



          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-8 reveal-init">



            <div className="max-w-3xl">



              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/90 text-blue-950 text-xs font-black uppercase tracking-wider mb-3 shadow-xs">



                <span className="relative flex size-2.5 shrink-0">



                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>



                  <span className="relative inline-flex rounded-full size-2.5 bg-emerald-600"></span>



                </span>



                <span>Master Radar 15 Ruangan Resmi Kampus Madiun</span>



              </div>



              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 font-heading tracking-tight">



                Master Radar 15 Ruangan &amp; Lab Kampus Madiun



              </h2>



              <p className="text-sm sm:text-base text-slate-700 mt-2 font-medium leading-relaxed">



                Data fasilitas nyata tersinkronisasi langsung dengan database resmi Ruangku &amp; Cosco UNS Madiun. Ketersediaan ruang berlaku eksklusif pada 1 tanggal spesifik.



              </p>



            </div>







            <div className="w-full xl:w-auto shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">



              {/* TOGGLE SWITCH TAMPILAN (KARTU vs TABEL) */}



              <div className="grid grid-cols-2 sm:flex items-center p-1 rounded-xl bg-slate-100 border border-slate-300 shadow-2xs w-full sm:w-auto">



                <button



                  type="button"



                  onClick={() => setRadarViewMode("kartu")}



                  className={`px-3 py-2 rounded-lg text-xs font-extrabold font-heading transition-all flex items-center justify-center gap-1.5 cursor-pointer ${



                    radarViewMode === "kartu"



                      ? "bg-blue-950 text-white shadow-xs"



                      : "text-slate-700 hover:text-blue-950 hover:bg-white"



                  }`}



                >



                  <LayoutGrid className="size-3.5" />



                  <span>Mode Kartu</span>



                </button>



                <button



                  type="button"



                  onClick={() => setRadarViewMode("tabel")}



                  className={`px-3 py-2 rounded-lg text-xs font-extrabold font-heading transition-all flex items-center justify-center gap-1.5 cursor-pointer ${



                    radarViewMode === "tabel"



                      ? "bg-blue-950 text-white shadow-xs"



                      : "text-slate-700 hover:text-blue-950 hover:bg-white"



                  }`}



                >



                  <Table className="size-3.5" />



                  <span>Matriks 3 Sesi</span>



                </button>



              </div>







              <button



                onClick={() => openAuthModal()}



                className="h-11 px-5 sm:px-6 rounded-xl bg-blue-950 hover:bg-blue-900 active:scale-[0.98] text-white font-black text-xs sm:text-sm font-heading shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2.5 group whitespace-nowrap w-full sm:w-auto"



              >



                <span>Ajukan Izin Fasilitas</span>



                <div className="size-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center group-hover:translate-x-1 transition-transform">



                  <ArrowRight className="size-3.5 stroke-[2.5]" />



                </div>



              </button>



            </div>



          </div>







          {/* PANEL KONTROL: LEGENDA, SEARCH, FILTER GEDUNG & TANGGAL */}



          <div className="p-5 rounded-2xl bg-slate-50 border-2 border-slate-200/90 shadow-sm mb-6 reveal-init">



            <div className="flex flex-wrap items-center justify-between gap-4">



              {/* LEGENDA WARNA STATUS NYATA */}



              <div className="flex flex-wrap items-center gap-2.5 text-xs font-heading font-bold">



                <span className="text-slate-800 font-extrabold text-xs uppercase tracking-wider">Keterangan:</span>



                <div className="flex items-center gap-2 bg-emerald-100 text-emerald-950 px-3 py-1.5 rounded-lg border border-emerald-300 font-extrabold shadow-2xs">



                  <span className="size-2.5 rounded-sm bg-emerald-600 animate-pulse"></span>



                  <span>Hijau = Sedang Digunakan (Live)</span>



                </div>



                <div className="flex items-center gap-2 bg-amber-100 text-amber-950 px-3 py-1.5 rounded-lg border border-amber-300 font-extrabold shadow-2xs">



                  <span className="size-2.5 rounded-sm bg-amber-600"></span>



                  <span>Oren = Terjadwal (Izin Sah)</span>



                </div>



                <div className="flex items-center gap-2 bg-yellow-100 text-yellow-950 px-3 py-1.5 rounded-lg border border-yellow-300 font-extrabold shadow-2xs">



                  <span className="size-2.5 rounded-sm bg-yellow-500"></span>



                  <span>Kuning = Menunggu Verifikasi</span>



                </div>



                <div className="flex items-center gap-2 bg-blue-100 text-blue-950 px-3 py-1.5 rounded-lg border border-blue-300 font-extrabold shadow-2xs">



                  <span className="size-2.5 rounded-sm bg-blue-600"></span>



                  <span>Biru = Tersedia untuk Izin</span>



                </div>



              </div>







              {/* SEARCH BOX & FILTER GEDUNG SEGMENTED */}



              <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">



                <div className="relative flex-1 sm:w-64">



                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />



                  <input



                    type="text"



                    value={searchRuangQuery}



                    onChange={(e) => setSearchRuangQuery(e.target.value)}



                    placeholder="Cari nama lab / ruangan..."



                    className="w-full pl-9 pr-8 py-1.5 text-xs font-bold rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 shadow-2xs"



                  />



                  {searchRuangQuery && (



                    <button



                      type="button"



                      onClick={() => setSearchRuangQuery("")}



                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"



                    >



                      <X className="size-3.5" />



                    </button>



                  )}



                </div>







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



                    Semua ({masterRuangList.length})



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



                    G. Biru (8)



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



                    G. Oren (7)



                  </button>



                </div>



              </div>



            </div>







            {/* FILTER KATEGORI */}



            <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">



              <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 shadow-2xs">



                <span className="text-[11px] font-bold text-slate-500 px-2 uppercase tracking-wider">Tipe:</span>



                <button



                  type="button"



                  onClick={() => setActiveKategori("semua")}



                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${



                    activeKategori === "semua"



                      ? "bg-slate-900 text-white shadow-xs"



                      : "text-slate-600 hover:bg-slate-100"



                  }`}



                >



                  Semua Fasilitas



                </button>



                <button



                  type="button"



                  onClick={() => setActiveKategori("lab")}



                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${



                    activeKategori === "lab"



                      ? "bg-blue-900 text-white shadow-xs"



                      : "text-slate-600 hover:bg-slate-100"



                  }`}



                >



                  Lab Praktikum &amp; Riset



                </button>



                <button



                  type="button"



                  onClick={() => setActiveKategori("ruang")}



                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${



                    activeKategori === "ruang"



                      ? "bg-blue-900 text-white shadow-xs"



                      : "text-slate-600 hover:bg-slate-100"



                  }`}



                >



                  Ruang Kelas &amp; Aula



                </button>



              </div>







              <div className="text-xs font-bold text-slate-600">



                Menampilkan <strong className="text-blue-950 font-black">{filteredRuangs.length}</strong> dari {masterRuangList.length} fasilitas resmi



              </div>



            </div>







            {/* TABS HARI & DATE PICKER */}



            <div className="mt-3.5 pt-3.5 border-t border-slate-200 flex items-center justify-between flex-wrap gap-3">



              <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">



                {dayList.map((d) => {



                  const isActive = d === activeDay;



                  const isRealToday = d === todayKey;







                  return (



                    <button



                      key={d}



                      type="button"



                      onClick={() => handleSelectDay(d)}



                      className={`px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${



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



                  Menampilkan Okupansi IzinLab: <strong className="text-slate-950 font-black">{formattedSelectedDate} {isToday ? "(Hari Ini)" : ""}</strong>



                </span>



              </div>



              <div className="text-slate-600 text-xs font-semibold">



                * Peminjaman berlaku eksklusif pada 1 tanggal pelaksanaan saja.



              </div>



            </div>



          </div>







          {/* ========================================================================= */}



          {/* TAMPILAN 1: GRID KARTU MASTER 15 FASILITAS (REKOMENDASI MOBILE & CEPAT) */}



          {/* ========================================================================= */}



          {radarViewMode === "kartu" ? (



            <div className="space-y-8">



              {/* KLASTER 1: GEDUNG BIRU (8 FASILITAS) */}



              {(activeGedung === "semua" || activeGedung === "biru") && (



                <div className="space-y-4">



                  <div className="flex items-center justify-between p-4 rounded-2xl border-2 border-blue-200 bg-gradient-to-r from-blue-50 via-blue-50/50 to-white shadow-xs">



                    <div className="flex items-center gap-3">



                      <div className="size-9 rounded-xl bg-blue-950 text-white flex items-center justify-center font-black text-sm font-heading shadow-xs">



                        B



                      </div>



                      <div>



                        <div className="flex items-center gap-2">



                          <h3 className="font-heading font-black text-sm sm:text-base text-blue-950 uppercase tracking-wider">



                            GEDUNG BIRU



                          </h3>



                          <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 border border-blue-200">



                            {filteredRuangs.filter(r => r.gedung === "GEDUNG BIRU").length} Fasilitas Terdaftar



                          </span>



                        </div>



                        <p className="text-xs text-slate-600 mt-0.5">



                          Pusat Komputasi Cerdas, Riset AI, Mikrokontroller, Multimedia, dan Ruang Pertemuan Aula HIMA



                        </p>



                      </div>



                    </div>



                  </div>







                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">



                    {filteredRuangs



                      .filter((r) => r.gedung === "GEDUNG BIRU")



                      .map((ruang, idx, arr) => {
                        const getFloor = (n: string) => {
                          const u = (n || "").toUpperCase();
                          const m = u.match(/L\s*(\d+)\s*R\s*\d+/);
                          if (m) return Number(m[1]);
                          if (u.includes("TERAS LANTAI 2")) return 0;
                          if (u.includes("LANTAI 3")) return 3;
                          if (u.includes("LANTAI 2")) return 2;
                          if (u.includes("LANTAI 1")) return 1;
                          return 0;
                        };
                        const isNewFloor = idx > 0 && getFloor(ruang.nama) !== getFloor(arr[idx - 1].nama);



                        const cleanRoom = ruang.nama.toLowerCase().replace(/[\(\)]/g, "").trim();



                        const bookedItem = recentPermohonans.find((p) => {



                          if (!p.tgl || p.tgl !== selectedDate) return false;



                          if (p.status === "ditolak") return false;



                          const pRuang = (p.ruang || "").toLowerCase().replace(/[\(\)]/g, "").trim();



                          return pRuang === cleanRoom || pRuang.includes(cleanRoom) || cleanRoom.includes(pRuang);



                        });







                        const isBooked = !!bookedItem;



                        const isAcc = isBooked && (bookedItem.status === "disetujui" || bookedItem.status === "checkin" || bookedItem.status === "selesai");



                        const isPending = isBooked && bookedItem.status === "menunggu";







                        const isSelectedToday = selectedDate === formatYMD(currentTime);



                        const currentTotalMin = currentTime.getHours() * 60 + currentTime.getMinutes();



                        let isLiveNow = false;



                        if (isSelectedToday && isAcc && bookedItem.jam) {



                          const parts = bookedItem.jam.split("-");



                          if (parts.length === 2) {



                            const startParts = parts[0].replace(".", ":").trim().split(":");



                            const endParts = parts[1].replace(".", ":").trim().split(":");



                            const startMin = parseInt(startParts[0], 10) * 60 + parseInt(startParts[1] || "0", 10);



                            const endMin = parseInt(endParts[0], 10) * 60 + parseInt(endParts[1] || "0", 10);



                            if (currentTotalMin >= startMin && currentTotalMin <= endMin) {



                              isLiveNow = true;



                            }



                          }



                        }







                        const displayedVerifikator = isAcc && bookedItem.dosenPembimbing



                          ? bookedItem.dosenPembimbing



                          : ruang.verifikator;







                        const hasProyektor = ruang.proyektor ?? (ruang.fasilitas?.some((f) => f.toLowerCase().includes("proyektor")) ?? true);



                        const hasTV = ruang.tv ?? (ruang.fasilitas?.some((f) => f.toLowerCase().includes("tv") || f.toLowerCase().includes("display")) ?? false);



                        const hasWhiteboard = ruang.papanTulis ?? (ruang.fasilitas?.some((f) => f.toLowerCase().includes("papan") || f.toLowerCase().includes("whiteboard")) ?? true);







                        return (
                          <React.Fragment key={ruang.id}>
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 3 && ruang.gedung === "GEDUNG BIRU" && (
                              <div className="col-span-full rounded-2xl border-2 border-slate-200 bg-white p-3 shadow-xs">
                                <p className="text-xs font-bold text-slate-700 mb-2">Denah Lantai 3 Gedung Biru</p>
                                <img
                                  src="/images/ruangan/denah-l3-gedung-biru.jpg"
                                  alt="Denah Lantai 3 Gedung Biru"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 2 && ruang.gedung === "GEDUNG BIRU" && (
                              <div className="col-span-full rounded-2xl border-2 border-slate-200 bg-white p-3 shadow-xs">
                                <p className="text-xs font-bold text-slate-700 mb-2">Denah Lantai 2 Gedung Biru</p>
                                <img
                                  src="/images/ruangan/denah-l2-gedung-biru.jpg"
                                  alt="Denah Lantai 2 Gedung Biru"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 1 && ruang.gedung === "GEDUNG BIRU" && (
                              <div className="col-span-full rounded-2xl border-2 border-slate-200 bg-white p-3 shadow-xs">
                                <p className="text-xs font-bold text-slate-700 mb-2">Denah Lantai 1 Gedung Biru</p>
                                <img
                                  src="/images/ruangan/denah-l1-gedung-biru.jpg"
                                  alt="Denah Lantai 1 Gedung Biru"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 3 && ruang.gedung === "GEDUNG OREN" && (
                              <div className="col-span-full rounded-2xl border-2 border-amber-200 bg-white p-3 shadow-xs">
                                <p className="text-xs font-bold text-amber-800 mb-2">Denah Lantai 3 Gedung Oren</p>
                                <img
                                  src="/images/ruangan/denah-l3-gedung-oren.jpg"
                                  alt="Denah Lantai 3 Gedung Oren"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 2 && ruang.gedung === "GEDUNG OREN" && (
                              <div className="col-span-full rounded-2xl border-2 border-amber-200 bg-white p-3 shadow-xs">
                                <p className="text-xs font-bold text-amber-800 mb-2">Denah Lantai 2 Gedung Oren</p>
                                <img
                                  src="/images/ruangan/denah-l2-gedung-oren.jpg"
                                  alt="Denah Lantai 2 Gedung Oren"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                          <div



                            className={`rounded-2xl p-4.5 space-y-3 transition-all flex flex-col justify-between group border-2 ${isNewFloor ? "sm:col-start-1 " : ""}${



                              isLiveNow



                                ? "bg-emerald-50/70 border-emerald-400 shadow-sm"



                                : isBooked



                                ? "bg-slate-50 border-slate-300 shadow-none"



                                : "bg-white border-blue-200/80 hover:border-blue-500 shadow-xs hover:shadow-md"



                            }`}



                          >



                            <div className="space-y-2.5">



                              <div className="flex items-center justify-between gap-2">



                                <div className="flex items-center gap-1.5">



                                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-blue-100 text-blue-900 border border-blue-200">



                                    {ruang.gedung}



                                  </span>



                                  {ruang.cctv?.ada ? (



                                    <span className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-white border border-slate-700">



                                      <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />



                                      <span>CCTV</span>



                                    </span>



                                  ) : (



                                    <span className="inline-flex items-center gap-1 text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-100 text-slate-400 border border-slate-200">



                                      <VideoOff className="size-2.5 text-slate-400" />



                                      <span>No CCTV</span>



                                    </span>



                                  )}



                                </div>



                                <div className="flex items-center gap-1.5">



                                  <span



                                    className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${



                                      isLiveNow



                                        ? "bg-emerald-600 text-white animate-pulse"



                                        : isBooked



                                        ? isPending



                                          ? "bg-yellow-100 text-yellow-900 border border-yellow-300"



                                          : "bg-amber-100 text-amber-900 border border-amber-300"



                                        : "bg-emerald-100 text-emerald-950 border border-emerald-300"



                                    }`}



                                  >



                                    {isLiveNow ? "LIVE SEKARANG" : isBooked ? (isPending ? "VERIFIKASI" : "SUDAH DIPINJAM") : "TERSEDIA"}



                                  </span>



                                  <span



                                    className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${



                                      ruang.kategori === "lab"



                                        ? "bg-amber-100 text-amber-950 border border-amber-200"



                                        : ruang.kategori === "aula"



                                        ? "bg-emerald-100 text-emerald-950 border border-emerald-200"



                                        : "bg-blue-50 text-blue-950 border border-blue-200"



                                    }`}



                                  >



                                    {ruang.kategori.toUpperCase()}



                                  </span>



                                </div>



                              </div>







                              <div>



                                <h4 title={ruang.nama} className="font-heading font-black text-sm text-slate-950 group-hover:text-blue-950 transition-colors truncate">

                                  {ruang.nama}

                                </h4>
                                {(() => {
                                  const CARD_COVERS: Record<string, string> = {
                                    "L3R1 Aula 1": "/images/ruangan/aula-timur-tefa/cover.jpg",
                                    "L3R2 Aula 2": "/images/ruangan/aula-barat-utama/cover.jpg",
                                    "L2R1 Ruang Dosen TI": "/images/ruangan/l2r1-ruang-dosen-ti/cover.jpg",
                                    "L2 R2 Lab AI": "/images/ruangan/l2-r2-lab-ai/cover.jpg",
                                    "L2R3 Lab Multimedia": "/images/ruangan/l2r3-lab-multimedia/cover.jpg",
                                    "L2R4 Lab Mikrokontroller": "/images/ruangan/l2r4-lab-mikrokontroler/cover.jpg",
                                    "L1R1 Lab 3 THP (Lab Produksi)": "/images/ruangan/l1r1-lab-3-thp/cover.jpg",
                                    "L1R2 Lab 2 THP (Lab Pengembangan)": "/images/ruangan/l1r2-lab-2-thp/cover.jpg",
                                    "L1R3 Ruang Meeting / Pertemuan": "/images/ruangan/l1r3-ruang-meeting/cover.jpg",
                                    "L1R4 Ruang Hima / Laktasi": "/images/ruangan/l1r4-ruang-hima/cover.jpg",
                                    "L3R1 Kelas Umum": "/images/ruangan/l3r1-kelas-umum/cover.jpg",
                                    "L3R2 Kelas Umum": "/images/ruangan/l3r2-kelas-umum/cover.jpg",
                                    "L3R3 Kelas Umum": "/images/ruangan/l3r3-kelas-umum/cover.jpg",
                                    "L3R4 Kelas Umum": "/images/ruangan/l3r4-kelas-umum/cover.jpg",
                                    "L2R2 Lab Kom1 (Akutansi)": "/images/ruangan/l2r2-lab-kom1/cover.jpg",
                                    "L2R3 Ruang Kelas": "/images/ruangan/l2r3-ruang-kelas/cover.jpg",
                                    "L2R4 Kantor": "/images/ruangan/l2r4-kantor/cover.jpg",
                                    "L1R1 Mushola": "/images/ruangan/l1r1-mushola/cover.jpg",
                                    "L1R3 Perpustakaan": "/images/ruangan/l1r3-perpustakaan/cover.jpg",
                                    "L1R4 Lab 1 THP (Lab Analisis)": "/images/ruangan/l1r4-lab-1-thp/cover.jpg",
                                  };
                                  const coverSrc = CARD_COVERS[ruang.nama];
                                  if (!coverSrc) return null;
                                  return (
                                    <div className="mt-2 rounded-xl overflow-hidden border border-slate-200 aspect-video bg-slate-100">
                                      <img
                                        src={coverSrc}
                                        alt={ruang.nama}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                  );
                                })()}



                                <p className="text-xs text-slate-600 mt-1">



                                  Kapasitas: <strong className="text-slate-900 font-bold">{ruang.kursi} Kursi</strong> - {ruang.meja} Meja



                                </p>



                              </div>







                              {/* JIKA TERISI: TAMPILKAN INFO PEMINJAM RIIL */}



                              {isBooked && (



                                <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-300 text-[11px] space-y-1">



                                  <div className="font-extrabold text-slate-900 truncate">



                                    PIC: {bookedItem.nama} {bookedItem.nim ? `(${bookedItem.nim})` : ""}



                                  </div>



                                  <div className="text-[10px] text-slate-700 font-mono font-medium">



                                    Sesi: {bookedItem.jam}



                                  </div>



                                  {bookedItem.agenda && (



                                    <div className="text-[10px] text-slate-600 italic line-clamp-1">



                                      &ldquo;{bookedItem.agenda}&rdquo;



                                    </div>



                                  )}



                                </div>



                              )}







                              <div className="flex flex-wrap items-center gap-1.5 pt-1">



                                {hasProyektor && (



                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">



                                    Proyektor



                                  </span>



                                )}



                                {hasTV && (



                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">



                                    Smart TV



                                  </span>



                                )}



                                {hasWhiteboard && (



                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">



                                    Whiteboard



                                  </span>



                                )}



                              </div>







                              <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-600">



                                <span className="text-[10px] text-slate-500 block font-semibold">Verifikator:</span>



                                <div className="flex items-center gap-1.5 mt-0.5 min-w-0">



                                  <strong className="text-slate-950 text-xs truncate" title={displayedVerifikator}>



                                    {displayedVerifikator}



                                  </strong>



                                  {isAcc && (



                                    <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-950 border border-emerald-300 shrink-0">



                                      ACC



                                    </span>



                                  )}



                                </div>



                              </div>



                            </div>







                            <div className="space-y-2 pt-3">



                              <button



                                type="button"



                                onClick={() => setSelectedDetailRuang(ruang)}



                                className="w-full py-1.5 rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-100 text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"



                              >



                                <Eye className="size-3.5 text-blue-700" />



                                <span>Cek Detail Fasilitas</span>



                              </button>







                              {isBooked ? (



                                <button



                                  type="button"



                                  disabled



                                  className="w-full py-2.5 rounded-xl bg-slate-200 text-slate-500 font-bold text-xs cursor-not-allowed text-center flex items-center justify-center gap-1.5 border border-slate-300 select-none shadow-none"



                                >



                                  <Lock className="size-3.5 text-slate-400 shrink-0" />



                                  <span>Ruang Sudah Dibooking</span>



                                </button>



                              ) : !["l2r1 ruang dosen ti", "l1r3 ruang meeting / pertemuan", "l1r4 ruang hima / laktasi", "teras lantai 2", "belakang gedung biru"].includes(ruang.nama.toLowerCase().trim()) ? (



                                <button



                                  type="button"



                                  onClick={() => openAuthModal(ruang.nama)}



                                  className="w-full py-2.5 rounded-xl bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer shadow-xs hover:shadow-md"



                                >



                                  <span>Pilih Ruang &amp; Ajukan Izin</span>



                                  <ArrowRight className="size-3.5" />



                                </button>



                              ) : null}



                            </div>



                          </div>
                          {idx === arr.length - 1 && ruang.gedung === "GEDUNG OREN" && (
                            <div className="col-span-full rounded-2xl border-2 border-amber-200 bg-white p-3 shadow-xs">
                              <p className="text-xs font-bold text-amber-800 mb-2">Denah Lantai 1 Gedung Oren</p>
                              <img
                                src="/images/ruangan/denah-l1-gedung-oren.jpg"
                                alt="Denah Lantai 1 Gedung Oren"
                                className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                              />
                            </div>
                          )}
                          </React.Fragment>



                        );



                      })}



                  </div>



                </div>



              )}







              {/* KLASTER 2: GEDUNG OREN (7 FASILITAS) */}



              {(activeGedung === "semua" || activeGedung === "oranye") && (



                <div className="space-y-4 pt-4">



                  <div className="flex items-center justify-between p-4 rounded-2xl border-2 border-amber-200 bg-gradient-to-r from-amber-50 via-amber-50/50 to-white shadow-xs">



                    <div className="flex items-center gap-3">



                      <div className="size-9 rounded-xl bg-amber-600 text-white flex items-center justify-center font-black text-sm font-heading shadow-xs">



                        O



                      </div>



                      <div>



                        <div className="flex items-center gap-2">



                          <h3 className="font-heading font-black text-sm sm:text-base text-amber-950 uppercase tracking-wider">



                            GEDUNG OREN



                          </h3>



                          <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">



                            {filteredRuangs.filter(r => (r.gedung as string) === "GEDUNG OREN" || (r.gedung as string) === "GEDUNG ORANYE").length} Fasilitas Terdaftar



                          </span>



                        </div>



                        <p className="text-xs text-slate-600 mt-0.5">



                          Laboratorium Sains THP Terapan, Laboratorium Komputer Terapan, dan Ruang Kelas Teori Perkuliahan



                        </p>



                      </div>



                    </div>



                  </div>







                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">



                    {filteredRuangs



                      .filter((r) => (r.gedung as string) === "GEDUNG OREN" || (r.gedung as string) === "GEDUNG ORANYE")



                      .map((ruang, idx, arr) => {
                        const getFloor = (n: string) => {
                          const u = (n || "").toUpperCase();
                          const m = u.match(/L\s*(\d+)\s*R\s*\d+/);
                          if (m) return Number(m[1]);
                          if (u.includes("TERAS LANTAI 2")) return 0;
                          if (u.includes("LANTAI 3")) return 3;
                          if (u.includes("LANTAI 2")) return 2;
                          if (u.includes("LANTAI 1")) return 1;
                          return 0;
                        };
                        const isNewFloor = idx > 0 && getFloor(ruang.nama) !== getFloor(arr[idx - 1].nama);



                        const cleanRoom = ruang.nama.toLowerCase().replace(/[\(\)]/g, "").trim();



                        const bookedItem = recentPermohonans.find((p) => {



                          if (!p.tgl || p.tgl !== selectedDate) return false;



                          if (p.status === "ditolak") return false;



                          const pRuang = (p.ruang || "").toLowerCase().replace(/[\(\)]/g, "").trim();



                          return pRuang === cleanRoom || pRuang.includes(cleanRoom) || cleanRoom.includes(pRuang);



                        });







                        const isBooked = !!bookedItem;



                        const isAcc = isBooked && (bookedItem.status === "disetujui" || bookedItem.status === "checkin" || bookedItem.status === "selesai");



                        const isPending = isBooked && bookedItem.status === "menunggu";







                        const isSelectedToday = selectedDate === formatYMD(currentTime);



                        const currentTotalMin = currentTime.getHours() * 60 + currentTime.getMinutes();



                        let isLiveNow = false;



                        if (isSelectedToday && isAcc && bookedItem.jam) {



                          const parts = bookedItem.jam.split("-");



                          if (parts.length === 2) {



                            const startParts = parts[0].replace(".", ":").trim().split(":");



                            const endParts = parts[1].replace(".", ":").trim().split(":");



                            const startMin = parseInt(startParts[0], 10) * 60 + parseInt(startParts[1] || "0", 10);



                            const endMin = parseInt(endParts[0], 10) * 60 + parseInt(endParts[1] || "0", 10);



                            if (currentTotalMin >= startMin && currentTotalMin <= endMin) {



                              isLiveNow = true;



                            }



                          }



                        }







                        const displayedVerifikator = isAcc && bookedItem.dosenPembimbing



                          ? bookedItem.dosenPembimbing



                          : ruang.verifikator;







                        const hasProyektor = ruang.proyektor ?? (ruang.fasilitas?.some((f) => f.toLowerCase().includes("proyektor")) ?? true);



                        const hasTV = ruang.tv ?? (ruang.fasilitas?.some((f) => f.toLowerCase().includes("tv") || f.toLowerCase().includes("display")) ?? false);



                        const hasWhiteboard = ruang.papanTulis ?? (ruang.fasilitas?.some((f) => f.toLowerCase().includes("papan") || f.toLowerCase().includes("whiteboard")) ?? true);







                        return (
                          <React.Fragment key={ruang.id}>
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 3 && ruang.gedung === "GEDUNG BIRU" && (
                              <div className="col-span-full rounded-2xl border-2 border-slate-200 bg-white p-3 shadow-xs">
                                <p className="text-xs font-bold text-slate-700 mb-2">Denah Lantai 3 Gedung Biru</p>
                                <img
                                  src="/images/ruangan/denah-l3-gedung-biru.jpg"
                                  alt="Denah Lantai 3 Gedung Biru"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 2 && ruang.gedung === "GEDUNG BIRU" && (
                              <div className="col-span-full rounded-2xl border-2 border-slate-200 bg-white p-3 shadow-xs">
                                <p className="text-xs font-bold text-slate-700 mb-2">Denah Lantai 2 Gedung Biru</p>
                                <img
                                  src="/images/ruangan/denah-l2-gedung-biru.jpg"
                                  alt="Denah Lantai 2 Gedung Biru"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 1 && ruang.gedung === "GEDUNG BIRU" && (
                              <div className="col-span-full rounded-2xl border-2 border-slate-200 bg-white p-3 shadow-xs">
                                <p className="text-xs font-bold text-slate-700 mb-2">Denah Lantai 1 Gedung Biru</p>
                                <img
                                  src="/images/ruangan/denah-l1-gedung-biru.jpg"
                                  alt="Denah Lantai 1 Gedung Biru"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 3 && ruang.gedung === "GEDUNG OREN" && (
                              <div className="col-span-full rounded-2xl border-2 border-amber-200 bg-white p-3 shadow-xs">
                                <p className="text-xs font-bold text-amber-800 mb-2">Denah Lantai 3 Gedung Oren</p>
                                <img
                                  src="/images/ruangan/denah-l3-gedung-oren.jpg"
                                  alt="Denah Lantai 3 Gedung Oren"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 2 && ruang.gedung === "GEDUNG OREN" && (
                              <div className="col-span-full rounded-2xl border-2 border-amber-200 bg-white p-3 shadow-xs">
                                <p className="text-xs font-bold text-amber-800 mb-2">Denah Lantai 2 Gedung Oren</p>
                                <img
                                  src="/images/ruangan/denah-l2-gedung-oren.jpg"
                                  alt="Denah Lantai 2 Gedung Oren"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                          <div



                            className={`rounded-2xl p-4.5 space-y-3 transition-all flex flex-col justify-between group border-2 ${isNewFloor ? "sm:col-start-1 " : ""}${



                              isLiveNow



                                ? "bg-emerald-50/70 border-emerald-400 shadow-sm"



                                : isBooked



                                ? "bg-slate-50 border-slate-300 shadow-none"



                                : "bg-white border-amber-200/80 hover:border-amber-500 shadow-xs hover:shadow-md"



                            }`}



                          >



                            <div className="space-y-2.5">



                              <div className="flex items-center justify-between gap-2">



                                <div className="flex items-center gap-1.5">



                                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-200">



                                    {ruang.gedung}



                                  </span>



                                  {ruang.cctv?.ada ? (



                                    <span className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-white border border-slate-700">



                                      <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />



                                      <span>CCTV</span>



                                    </span>



                                  ) : (



                                    <span className="inline-flex items-center gap-1 text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-100 text-slate-400 border border-slate-200">



                                      <VideoOff className="size-2.5 text-slate-400" />



                                      <span>No CCTV</span>



                                    </span>



                                  )}



                                </div>



                                <div className="flex items-center gap-1.5">



                                  <span



                                    className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${



                                      isLiveNow



                                        ? "bg-emerald-600 text-white animate-pulse"



                                        : isBooked



                                        ? isPending



                                          ? "bg-yellow-100 text-yellow-900 border border-yellow-300"



                                          : "bg-amber-100 text-amber-900 border border-amber-300"



                                        : "bg-emerald-100 text-emerald-950 border border-emerald-300"



                                    }`}



                                  >



                                    {isLiveNow ? "LIVE SEKARANG" : isBooked ? (isPending ? "VERIFIKASI" : "SUDAH DIPINJAM") : "TERSEDIA"}



                                  </span>



                                  <span



                                    className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${



                                      ruang.kategori === "lab"



                                        ? "bg-amber-100 text-amber-950 border border-amber-200"



                                        : ruang.kategori === "aula"



                                        ? "bg-emerald-100 text-emerald-950 border border-emerald-200"



                                        : "bg-blue-50 text-blue-950 border border-blue-200"



                                    }`}



                                  >



                                    {ruang.kategori.toUpperCase()}



                                  </span>



                                </div>



                              </div>







                              <div>



                                <h4 title={ruang.nama} className="font-heading font-black text-sm text-slate-950 group-hover:text-amber-950 transition-colors truncate">



                                  {ruang.nama}



                                </h4>
                                {(() => {
                                  const CARD_COVERS: Record<string, string> = {
                                    "L3R1 Kelas Umum": "/images/ruangan/l3r1-kelas-umum/cover.jpg",
                                    "L3R2 Kelas Umum": "/images/ruangan/l3r2-kelas-umum/cover.jpg",
                                    "L3R3 Kelas Umum": "/images/ruangan/l3r3-kelas-umum/cover.jpg",
                                    "L3R4 Kelas Umum": "/images/ruangan/l3r4-kelas-umum/cover.jpg",
                                    "L2R2 Lab Kom1 (Akutansi)": "/images/ruangan/l2r2-lab-kom1/cover.jpg",
                                    "L2R3 Ruang Kelas": "/images/ruangan/l2r3-ruang-kelas/cover.jpg",
                                    "L2R4 Kantor": "/images/ruangan/l2r4-kantor/cover.jpg",
                                    "L1R1 Mushola": "/images/ruangan/l1r1-mushola/cover.jpg",
                                    "L1R3 Perpustakaan": "/images/ruangan/l1r3-perpustakaan/cover.jpg",
                                    "L1R4 Lab 1 THP (Lab Analisis)": "/images/ruangan/l1r4-lab-1-thp/cover.jpg",
                                  };
                                  const coverSrc = CARD_COVERS[ruang.nama];
                                  if (!coverSrc) return null;
                                  return (
                                    <div className="mt-2 rounded-xl overflow-hidden border border-slate-200 aspect-video bg-slate-100">
                                      <img
                                        src={coverSrc}
                                        alt={ruang.nama}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                  );
                                })()}



                                <p className="text-xs text-slate-600 mt-1">



                                  Kapasitas: <strong className="text-slate-900 font-bold">{ruang.kursi} Kursi</strong> - {ruang.meja} Meja



                                </p>



                              </div>







                              {/* JIKA TERISI: TAMPILKAN INFO PEMINJAM RIIL */}



                              {isBooked && (



                                <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-300 text-[11px] space-y-1">



                                  <div className="font-extrabold text-slate-900 truncate">



                                    PIC: {bookedItem.nama} {bookedItem.nim ? `(${bookedItem.nim})` : ""}



                                  </div>



                                  <div className="text-[10px] text-slate-700 font-mono font-medium">



                                    Sesi: {bookedItem.jam}



                                  </div>



                                  {bookedItem.agenda && (



                                    <div className="text-[10px] text-slate-600 italic line-clamp-1">



                                      &ldquo;{bookedItem.agenda}&rdquo;



                                    </div>



                                  )}



                                </div>



                              )}







                              <div className="flex flex-wrap items-center gap-1.5 pt-1">



                                {hasProyektor && (



                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">



                                    Proyektor



                                  </span>



                                )}



                                {hasTV && (



                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">



                                    Smart TV



                                  </span>



                                )}



                                {hasWhiteboard && (



                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">



                                    Whiteboard



                                  </span>



                                )}



                              </div>







                              <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-600">



                                <span className="text-[10px] text-slate-500 block font-semibold">Verifikator:</span>



                                <div className="flex items-center gap-1.5 mt-0.5 min-w-0">



                                  <strong className="text-slate-950 text-xs truncate" title={displayedVerifikator}>



                                    {displayedVerifikator}



                                  </strong>



                                  {isAcc && (



                                    <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-950 border border-emerald-300 shrink-0">



                                      ACC



                                    </span>



                                  )}



                                </div>



                              </div>



                            </div>







                            <div className="space-y-2 pt-3">



                              <button



                                type="button"



                                onClick={() => setSelectedDetailRuang(ruang)}



                                className="w-full py-1.5 rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-100 text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"



                              >



                                <Eye className="size-3.5 text-amber-700" />



                                <span>Cek Detail Fasilitas</span>



                              </button>







                              {isBooked ? (



                                <button



                                  type="button"



                                  disabled



                                  className="w-full py-2.5 rounded-xl bg-slate-200 text-slate-500 font-bold text-xs cursor-not-allowed text-center flex items-center justify-center gap-1.5 border border-slate-300 select-none shadow-none"



                                >



                                  <Lock className="size-3.5 text-slate-400 shrink-0" />



                                  <span>Ruang Sudah Dibooking</span>



                                </button>



                              ) : !["l2r1 ruang dosen akuntansi", "l2r4 kantor", "l1r1 mushola", "l1r2 ruang administrasi"].includes(ruang.nama.toLowerCase().trim()) ? (



                                <button



                                  type="button"



                                  onClick={() => openAuthModal(ruang.nama)}



                                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer shadow-xs hover:shadow-md"



                                >



                                  <span>Pilih Ruang &amp; Ajukan Izin</span>



                                  <ArrowRight className="size-3.5" />



                                </button>



                              ) : null}



                            </div>



                          </div>
                          {idx === arr.length - 1 && ruang.gedung === "GEDUNG OREN" && (
                            <div className="col-span-full rounded-2xl border-2 border-amber-200 bg-white p-3 shadow-xs">
                              <p className="text-xs font-bold text-amber-800 mb-2">Denah Lantai 1 Gedung Oren</p>
                              <img
                                src="/images/ruangan/denah-l1-gedung-oren.jpg"
                                alt="Denah Lantai 1 Gedung Oren"
                                className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                              />
                            </div>
                          )}
                          </React.Fragment>



                        );



                      })}



                  </div>



                </div>



              )}



            </div>



          ) : (



            /* ========================================================================= */



            /* TAMPILAN 2: TABEL MATRIKS 3 SESI WAKTU REAL-TIME                          */



            /* ========================================================================= */



            <div className="overflow-x-auto rounded-2xl border-2 border-slate-200/90 bg-white shadow-sm">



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



                  {filteredRuangs.length === 0 ? (



                    <tr>



                      <td colSpan={4} className="p-12 text-center text-slate-500 font-medium">



                        <div className="flex flex-col items-center justify-center gap-2">



                          <AlertCircle className="size-8 text-slate-400" />



                          <span className="font-bold text-slate-700">Tidak ada ruangan yang cocok dengan filter atau pencarian.</span>



                          <button



                            type="button"



                            onClick={() => {



                              setActiveGedung("semua");



                              setActiveKategori("semua");



                              setSearchRuangQuery("");



                            }}



                            className="mt-2 text-xs font-bold text-blue-700 hover:underline"



                          >



                            Reset Semua Filter



                          </button>



                        </div>



                      </td>



                    </tr>



                  ) : (



                    filteredRuangs.map((r) => {



                      const slotPagi = getSlotStatus(r.nama, "pagi");



                      const slotSore = getSlotStatus(r.nama, "sore");



                      const slotMalam = getSlotStatus(r.nama, "malam");







                      const renderSlot = (slot: { type: string; title: string; pic: string; noTiket?: string; jam?: string }) => {



                        if (slot.type === "live") {



                          return (



                            <div className="p-3 rounded-xl bg-emerald-600 text-white border-2 border-emerald-400 font-heading shadow-xs">



                              <div className="text-xs font-black leading-snug line-clamp-1">{slot.title}</div>



                              <div className="text-[10px] text-emerald-100 font-bold mt-1 line-clamp-1">PIC: {slot.pic}</div>



                              {slot.jam && <div className="text-[10px] text-emerald-200 font-mono mt-0.5">{slot.jam}</div>}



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



                              <div className="text-[10px] text-amber-100 font-bold mt-1 line-clamp-1">PIC: {slot.pic}</div>



                              {slot.jam && <div className="text-[10px] text-amber-200 font-mono mt-0.5">{slot.jam}</div>}



                              <div className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded text-[9px] bg-amber-800 font-bold uppercase tracking-wider text-white">



                                <span className="size-1.5 rounded-sm bg-amber-300"></span>



                                <span>Terjadwal (Izin Sah)</span>



                              </div>



                            </div>



                          );



                        }



                        if (slot.type === "pending") {



                          return (



                            <div className="p-3 rounded-xl bg-yellow-50 text-yellow-950 font-heading shadow-xs border-2 border-yellow-400">



                              <div className="text-xs font-black leading-snug line-clamp-1 text-yellow-950">{slot.title}</div>



                              <div className="text-[10px] text-yellow-800 font-bold mt-1 line-clamp-1">Pemohon: {slot.pic}</div>



                              {slot.jam && <div className="text-[10px] text-yellow-700 font-mono mt-0.5">{slot.jam}</div>}



                              <div className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded text-[9px] bg-yellow-200 text-yellow-900 border border-yellow-400 font-bold uppercase tracking-wider">



                                <Clock className="size-2.5" />



                                <span>Menunggu Verifikasi</span>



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



                              + Ajukan Izin IzinLab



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



                    })



                  )}



                </tbody>



              </table>



            </div>



          )}



        </div>



      </section>







      {/* MODAL CEK DETAIL FASILITAS RUANGAN DARI RADAR */}



      {selectedDetailRuang && (



        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">



          <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border-2 border-slate-200 overflow-hidden">



            {/* Header Modal Detail Ruangan */}



            <div className="px-6 py-4.5 bg-blue-950 text-white flex items-center justify-between border-b border-blue-900">



              <div className="flex items-center gap-3">



                <div className="size-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">



                  <Building2 className="size-5 text-amber-400" />



                </div>



                <div>



                  <div className="flex items-center gap-2">



                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-400 text-slate-950">



                      {selectedDetailRuang.kategori.toUpperCase()}



                    </span>



                    <span className="text-xs font-semibold text-blue-200">



                      {selectedDetailRuang.gedung}



                    </span>



                  </div>



                  <h3 className="font-heading font-black text-base text-white">



                    {selectedDetailRuang.nama}



                  </h3>



                </div>



              </div>



              <button



                type="button"



                onClick={() => setSelectedDetailRuang(null)}



                className="size-8 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"



              >



                <X className="size-4" />



              </button>



            </div>







            {/* Status Okupansi Pada Tanggal Radar */}



            {(() => {



              const cleanDetailRoom = selectedDetailRuang.nama.toLowerCase().replace(/[\(\)]/g, "").trim();



              const occupiedItem = recentPermohonans.find((p) => {



                if (!p.tgl || p.tgl !== selectedDate) return false;



                if (p.status === "ditolak") return false;



                const pRuang = (p.ruang || "").toLowerCase().replace(/[\(\)]/g, "").trim();



                return pRuang === cleanDetailRoom || pRuang.includes(cleanDetailRoom) || cleanDetailRoom.includes(pRuang);



              });







              return (



                <div className={`px-6 py-3 border-b text-xs flex items-center justify-between ${



                  occupiedItem



                    ? "bg-amber-50 text-amber-950 border-amber-200"



                    : "bg-emerald-50 text-emerald-950 border-emerald-200"



                }`}>



                  <div className="flex items-center gap-2">



                    <Calendar className="size-4 shrink-0 text-slate-600" />



                    <span>



                      Status Tanggal <strong className="font-mono">{selectedDate}</strong>:



                    </span>



                  </div>



                  {occupiedItem ? (



                    <span className="px-2.5 py-1 rounded-lg bg-amber-200 font-bold text-amber-950 text-[11px] border border-amber-300">



                      Terisi ({occupiedItem.jam})



                    </span>



                  ) : (



                    <span className="px-2.5 py-1 rounded-lg bg-emerald-200 font-bold text-emerald-950 text-[11px] border border-emerald-300">



                      Tersedia untuk Pengajuan



                    </span>



                  )}



                </div>



              );



            })()}







            {/* Content Body Rincian Fasilitas Lengkap */}



            <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto text-slate-800">



              {/* MONITOR CCTV LIVE STREAM RUANGAN ATAU FOTO RUANGAN */}

              {selectedDetailRuang.cctv?.ada ? (

                <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-lg relative">

                  {/* CCTV Live Screen Viewport (16:9) */}

                  <div className="relative aspect-video w-full overflow-hidden bg-black">
                    <img
                      src={selectedDetailRuang.cctv?.streamUrl || `/api/cctv/stream?cam=${selectedDetailRuang.cctv?.port || "5542"}`}
                      alt={selectedDetailRuang.nama}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.currentTarget;
                        const port = selectedDetailRuang.cctv?.port || "5542";
                        if (!target.dataset.stage) {
                          target.dataset.stage = "snapshot";
                          target.src = `/api/cctv/snapshot?cam=${port}&t=${Date.now()}`;
                        } else {
                          target.style.display = "none";
                        }
                      }}
                    />

                    {/* Subtle Scanline Lines */}
                    <div 
                      className="absolute inset-0 pointer-events-none opacity-15"
                      style={{
                        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.4) 2px, rgba(0, 0, 0, 0.4) 4px)"
                      }}
                    />

                    {/* Top HUD: Camera Name & Live Timestamp */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-xs font-mono select-none z-10">
                      <div className="flex items-center gap-2 bg-black/80 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-slate-700/80 shadow-md">
                        <span className="size-2 rounded-full bg-red-500 animate-ping" />
                        <span className="font-bold text-white uppercase tracking-wider text-[11px]">
                          LIVE • {selectedDetailRuang.nama}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            const img = e.currentTarget.closest(".relative")?.querySelector("img");
                            if (img) {
                              const port = selectedDetailRuang.cctv?.port || "5542";
                              img.src = `/api/cctv/snapshot?cam=${port}&t=${Date.now()}`;
                            }
                          }}
                          className="px-2 py-0.5 rounded-md bg-black/80 hover:bg-black text-cyan-300 hover:text-white border border-slate-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors shadow-xs"
                          title="Segarkan Frame Kamera"
                        >
                          <RefreshCw className="size-3 text-cyan-400" />
                          <span>Segarkan</span>
                        </button>
                        <div className="bg-black/80 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-slate-700/80 text-emerald-400 font-bold text-[11px] shadow-md">
                          {mounted ? currentTime.toLocaleTimeString("id-ID") + " WIB" : "LIVE STREAM"}
                        </div>
                      </div>
                    </div>

                    {/* Bottom HUD: Model & Status */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-slate-300 select-none z-10">
                      <div className="bg-black/80 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-slate-700/80">
                        <span>HIKVISION NVR-116MH-C • RTSP PORT {selectedDetailRuang.cctv?.port || "5542"} (CH 102)</span>
                      </div>

                      <div className="flex items-center gap-1.5 bg-black/80 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-slate-700/80 text-emerald-400 font-bold">
                        <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>ONLINE 25 FPS</span>
                      </div>
                    </div>
                  </div>



                  {/* Sub-bar Penjelasan Resmi Ruang */}

                  <div className="px-4 py-2 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">

                    <div className="flex items-center gap-2 text-[11px]">

                      <Camera className="size-3.5 text-emerald-400" />

                      <span>Kamera Pengawas Fisik Real-Time (RTSP 36.64.78.211:{selectedDetailRuang.cctv?.port || "5542"}) • Terhubung Pos Satpam</span>

                    </div>

                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/70 border border-emerald-800 px-2 py-0.5 rounded">

                      TERVERIFIKASI AKTIF

                    </span>

                  </div>

                </div>

              ) : (

                /* Ruangan yang Belum Terpasang CCTV: Banner Antrean */

                <div className="space-y-3">

                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3 flex items-center justify-between text-xs text-slate-600">

                    <div className="flex items-center gap-2">

                      <VideoOff className="size-4 text-slate-400" />

                      <span>Kamera CCTV Ruangan: <strong>Dalam Antrean Sarpras</strong></span>

                    </div>

                    <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-200 text-slate-600">

                      Patroli Fisik Satpam

                    </span>

                  </div>

                </div>

              )}

              {(() => {
                const ROOM_PHOTOS: Record<string, string[]> = {
  "L3R1 Kelas Umum": [
    "/images/ruangan/l3r1-kelas-umum/1.jpg?v=2",
    "/images/ruangan/l3r1-kelas-umum/2.jpg?v=2",
    "/images/ruangan/l3r1-kelas-umum/3.jpg?v=2",
  ],
  "L2R2 Lab Kom1 (Akutansi)": [
    "/images/ruangan/l2r2-lab-kom1/1.jpg",
    "/images/ruangan/l2r2-lab-kom1/2.jpg",
    "/images/ruangan/l2r2-lab-kom1/3.jpg",
  ],
  "L1R1 Mushola": [
    "/images/ruangan/l1r1-mushola/1.jpg",
    "/images/ruangan/l1r1-mushola/2.jpg",
    "/images/ruangan/l1r1-mushola/3.jpg",
  ],
  "L1R4 Lab 1 THP (Lab Analisis)": [
    "/images/ruangan/l1r4-lab-1-thp/1.jpg",
    "/images/ruangan/l1r4-lab-1-thp/2.jpg",
    "/images/ruangan/l1r4-lab-1-thp/3.jpg",
  ],
  "L1R4 Ruang Hima / Laktasi": [
    "/images/ruangan/l1r4-ruang-hima/1.jpg",
    "/images/ruangan/l1r4-ruang-hima/2.jpg",
    "/images/ruangan/l1r4-ruang-hima/3.jpg",
  ],
                  "L3R2 Aula 2": [
                    "/images/ruangan/aula-barat-utama/1.jpg",
                    "/images/ruangan/aula-barat-utama/2.jpg",
                    "/images/ruangan/aula-barat-utama/3.jpg",
                  ],
                  "L3R1 Aula 1": [
                    "/images/ruangan/aula-timur-tefa/1.jpg",
                    "/images/ruangan/aula-timur-tefa/2.jpg",
                    "/images/ruangan/aula-timur-tefa/3.jpg",
                  ],
                  "L2R1 Ruang Dosen TI": [
                    "/images/ruangan/l2r1-ruang-dosen-ti/cover.jpg",
                    "/images/ruangan/l2r1-ruang-dosen-ti/1.jpg",
                    "/images/ruangan/l2r1-ruang-dosen-ti/2.jpg",
                    "/images/ruangan/l2r1-ruang-dosen-ti/3.jpg",
                  ],
                  "L2 R2 Lab AI": [
                    "/images/ruangan/l2-r2-lab-ai/1.jpg",
                    "/images/ruangan/l2-r2-lab-ai/2.jpg",
                    "/images/ruangan/l2-r2-lab-ai/3.jpg",
                  ],
                  "L2R4 Lab Mikrokontroller": [
                    "/images/ruangan/l2r4-lab-mikrokontroler/1.jpg",
                    "/images/ruangan/l2r4-lab-mikrokontroler/2.jpg",
                    "/images/ruangan/l2r4-lab-mikrokontroler/3.jpg",
                  ],
                  "L2R3 Lab Multimedia": [
                    "/images/ruangan/l2r3-lab-multimedia/1.jpg",
                    "/images/ruangan/l2r3-lab-multimedia/2.jpg",
                    "/images/ruangan/l2r3-lab-multimedia/3.jpg",
                  ],
                  "L1R1 Lab 3 THP (Lab Produksi)": [
                    "/images/ruangan/l1r1-lab-3-thp/1.jpg",
                    "/images/ruangan/l1r1-lab-3-thp/2.jpg",
                    "/images/ruangan/l1r1-lab-3-thp/3.jpg",
                  ],
                  "L1R2 Lab 2 THP (Lab Pengembangan)": [
                    "/images/ruangan/l1r2-lab-2-thp/1.jpg",
                    "/images/ruangan/l1r2-lab-2-thp/2.jpg",
                    "/images/ruangan/l1r2-lab-2-thp/3.jpg",
                  ],
                  "L1R3 Ruang Meeting / Pertemuan": [
                    "/images/ruangan/l1r3-ruang-meeting/1.jpg",
                    "/images/ruangan/l1r3-ruang-meeting/2.jpg",
                    "/images/ruangan/l1r3-ruang-meeting/3.jpg",
                  ],
                  "L1R4 Lab 1 THP (Lab Analisis)": [
                    "/images/ruangan/l1r4-lab-1-thp/1.jpg",
                    "/images/ruangan/l1r4-lab-1-thp/2.jpg",
                    "/images/ruangan/l1r4-lab-1-thp/3.jpg",
                  ],
                  "L2R3 Ruang Kelas": [
                    "/images/ruangan/l2r3-ruang-kelas/1.jpg",
                    "/images/ruangan/l2r3-ruang-kelas/2.jpg",
                    "/images/ruangan/l2r3-ruang-kelas/3.jpg",
                  ],
                  
                  "L3R2 Kelas Umum": [
                    "/images/ruangan/l3r2-kelas-umum/1.jpg",
                    "/images/ruangan/l3r2-kelas-umum/2.jpg",
                    "/images/ruangan/l3r2-kelas-umum/3.jpg",
                  ],
                  "L3R3 Kelas Umum": [
                    "/images/ruangan/l3r3-kelas-umum/1.jpg",
                    "/images/ruangan/l3r3-kelas-umum/2.jpg",
                    "/images/ruangan/l3r3-kelas-umum/3.jpg",
                  ],
                  "L3R4 Kelas Umum": [
                    "/images/ruangan/l3r4-kelas-umum/1.jpg",
                    "/images/ruangan/l3r4-kelas-umum/2.jpg",
                    "/images/ruangan/l3r4-kelas-umum/3.jpg",
                  ],
                };
                const photos = ROOM_PHOTOS[selectedDetailRuang.nama];
                if (!photos || photos.length === 0) return null;
                const currentIdx = detailPhotoIndex % photos.length;
                return (
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                      <span>Dokumentasi Ruangan ({photos.length} Foto)</span>
                    </div>
                    <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-200/80 border border-slate-200">
                      <img
                        src={photos[currentIdx]}
                        alt={`${selectedDetailRuang.nama} - Foto ${currentIdx + 1}`}
                        className="w-full h-full object-contain"
                      />
                      <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-slate-900/75 text-white text-[11px] font-bold">
                        {currentIdx + 1} / {photos.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDetailPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length)}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 size-8 rounded-full bg-white/90 text-slate-800 shadow-md flex items-center justify-center hover:scale-105 transition-transform cursor-pointer font-bold"
                        aria-label="Foto sebelumnya"
                      >
                        &lsaquo;
                      </button>
                      <button
                        type="button"
                        onClick={() => setDetailPhotoIndex((prev) => (prev + 1) % photos.length)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 size-8 rounded-full bg-white/90 text-slate-800 shadow-md flex items-center justify-center hover:scale-105 transition-transform cursor-pointer font-bold"
                        aria-label="Foto berikutnya"
                      >
                        &rsaquo;
                      </button>
                    </div>
                    <div className="flex items-center justify-center gap-1.5 pt-0.5">
                      {photos.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setDetailPhotoIndex(idx)}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            idx === currentIdx
                              ? "w-4 bg-blue-700"
                              : "w-2 bg-slate-300"
                          }`}
                          aria-label={`Pilih foto ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                );
              })()}



              {/* Kapasitas */}



              <div className="grid grid-cols-2 gap-3">



                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">



                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">



                    Kapasitas Duduk



                  </span>



                  <div className="text-base font-heading font-black text-blue-950">



                    {selectedDetailRuang.kursi} Kursi Kuliah



                  </div>



                </div>



                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">



                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">



                    Meja Praktikum / Belajar



                  </span>



                  <div className="text-base font-heading font-black text-blue-950">



                    {selectedDetailRuang.meja} Unit Meja



                  </div>



                </div>



              </div>







              {/* Rincian Fasilitas Bawaan Standar */}



              <div className="space-y-2.5">



                <h4 className="text-xs font-heading font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">



                  <ShieldCheck className="size-4 text-blue-700" />



                  <span>Kelengkapan Fasilitas Ruangan Standar</span>



                </h4>



                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">



                  <div className="p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">



                    <span>Proyektor &amp; Layar Lebar</span>



                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-950 border border-emerald-300">



                      Tersedia



                    </span>



                  </div>



                  <div className="p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">



                    <span>LCD TV / Smart Display</span>



                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${



                      (selectedDetailRuang.tv ?? selectedDetailRuang.fasilitas?.some((f) => f.toLowerCase().includes("tv")))



                        ? "bg-emerald-100 text-emerald-950 border border-emerald-300"



                        : "bg-slate-100 text-slate-500 border border-slate-200"



                    }`}>



                      {(selectedDetailRuang.tv ?? selectedDetailRuang.fasilitas?.some((f) => f.toLowerCase().includes("tv"))) ? "Tersedia" : "Tidak Ada"}



                    </span>



                  </div>



                  <div className="p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">



                    <span>Papan Tulis &amp; Whiteboard</span>



                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-950 border border-emerald-300">



                      Tersedia



                    </span>



                  </div>



                  <div className="p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">



                    <span>AC &amp; Sirkulasi Udara</span>



                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-950 border border-emerald-300">



                      Tersedia



                    </span>



                  </div>



                  <div className="p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">



                    <span>Koneksi Wi-Fi UNS SSO</span>



                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-950 border border-emerald-300">



                      Aktif Penuh



                    </span>



                  </div>



                  <div className="p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">



                    <span>Kelistrikan Stopkontak Meja</span>



                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-950 border border-emerald-300">



                      Terstandar



                    </span>



                  </div>



                </div>



              </div>







              {/* Dosen Verifikator Ruangan */}



              <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200">



                <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-950 block mb-1">



                  Verifikator Resmi Ruangan:



                </span>



                <div className="text-xs font-bold text-slate-950">



                  {selectedDetailRuang.verifikator}



                </div>



                <div className="text-[11px] text-slate-600 mt-0.5">



                  Persetujuan izin penggunaan ruangan ini wajib melalui verifikasi pembimbing terkait sebelum diteruskan ke Satpam.



                </div>



              </div>



            </div>







            {/* Footer Modal */}



            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">



              <button



                type="button"



                onClick={() => setSelectedDetailRuang(null)}



                className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-200/60 transition-colors cursor-pointer"



              >



                Tutup



              </button>



              <button



                type="button"



                onClick={() => {



                  const rNama = selectedDetailRuang.nama;



                  setSelectedDetailRuang(null);



                  openAuthModal(rNama);



                }}



                className="px-4 py-2 rounded-xl bg-blue-950 hover:bg-blue-900 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md"



              >



                <span>Ajukan Izin Ruang Ini</span>



                <ArrowRight className="size-3.5" />



              </button>



            </div>



          </div>



        </div>



      )}







      {/* 9. FOOTER INSTITUSI RESMI */}



      <footer className="bg-slate-950 text-white py-16 border-t border-slate-800">



        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">



          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">



            {/* BRANDING DUAL LOGO: UNS & IZINLAB */}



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



                  src={portalSettings?.logo_url || "/images/izinlab_logo_i.png"}



                  alt="Logo IzinLab PASS"



                  className="h-12 w-12 rounded-xl object-contain shrink-0 bg-white/10 p-1 border border-cyan-500/30 shadow-xs"



                />



                <div>



                  <span className="text-base font-black text-white block font-heading leading-tight">



                    UNIVERSITAS SEBELAS MARET



                  </span>



                  <span className="text-xs font-bold text-cyan-400 block mt-0.5">



                    IzinLab PASS &bull; {portalSettings?.subjudul_portal || "Kampus Caruban Madiun"}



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







            {/* PINTASAN IZINLAB */}



            <div className="md:col-span-2 space-y-3 text-xs">



              <span className="font-bold text-white uppercase tracking-wider block font-heading">Pintasan IzinLab</span>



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







            {/* PORTAL TERKAIT KAMPUS MADIUN (RESMI & AKTIF) */}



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







          <div className="mt-12 pt-8 border-t border-slate-900 flex flex-wrap justify-between items-center gap-4 text-xs text-slate-500">



            <span>{portalSettings?.copyright_text || "© 2026 Universitas Sebelas Maret (UNS) Kampus Madiun. Hak Cipta Dilindungi."}</span>



            <span className="text-cyan-400 font-semibold">{portalSettings?.nama_portal || "IzinLab UNS"} &bull; Smart Pass &amp; Lab Access Portal</span>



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



                Data real-time dari database MySQL IzinLab UNS.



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



