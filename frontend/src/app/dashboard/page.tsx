"use client";







import React, { useState, useEffect, Suspense } from "react";



import Image from "next/image";



import Link from "next/link";



import { useSearchParams, useRouter } from "next/navigation";



import Sidebar from "@/components/dashboard/Sidebar";



import Header from "@/components/dashboard/Header";



import Footer from "@/components/dashboard/Footer";



import SuperAdminPengaturan from "@/components/dashboard/SuperAdminPengaturan";



import SuperAdminUsers from "@/components/dashboard/SuperAdminUsers";



import SuperAdminRoles from "@/components/dashboard/SuperAdminRoles";



import SuperAdminMasterData from "@/components/dashboard/SuperAdminMasterData";



import CookieBanner from "@/components/dashboard/CookieBanner";



import {



  Role,



  ActiveMenu,



  JenisIzin,



  AnggotaMahasiswa,



  UserSettings,



} from "@/components/dashboard/types";



import {
  XCircle,



  CheckCircle2,



  X,



  Clock,



  Laptop,



  Building2,



  AlertCircle,



  Users,



  Trash2,



  Plus,



  Send,



  CheckCheck,



  FileText,



  UserCheck,



  Bell,



  Shield,



  ScanLine,



  DoorOpen,



  MessageSquare,



  Printer,



  ChevronRight,



  ChevronDown,



  Search,



  Filter,



  Eye,



  Check,



  AlertTriangle,



  FileCheck,



  Cpu,



  ShieldCheck,



  Share2,



  Phone,



  Settings2,



  LayoutDashboard,



  ArrowUpRight,



  GraduationCap,



  QrCode,



  ShieldAlert,



  ArrowRight,



  ArrowLeft,



  Barcode,



  PenTool,



  Undo2,



  Calendar,



  Info,



  Layers,



  Mail,



  Loader2,



  Lock,



  Video,



  VideoOff,



  Camera,



  Copy,
  RefreshCw,
} from "lucide-react";







// 15 DATA RUANG NYATA SESUAI DATABASE RUANGKU UNS MADIUN



interface MasterRuang {



  id: number;



  gedung: "GEDUNG BIRU" | "GEDUNG OREN";



  nama: string;



  kursi: number;



  meja: number;



  papanTulis: boolean;



  proyektor: boolean;



  tv: boolean;



  kategori: "lab" | "ruang" | "aula";



  verifikatorDefault: string;



  image?: string;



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







const DASHBOARD_CCTV_MAP: Record<string, {
  ada: boolean;
  port?: number | string;
  ip?: string;
  ipLan?: string;
  rtspUrl?: string;
  streamUrl?: string;
  snapshotUrl?: string;
  channel?: string;
  nvrModel?: string;
  lokasiDetail?: string;
}> = {
  "l2r4 lab mikrokontroller": {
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
  "l2r3 lab multimedia": {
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
  "l1r2 lab 2 thp (lab pengembangan)": {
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
  "l3r1 kelas umum": {
    ada: true,
    port: 55423,
    ip: "36.64.78.211",
    ipLan: "172.16.6.27",
    rtspUrl: "rtsp://admin:bismillah9x@36.64.78.211:55423/Streaming/Channels/102",
    streamUrl: "/api/cctv/stream?cam=55423",
    snapshotUrl: "/api/cctv/snapshot?cam=55423",
    channel: "Ch 102 (Sub-Stream)",
    nvrModel: "Hikvision NVR-116MH-C",
    lokasiDetail: "Lantai 3 Ruang 1 Gedung 1",
  },
  "l3r2 kelas umum": {
    ada: true,
    port: 55424,
    ip: "36.64.78.211",
    ipLan: "172.16.6.25",
    rtspUrl: "rtsp://admin:bismillah9x@36.64.78.211:55424/Streaming/Channels/102",
    streamUrl: "/api/cctv/stream?cam=55424",
    snapshotUrl: "/api/cctv/snapshot?cam=55424",
    channel: "Ch 102 (Sub-Stream)",
    nvrModel: "Hikvision NVR-116MH-C",
    lokasiDetail: "Lantai 3 Ruang 2 Gedung 1",
  },
  "l3r3 kelas umum": {
    ada: true,
    port: 55427,
    ip: "36.64.78.211",
    ipLan: "172.16.6.24",
    rtspUrl: "rtsp://admin:bismillah9x@36.64.78.211:55427/Streaming/Channels/102",
    streamUrl: "/api/cctv/stream?cam=55427",
    snapshotUrl: "/api/cctv/snapshot?cam=55427",
    channel: "Ch 102 (Sub-Stream)",
    nvrModel: "Hikvision NVR-116MH-C",
    lokasiDetail: "Lantai 3 Ruang 3 Gedung 1",
  },
  "l3r4 kelas umum": {
    ada: true,
    port: 55426,
    ip: "36.64.78.211",
    ipLan: "172.16.6.21",
    rtspUrl: "rtsp://admin:bismillah9x@36.64.78.211:55426/Streaming/Channels/102",
    streamUrl: "/api/cctv/stream?cam=55426",
    snapshotUrl: "/api/cctv/snapshot?cam=55426",
    channel: "Ch 102 (Sub-Stream)",
    nvrModel: "Hikvision NVR-116MH-C",
    lokasiDetail: "Lantai 3 Ruang 4 Gedung 1",
  },
  "l1r1 lab 3 thp (lab produksi)": {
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
  "teras lantai 2": {
    ada: true,
    port: 5546,
    ip: "36.64.78.211",
    ipLan: "172.16.6.14",
    rtspUrl: "rtsp://admin:bismillah9x@36.64.78.211:5546/Streaming/Channels/102",
    streamUrl: "/api/cctv/stream?cam=5546",
    snapshotUrl: "/api/cctv/snapshot?cam=5546",
    channel: "Ch 102 (Sub-Stream)",
    nvrModel: "Hikvision NVR-116MH-C",
    lokasiDetail: "Teras Lantai 2 Gedung Biru - Selasar Terbuka",
  },
  "l1r4 lab 1 thp (lab analisis)": {
        ada: true,
        port: 55414,
        ip: "36.64.78.211",
        ipLan: "172.16.6.4",
        rtspUrl: "rtsp://admin:bismillah9x@36.64.78.211:55414/Streaming/Channels/102",
        streamUrl: "/api/cctv/stream?cam=55414",
        snapshotUrl: "/api/cctv/snapshot?cam=55414",
        channel: "Ch 102 (Sub-Stream)",
        nvrModel: "Hikvision NVR-116MH-C",
        lokasiDetail: "Lab. THP 1 Gedung 1 (L1R4)"
      },
      "l2r3 ruang kelas": {
        ada: true,
        port: 55421,
        ip: "36.64.78.211",
        ipLan: "172.16.6.22",
        rtspUrl: "rtsp://admin:bismillah9x@36.64.78.211:55421/Streaming/Channels/102",
        streamUrl: "/api/cctv/stream?cam=55421",
        snapshotUrl: "/api/cctv/snapshot?cam=55421",
        channel: "Ch 102 (Sub-Stream)",
        nvrModel: "Hikvision NVR-116MH-C",
        lokasiDetail: "Lantai 2 Ruang 3 Gedung 1 (L2R3)"
      },
      "belakang gedung biru": {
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
};

const MASTER_RUANG_DATA: MasterRuang[] = [
  { id: 1, gedung: "GEDUNG BIRU", nama: "Kelas Aula A", kursi: 40, meja: 20, papanTulis: false, proyektor: true, tv: true, kategori: "ruang", verifikatorDefault: "Dosen Pembimbing HIMA", image: "/images/aula_kampus.jpg", cctv: { ada: false, lokasiDetail: "Gedung Biru Lantai 1 (Dalam Antrean Sarpras)" } },
  { id: 2, gedung: "GEDUNG BIRU", nama: "Kelas Aula C", kursi: 40, meja: 20, papanTulis: false, proyektor: true, tv: true, kategori: "ruang", verifikatorDefault: "Dosen Pembimbing HIMA", image: "/images/aula_kampus.jpg", cctv: { ada: false, lokasiDetail: "Gedung Biru Lantai 2 (Dalam Antrean Sarpras)" } },
  { id: 3, gedung: "GEDUNG BIRU", nama: "Kelas Aula D", kursi: 40, meja: 20, papanTulis: false, proyektor: true, tv: true, kategori: "ruang", verifikatorDefault: "Dosen Pembimbing HIMA", image: "/images/aula_kampus.jpg", cctv: { ada: false, lokasiDetail: "Gedung Biru Lantai 2 (Dalam Antrean Sarpras)" } },
  { id: 4, gedung: "GEDUNG OREN", nama: "L1R4(LAB THP 2)", kursi: 30, meja: 30, papanTulis: true, proyektor: true, tv: false, kategori: "lab", verifikatorDefault: "Dosen Pembimbing Akademik / Matkul", image: "/images/uns_lab_campus.jpg", cctv: DASHBOARD_CCTV_MAP["l1r4(lab thp 2)"] },
  { id: 5, gedung: "GEDUNG OREN", nama: "L3R3", kursi: 30, meja: 30, papanTulis: true, proyektor: true, tv: false, kategori: "ruang", verifikatorDefault: "Dosen Pembimbing HIMA", image: "/images/aula_kampus.jpg", cctv: { ada: false, lokasiDetail: "Gedung Oren Lantai 3 (Dalam Antrean Sarpras)" } },
  { id: 6, gedung: "GEDUNG OREN", nama: "L3R4", kursi: 30, meja: 30, papanTulis: true, proyektor: true, tv: false, kategori: "ruang", verifikatorDefault: "Dosen Pembimbing HIMA", image: "/images/aula_kampus.jpg", cctv: { ada: false, lokasiDetail: "Gedung Oren Lantai 3 (Dalam Antrean Sarpras)" } },
  { id: 7, gedung: "GEDUNG OREN", nama: "Lab 3 THP", kursi: 30, meja: 30, papanTulis: true, proyektor: true, tv: false, kategori: "lab", verifikatorDefault: "Dosen Pembimbing Akademik / Matkul", image: "/images/uns_lab_campus.jpg", cctv: DASHBOARD_CCTV_MAP["lab 3 thp"] },
  { id: 8, gedung: "GEDUNG BIRU", nama: "Lab AI", kursi: 30, meja: 30, papanTulis: true, proyektor: true, tv: false, kategori: "lab", verifikatorDefault: "Dosen Pembimbing Akademik / Matkul", image: "/images/lab_ai.jpg", cctv: { ada: false, lokasiDetail: "Gedung Biru Lantai 2 (Dalam Antrean Sarpras)" } },
  { id: 9, gedung: "GEDUNG OREN", nama: "Lab Komputer 1 (L2R2)", kursi: 30, meja: 30, papanTulis: true, proyektor: true, tv: false, kategori: "lab", verifikatorDefault: "Dosen Pembimbing Akademik / Matkul", image: "/images/lab_komputer.jpg", cctv: { ada: false, lokasiDetail: "Gedung Oren Lantai 2 (Dalam Antrean Sarpras)" } },
  { id: 10, gedung: "GEDUNG BIRU", nama: "Lab Mikrokontroller", kursi: 30, meja: 30, papanTulis: false, proyektor: true, tv: true, kategori: "lab", verifikatorDefault: "Dosen Pembimbing Akademik / Matkul", image: "/images/lab_robotika.jpg", cctv: DASHBOARD_CCTV_MAP["lab mikrokontroller"] },
  { id: 11, gedung: "GEDUNG BIRU", nama: "Lab Multimedia", kursi: 30, meja: 30, papanTulis: true, proyektor: true, tv: false, kategori: "lab", verifikatorDefault: "Dosen Pembimbing Akademik / Matkul", image: "/images/lab_komputer.jpg", cctv: { ada: false, lokasiDetail: "Gedung Biru Lantai 2 (Dalam Antrean Sarpras)" } },
  { id: 12, gedung: "GEDUNG OREN", nama: "Ruang Kelas (L3R1)", kursi: 30, meja: 30, papanTulis: true, proyektor: true, tv: false, kategori: "ruang", verifikatorDefault: "Dosen Pembimbing HIMA", image: "/images/aula_kampus.jpg", cctv: { ada: false, lokasiDetail: "Gedung Oren Lantai 3 (Dalam Antrean Sarpras)" } },
  { id: 13, gedung: "GEDUNG OREN", nama: "Ruang Kelas III (L3R2)", kursi: 30, meja: 30, papanTulis: true, proyektor: true, tv: false, kategori: "ruang", verifikatorDefault: "Dosen Pembimbing HIMA", image: "/images/aula_kampus.jpg", cctv: { ada: false, lokasiDetail: "Gedung Oren Lantai 3 (Dalam Antrean Sarpras)" } },
  { id: 14, gedung: "GEDUNG BIRU", nama: "RUANG LAB 1", kursi: 30, meja: 30, papanTulis: true, proyektor: true, tv: false, kategori: "lab", verifikatorDefault: "Dosen Pembimbing Akademik / Matkul", image: "/images/lab_komputer.jpg", cctv: DASHBOARD_CCTV_MAP["ruang lab 1"] },
  { id: 15, gedung: "GEDUNG BIRU", nama: "Ruang Pertemuan Lantai 1", kursi: 40, meja: 20, papanTulis: false, proyektor: true, tv: true, kategori: "aula", verifikatorDefault: "Dosen Pembimbing HIMA", image: "/images/aula_kampus.jpg", cctv: { ada: false, lokasiDetail: "Gedung Biru Lantai 1 (Dalam Antrean Sarpras)" } },
  { id: 16, gedung: "GEDUNG BIRU", nama: "Teras Lantai 2", kursi: 25, meja: 15, papanTulis: false, proyektor: false, tv: false, kategori: "ruang", verifikatorDefault: "Dosen Pembimbing HIMA", image: "/images/aula_kampus.jpg", cctv: DASHBOARD_CCTV_MAP["teras lantai 2"] },
  { id: 17, gedung: "GEDUNG BIRU", nama: "Belakang Gedung Biru", kursi: 20, meja: 10, papanTulis: false, proyektor: false, tv: false, kategori: "ruang", verifikatorDefault: "Dosen Pembimbing HIMA", image: "/images/aula_kampus.jpg", cctv: DASHBOARD_CCTV_MAP["belakang gedung biru"] },
];







interface DosenVerifikator {



  nip: string;



  nama: string;



  jabatan: string;



  noWa: string;



  role?: string;



}







const DAFTAR_DOSEN: DosenVerifikator[] = [



  {



    nip: "1991091420200801",



    nama: "Darmawan Lahru Riatma, S.Kom., M.MT.",



    jabatan: "Dosen Pembimbing TA & Riset Kalab",



    noWa: "085648918953",



    role: "dosen_pembimbing",



  },



  {



    nip: "DOSEN-27",



    nama: "Test User",



    jabatan: "Dosen Pembimbing TA & Riset Kalab",



    noWa: "085231287023",



    role: "dosen_pembimbing",



  },



  {



    nip: "198905282024062001",



    nama: "Rifa Khoirunisa, M.Kom",



    jabatan: "Dosen Pembina HIMA & Ormawa Kampus Madiun",



    noWa: "085729894321",



    role: "pembina_hima",



  },



  {



    nip: "1993121820210701",



    nama: "Prakoso Adi, S.TP., M.Sc.",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "08995777494",



    role: "dosen_pengajar",



  },



  {



    nip: "1977090720210701",



    nama: "Fitriyah Zulfa, S.KM., M.Si.",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "081233927308",



    role: "dosen_pengajar",



  },



  {



    nip: "1995101420210701",



    nama: "Rizka Mulyani, S.Pt., M.Sc.",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "081377654329",



    role: "dosen_pengajar",



  },



  {



    nip: "1995020220210701",



    nama: "Dininurilmi Putri Suleman, S.TP., M.TP., M.Sc.",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "081938383549",



    role: "dosen_pengajar",



  },



  {



    nip: "1995020420200801",



    nama: "Yenny Febriana Ramadhan Abdi, S.Si., M.Si.",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "0895378033823",



    role: "dosen_pengajar",



  },



  {



    nip: "1989051920200801",



    nama: "Alfi Nur Rochmah, S.TP., M.Sc.",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "085725120133",



    role: "dosen_pengajar",



  },



  {



    nip: "199004272024061003",



    nama: "Ahmad Faisal Sani, S.Kom., M.Kom.",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "081393400030",



    role: "dosen_pengajar",



  },



  {



    nip: "1993010520210701",



    nama: "Trisna Ari Roshinta, S.ST.,M.T",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "085649169959",



    role: "dosen_pengajar",



  },



  {



    nip: "1992092420200901",



    nama: "Nur Azizul Haqimi, S.Kom., M.Cs.",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "082137092020",



    role: "dosen_pengajar",



  },



  {



    nip: "1994062420210701",



    nama: "Yusuf Fadlila Rachman, S. Kom., M. Kom.",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "085712963045",



    role: "dosen_pengajar",



  },



  {



    nip: "1987052520200801",



    nama: "Masbahah, S.Pd., M.Pd.",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "085646773344",



    role: "dosen_pengajar",



  },



  {



    nip: "1991040520200801",



    nama: "Ianrita Aprilia Pratama Putri, S.Pd.",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "081335358113",



    role: "dosen_pengajar",



  },



  {



    nip: "DOSEN-30",



    nama: "koordinator",



    jabatan: "Dosen Pengajar / Koordinator",



    noWa: "085648918953",



    role: "dosen_pengajar",



  },



  {



    nip: "DOSEN-32",



    nama: "Ayu Intan Sari (Dosen Kewirausahaan)",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "081234567895",



    role: "dosen_pengajar",



  },



  {



    nip: "DOSEN-33",



    nama: "Bayu Seto, S.E., M.Acc",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "085253666331",



    role: "dosen_pengajar",



  },



  {



    nip: "DOSEN-34",



    nama: "Choiroel Anam (Dosen PAI)",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "081234567890",



    role: "dosen_pengajar",



  },



  {



    nip: "DOSEN-35",



    nama: "Denty Arista, S.E., M.S.A",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "085865387940",



    role: "dosen_pengajar",



  },



  {



    nip: "DOSEN-36",



    nama: "Dini Nadhilah",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "08123456789",



    role: "dosen_pengajar",



  },



  {



    nip: "DOSEN-37",



    nama: "Emy Dwi Nursulistyo, S.Pd., M.Ak",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "087710589590",



    role: "dosen_pengajar",



  },



  {



    nip: "DOSEN-38",



    nama: "Fadhil Purnama A (Dosen Pancasila)",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "081234567896",



    role: "dosen_pengajar",



  },



  {



    nip: "DOSEN-40",



    nama: "Galuh Tiaramurti, M.Ak.",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "081357626188",



    role: "dosen_pengajar",



  },



  {



    nip: "DOSEN-41",



    nama: "Gayatri Dyah (Dosen Pancasila)",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "081234567891",



    role: "dosen_pengajar",



  },



  {



    nip: "DOSEN-42",



    nama: "Kennia Wikanditha",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "08123456789",



    role: "dosen_pengajar",



  },



  {



    nip: "DOSEN-43",



    nama: "Labbaika Dwi Ayu Rahmawati, S.E., M.Ak.",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "08984860798",



    role: "dosen_pengajar",



  },



  {



    nip: "DOSEN-44",



    nama: "Prajwalita Rukmakharisma Rizki",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "08123456789",



    role: "dosen_pengajar",



  },



  {



    nip: "DOSEN-46",



    nama: "Zaim Arif Eko Saputra, S.E., M.Acc",



    jabatan: "Dosen Pengajar / Verifikator",



    noWa: "081226818875",



    role: "dosen_pengajar",



  },



];







interface Permohonan {



  id: string;



  noTiket: string;



  jenisIzin: JenisIzin;



  nim: string;



  nama: string;



  prodi: string;



  noWa: string;



  namaHima?: string;



  jabatanOrmawa?: string;



  ruang: string;



  gedung: string;



  kategori: "lab" | "ruang" | "aula";



  tgl: string;



  jam: string;



  agenda: string;



  peserta: number;



  anggotaLain?: AnggotaMahasiswa[];



  dosenPembimbing: string;



  dosenNip?: string;



  verifikator: string;



  status: "menunggu" | "disetujui" | "ditolak" | "checkin" | "selesai";



  waktuValidasi?: string;



  catatanVerifikator?: string;



  notifWaTerkirim?: boolean;



  fasilitasTambahan?: string[];



  catatanFasilitas?: string;



  alasanPenolakan?: string;



  ttdVerifikator?: string;



  barcodeValidasi?: string;



}







const INITIAL_PERMOHONAN: Permohonan[] = [];







interface WaBroadcastItem {



  id: string;



  waktu: string;



  tujuan: string;



  pengirim: string;



  noTiket: string;



  pesan: string;



  status: "TERKIRIM" | "PENDING";



}







const INITIAL_WA_LOGS: WaBroadcastItem[] = [];







function AkseskuLogo({ className = "w-8 h-8" }: { className?: string }) {



  return (



    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>



      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">



        <defs>



          <linearGradient id="akseskuGradDash" x1="0%" y1="0%" x2="100%" y2="100%">



            <stop offset="0%" stopColor="#0F3B82" />



            <stop offset="60%" stopColor="#0284C7" />



            <stop offset="100%" stopColor="#092540" />



          </linearGradient>



          <linearGradient id="goldGradDash" x1="0%" y1="0%" x2="100%" y2="100%">



            <stop offset="0%" stopColor="#F59E0B" />



            <stop offset="100%" stopColor="#D97706" />



          </linearGradient>



        </defs>



        <polygon points="50,4 92,26 92,74 50,96 8,74 8,26" fill="url(#akseskuGradDash)" rx="10" />



        <polygon points="50,11 85,29 85,71 50,89 15,71 15,29" stroke="#38BDF8" strokeWidth="2" strokeOpacity="0.35" fill="none" />



        <path d="M50 20 L27 68 L39 68 L44 56 L56 56 L61 68 L73 68 Z" fill="#FFFFFF" />



        <path d="M50 33 L45 48 L55 48 Z" fill="#0F3B82" />



        <circle cx="50" cy="74" r="6" fill="url(#goldGradDash)" />



        <circle cx="50" cy="74" r="9" stroke="#FDE047" strokeWidth="1.5" strokeDasharray="3 3" />



      </svg>



    </div>



  );



}







function RuangkuDashboardContent() {



  const searchParams = useSearchParams();



  const router = useRouter();







  const roleParam = (searchParams.get("role") as Role) || "mahasiswa";



  const userParam = searchParams.get("user") || "";



  const nimParam = searchParams.get("nim") || "";



  const emailParam = searchParams.get("email") || "";







  const [currentRole, setCurrentRole] = useState<Role>(roleParam);



  const [activeMenu, setActiveMenu] = useState<ActiveMenu>("dashboard");



  const [sidebarOpen, setSidebarOpen] = useState(false);



  const [darkMode, setDarkMode] = useState<boolean>(false);



  const [currentTime, setCurrentTime] = useState("");







  useEffect(() => {



    if (typeof window !== "undefined") {



      setSidebarOpen(window.innerWidth >= 1024);



    }



  }, []);







  // Profil Mahasiswa Terverifikasi (Sinkron MySQL unsmadiun_id_03 & Sesi Login)



  const [studentProfile, setStudentProfile] = useState<{



    id?: number;



    nama: string;



    nim: string;



    email: string;



    prodi: string;



    no_wa: string;



  }>({



    nama: userParam || "",



    nim: nimParam || "",



    email: emailParam || "",



    prodi: "D3 Teknik Informatika",



    no_wa: "",



  });



  const [profileModalOpen, setProfileModalOpen] = useState(false);



  const [isSavingProfile, setIsSavingProfile] = useState(false);







  // Restorasi Sesi Persisten Pengguna (localStorage & cookie)



  useEffect(() => {



    try {



      const saved = localStorage.getItem("mahalab_session");



      if (saved) {



        const sess = JSON.parse(saved);



        if (sess && (sess.name || sess.nama || sess.email)) {



          if (!userParam && sess.role) {



            setCurrentRole(sess.role as Role);



          }



          setStudentProfile((prev) => ({



            ...prev,



            nama: prev.nama || sess.name || sess.nama || "",



            nim: prev.nim || sess.nim || "",



            email: prev.email || sess.email || "",



            prodi: sess.prodi || prev.prodi || "D3 Teknik Informatika",



            no_wa: prev.no_wa || sess.noWa || sess.no_wa || "",



          }));



        }



      } else if (userParam) {



        const newSession = {



          role: roleParam,



          name: userParam,



          nim: nimParam,



          email: emailParam,



          prodi: "D3 Teknik Informatika",



          loggedAt: Date.now(),



        };



        localStorage.setItem("mahalab_session", JSON.stringify(newSession));



      }



    } catch (e) {



      console.warn("Restorasi sesi notice:", e);



    }



  }, [userParam, roleParam, nimParam, emailParam]);







  const handleLogout = async () => {



    try {



      localStorage.removeItem("mahalab_session");



      await fetch("/api/auth/session", { method: "DELETE" });



    } catch {}



    router.push("/login");



  };







  const [userSettings, setUserSettings] = useState<UserSettings>({



    darkMode: false,



    soundAlerts: true,



    autoRefreshRadar: true,



    waNotifications: true,



    nomorWa: "",



    prodi: "",



  });







  // 6 Program Studi Resmi UNS Kampus Madiun (Sinkron MySQL)



  const [prodiList, setProdiList] = useState<string[]>([



    "D3 AKUNTANSI",



    "D3 Teknik Informatika",



    "D4 KESELAMATAN DAN KESEHATAN KERJA",



    "D4 TEKNOLOGI INFORMASI DAN KECERDASAN ARTIFISIAL",



    "D4 TEKNOLOGI REKAYASA PANGAN",



    "UNIVERSITAS SEBELAS MARET KAMPUS MADIUN",



  ]);







  useEffect(() => {



    const updateClock = () => {



      const now = new Date();



      setCurrentTime(now.toLocaleTimeString("id-ID").replace(/:/g, ".") + " WIB");



    };



    updateClock();



    const timer = setInterval(updateClock, 1000);



    return () => clearInterval(timer);



  }, []);







  useEffect(() => {



    const savedTheme = localStorage.getItem("IzinLab_theme");



    if (savedTheme === "dark") {



      setDarkMode(true);



    }



  }, []);







  const handleToggleDarkMode = () => {



    setDarkMode((prev) => {



      const next = !prev;



      localStorage.setItem("IzinLab_theme", next ? "dark" : "light");



      return next;



    });



  };







  // Master Ruang Global Reactive State (Dapat di-CRUD Super Admin)



  const [masterRuangList, setMasterRuangList] = useState<MasterRuang[]>(MASTER_RUANG_DATA);



  const [dosenList, setDosenList] = useState(DAFTAR_DOSEN);



  const [radarDate, setRadarDate] = useState<string>("2026-09-15");



  const [selectedDetailRuang, setSelectedDetailRuang] = useState<MasterRuang | null>(null);
  const [detailPhotoIndex, setDetailPhotoIndex] = useState(0);







  // Monitoring Filters



  const [selectedGedungFilter, setSelectedGedungFilter] = useState<"Semua" | "GEDUNG BIRU" | "GEDUNG OREN">("Semua");



  const [searchQuery, setSearchQuery] = useState("");







  // Permohonan List & Bukti Izin Resmi (Tersinkronisasi & Persisten)



  const [permohonanList, setPermohonanList] = useState<Permohonan[]>(INITIAL_PERMOHONAN);



  const [waLogs, setWaLogs] = useState<WaBroadcastItem[]>(INITIAL_WA_LOGS);



  const [dataLoadedFromStorage, setDataLoadedFromStorage] = useState(false);



  const [selectedTicket, setSelectedTicket] = useState<Permohonan | null>(null);



  const [qrModalOpen, setQrModalOpen] = useState(false);



  const [waModalOpen, setWaModalOpen] = useState(false);



  const [activeWaMessage, setActiveWaMessage] = useState<string>("");



  const [alertSuccess, setAlertSuccessState] = useState<string | null>(null);



  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);



  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);



  const [totalUsersCount, setTotalUsersCount] = useState<number>(46);



  const [copiedRtsp, setCopiedRtsp] = useState<string | null>(null);







  const handleCopyRtsp = (url: string) => {



    if (typeof navigator !== "undefined" && navigator.clipboard) {



      navigator.clipboard.writeText(url);



      setCopiedRtsp(url);



      showToastSuccess("URL Aliran RTSP berhasil disalin ke clipboard!");



      setTimeout(() => setCopiedRtsp(null), 2500);



    }



  };







  const handleDownloadVlc = (roomName: string, rtspUrl: string) => {



    const safeName = roomName.replace(/[^a-zA-Z0-9_-]/g, "_");



    const m3uContent = `#EXTM3U\n#EXTINF:-1,CCTV UNS Madiun - ${roomName}\n${rtspUrl}\n`;



    const blob = new Blob([m3uContent], { type: "audio/x-mpegurl;charset=utf-8" });



    const blobUrl = URL.createObjectURL(blob);



    const link = document.createElement("a");



    link.href = blobUrl;



    link.download = `CCTV_${safeName}.m3u`;



    document.body.appendChild(link);



    link.click();



    document.body.removeChild(link);



    URL.revokeObjectURL(blobUrl);



    showToastSuccess(`Berkas playlist VLC CCTV_${safeName}.m3u berhasil diunduh!`);



  };







  const showToastSuccess = (message: string) => {



    setToast({ message, type: "success" });



    setAlertSuccessState(message);



  };



  const showToastError = (message: string) => {



    setToast({ message, type: "error" });



  };



  const setAlertSuccess = (msg: string | null) => {



    if (msg) showToastSuccess(msg);



    else {



      setAlertSuccessState(null);



      setToast(null);



    }



  };







  useEffect(() => {



    if (!toast) return;



    const t = setTimeout(() => setToast(null), 4500);



    return () => clearTimeout(t);



  }, [toast]);







  // Database Synchronization Function dari MySQL unsmadiun_id_03



  const refreshAllDatabaseData = () => {



    // 1. Ambil 15 Ruang, Dosen Verifikator & 6 Program Studi dari MySQL



    fetch("/api/master-data")



      .then((res) => res.json())



      .then((data) => {



        if (data.success) {



          if (data.ruangans && Array.isArray(data.ruangans)) {



            const formatted: MasterRuang[] = data.ruangans.map((r: any) => ({



              id: r.id,



              nama: r.nama,



              gedung: r.gedung,



              kategori: r.kategori,



              kursi: r.kursi,



              meja: r.meja,



              fasilitas: Array.isArray(r.fasilitas) ? r.fasilitas : [],



              papanTulis: Array.isArray(r.fasilitas) ? r.fasilitas.includes("Papan Tulis") : true,



              proyektor: Array.isArray(r.fasilitas) ? r.fasilitas.includes("Proyektor") : true,



              tv: Array.isArray(r.fasilitas) ? r.fasilitas.includes("TV LED") : false,



              verifikatorDefault: r.verifikator_default || (r.kategori === "lab" ? "Dosen Pembimbing Akademik / Matkul" : "Dosen Pembimbing HIMA"),



              cctv: r.cctv || DASHBOARD_CCTV_MAP[(r.nama || "").toLowerCase().trim()] || { ada: false, lokasiDetail: `${r.gedung} (Dalam Antrean Sarpras)` },



            }));



            setMasterRuangList(formatted);



          }



          if (data.verifikators && Array.isArray(data.verifikators)) {



            setDosenList(



              data.verifikators.map((v: any) => ({



                nip: v.nip,



                nama: (v.nama || "").replace(/^Dr\.\s+(?=Darmawan)/i, ""),



                jabatan: v.jabatan,



                noWa: v.noWa || v.no_wa || "081234567890",



                role: v.role,



              }))



            );



          }



          if (data.prodi && Array.isArray(data.prodi) && data.prodi.length > 0) {



            setProdiList(data.prodi);



          }



        }



      })



      .catch((err) => console.error("Gagal load master data:", err));







    // 2. Ambil Permohonan Izin Akses dari MySQL



    fetch("/api/permohonan")



      .then((res) => res.json())



      .then((data) => {



        if (data.success && Array.isArray(data.data)) {



          setPermohonanList(data.data);



        }



      })



      .catch((err) => console.error("Gagal load permohonan:", err));







    // 3. Ambil Log Notifikasi WAG dari MySQL



    fetch("/api/wa-log")



      .then((res) => res.json())



      .then((data) => {



        if (data.success && Array.isArray(data.logs)) {



          setWaLogs(



            data.logs.map((l: any) => ({



              id: `WAG-${l.id}`,



              waktu: l.waktu,



              tujuan: `${l.penerima} (${l.role})`,



              pengirim: "WhatsApp Gateway IzinLab UNS",



              noTiket: l.tipeNotif,



              pesan: l.pesan,



              status: l.status === "terkirim" ? "TERKIRIM" : "PENDING",



            }))



          );



        }



      })



      .catch((err) => console.error("Gagal load wa log:", err));







    // 4. Ambil Jumlah Total Pengguna Nyata dari MySQL



    fetch("/api/admin/users")



      .then((res) => res.json())



      .then((data) => {



        if (data.success && Array.isArray(data.users)) {



          setTotalUsersCount(data.users.length);



        }



      })



      .catch((err) => console.error("Gagal load user count:", err));



  };







  useEffect(() => {



    refreshAllDatabaseData();



  }, []);







  useEffect(() => {



    if (!dataLoadedFromStorage) return;



    try {



      localStorage.setItem("IzinLab_permohonan_list", JSON.stringify(permohonanList));



    } catch {}



  }, [permohonanList, dataLoadedFromStorage]);







  useEffect(() => {



    if (!dataLoadedFromStorage) return;



    try {



      localStorage.setItem("IzinLab_wa_logs", JSON.stringify(waLogs));



    } catch {}



  }, [waLogs, dataLoadedFromStorage]);







  // Sinkronisasi Data Profil Mahasiswa Langsung dari MySQL unsmadiun_id_03



  useEffect(() => {



    if (emailParam && (roleParam === "mahasiswa" || roleParam === "kahim")) {



      fetch(`/api/mahasiswa/profile?email=${encodeURIComponent(emailParam)}`)



        .then((res) => res.json())



        .then((data) => {



          if (data.success && data.mahasiswa) {



            const m = data.mahasiswa;



            setStudentProfile({



              id: m.id,



              nama: m.nama || userParam || "",



              nim: m.nim || nimParam || "",



              email: m.email || emailParam,



              prodi: m.prodi || "D3 Teknik Informatika",



              no_wa: m.no_wa || "",



            });



            // Auto-fill otomatis ke form pengajuan izin (user tidak perlu input lagi)



            if (m.nama) setFormNama(m.nama);



            if (m.nim) setFormNim(m.nim);



            if (m.prodi) setFormProdi(m.prodi);



            if (m.no_wa) setFormWa(m.no_wa);







            // Cek apakah data nomor WA atau Prodi belum diisi, buka modal setup jika belum di-dismiss



            const hasDismissed = typeof window !== "undefined" ? localStorage.getItem(`setup_dismissed_${emailParam}`) : "true";



            if ((!m.no_wa || !m.prodi) && !hasDismissed) {



              setProfileModalOpen(true);



            }



          } else {



            // Jika akun baru dan belum ada data detail di database, buka modal setup awal



            const hasDismissed = typeof window !== "undefined" ? localStorage.getItem(`setup_dismissed_${emailParam}`) : "true";



            if (!hasDismissed) {



              setProfileModalOpen(true);



            }



          }



        })



        .catch((err) => console.error("Gagal sinkronisasi profil mahasiswa:", err));



    }



  }, [emailParam, roleParam, userParam, nimParam]);







  // Handler Simpan Profil Mahasiswa ke MySQL unsmadiun_id_03



  const handleSaveStudentProfile = async (e: React.FormEvent) => {



    e.preventDefault();



    setIsSavingProfile(true);



    try {



      const res = await fetch("/api/mahasiswa/profile", {



        method: "POST",



        headers: { "Content-Type": "application/json" },



        body: JSON.stringify({



          email: studentProfile.email || emailParam,



          nama: studentProfile.nama,



          nim: studentProfile.nim,



          prodi: studentProfile.prodi,



          noWa: studentProfile.no_wa,



        }),



      });



      const data = await res.json();



      if (data.success && data.mahasiswa) {



        const m = data.mahasiswa;



        setStudentProfile({



          id: m.id,



          nama: m.nama,



          nim: m.nim,



          email: m.email,



          prodi: m.prodi,



          no_wa: m.no_wa,



        });



        setFormNama(m.nama);



        setFormNim(m.nim);



        setFormProdi(m.prodi);



        setFormWa(m.no_wa);



        setAlertSuccess("Data profil mahasiswa berhasil disimpan!");



        setProfileModalOpen(false);



        if (typeof window !== "undefined") {



          localStorage.setItem(`setup_dismissed_${emailParam}`, "true");



        }



      } else {



        alert(data.message || "Gagal menyimpan data profil.");



      }



    } catch (err) {



      console.error("Gagal simpan profil mahasiswa:", err);



    } finally {



      setIsSavingProfile(false);



    }



  };







  // Form Pengajuan Izin State



  const [jenisIzin, setJenisIzin] = useState<JenisIzin>("praktikum_ta");



  const [formNim, setFormNim] = useState(nimParam || "");



  const [formNama, setFormNama] = useState(userParam || "");



  const [formProdi, setFormProdi] = useState("");



  const [formWa, setFormWa] = useState("");







  // Khusus HIMA



  const [formNamaHima, setFormNamaHima] = useState("");



  const [formJabatanOrmawa, setFormJabatanOrmawa] = useState("");







  // Anggota Mahasiswa Lain (Khusus Praktikum & TA)



  const [anggotaList, setAnggotaList] = useState<AnggotaMahasiswa[]>([]);



  const [inputNimBaru, setInputNimBaru] = useState("");



  const [inputNamaBaru, setInputNamaBaru] = useState("");



  const [inputProdiBaru, setInputProdiBaru] = useState("");







  // Fasilitas Tambahan yang Dibutuhkan (Sound, Proyektor, AC, dll)



  const [fasilitasTambahan, setFasilitasTambahan] = useState<string[]>([]);



  const [catatanFasilitas, setCatatanFasilitas] = useState<string>("");







  // Dosen Review, Rejection & TTD Barcode Modals



  const [reviewSuratModalOpen, setReviewSuratModalOpen] = useState<boolean>(false);



  const [verifikasiStep, setVerifikasiStep] = useState<1 | 2>(1);



  const [reviewItem, setReviewItem] = useState<Permohonan | null>(null);



  const [rejectModalOpen, setRejectModalOpen] = useState<boolean>(false);



  const [rejectItemId, setRejectItemId] = useState<string | null>(null);



  const [rejectReason, setRejectReason] = useState<string>("");



  const [ttdModalOpen, setTtdModalOpen] = useState<boolean>(false);



  const [ttdItemId, setTtdItemId] = useState<string | null>(null);



  const [manualSignatureDrawn, setManualSignatureDrawn] = useState<boolean>(false);







  // Canvas Signature Pad References & Helpers



  const sigCanvasRef = React.useRef<HTMLCanvasElement | null>(null);



  const isDrawingSig = React.useRef<boolean>(false);



  const lastPosRef = React.useRef<{ x: number; y: number } | null>(null);







  // Helper untuk mendapatkan koordinat presisi yang 100% sinkron dengan ujung kursor/stylus



  const getCanvasPos = (



    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>,



    canvas: HTMLCanvasElement



  ) => {



    const rect = canvas.getBoundingClientRect();



    let clientX = 0;



    let clientY = 0;







    if ("touches" in e) {



      if (e.touches && e.touches.length > 0) {



        clientX = e.touches[0].clientX;



        clientY = e.touches[0].clientY;



      } else if (e.changedTouches && e.changedTouches.length > 0) {



        clientX = e.changedTouches[0].clientX;



        clientY = e.changedTouches[0].clientY;



      }



    } else {



      clientX = e.clientX;



      clientY = e.clientY;



    }







    // Koreksi rasio skala antara dimensi visual CSS dengan buffer pixel internal canvas



    const scaleX = rect.width > 0 ? canvas.width / rect.width : 1;



    const scaleY = rect.height > 0 ? canvas.height / rect.height : 1;







    return {



      x: (clientX - rect.left) * scaleX,



      y: (clientY - rect.top) * scaleY,



    };



  };







  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {



    const canvas = sigCanvasRef.current;



    if (!canvas) return;



    const ctx = canvas.getContext("2d");



    if (!ctx) return;







    if ("touches" in e) {



      e.preventDefault();



    }







    const pos = getCanvasPos(e, canvas);



    lastPosRef.current = pos;



    isDrawingSig.current = true;



    setManualSignatureDrawn(true);







    // Gambarkan titik halus (dot) jika hanya sekali klik/sentuh



    ctx.fillStyle = "#172554"; // UNS Deep Navy



    ctx.beginPath();



    ctx.arc(pos.x, pos.y, 1.25, 0, Math.PI * 2);



    ctx.fill();



  };







  const drawSignature = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {



    if (!isDrawingSig.current || !lastPosRef.current) return;



    const canvas = sigCanvasRef.current;



    if (!canvas) return;



    const ctx = canvas.getContext("2d");



    if (!ctx) return;







    if ("touches" in e) {



      e.preventDefault();



    }







    const currentPos = getCanvasPos(e, canvas);







    ctx.beginPath();



    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);



    ctx.lineTo(currentPos.x, currentPos.y);



    ctx.strokeStyle = "#172554"; // UNS Deep Navy



    ctx.lineWidth = 2.5;



    ctx.lineCap = "round";



    ctx.lineJoin = "round";



    ctx.stroke();







    lastPosRef.current = currentPos;



  };







  const stopDrawing = () => {



    isDrawingSig.current = false;



    lastPosRef.current = null;



  };







  const clearSignature = () => {



    const canvas = sigCanvasRef.current;



    if (!canvas) return;



    const ctx = canvas.getContext("2d");



    if (!ctx) return;



    ctx.clearRect(0, 0, canvas.width, canvas.height);



    lastPosRef.current = null;



    setManualSignatureDrawn(false);



  };







  const autoGenerateDosenSignature = () => {



    const canvas = sigCanvasRef.current;



    if (!canvas) return;



    const ctx = canvas.getContext("2d");



    if (!ctx) return;



    ctx.clearRect(0, 0, canvas.width, canvas.height);



    ctx.strokeStyle = "#1e40af";



    ctx.lineWidth = 2.5;



    ctx.lineCap = "round";



    ctx.lineJoin = "round";



    ctx.beginPath();







    const w = canvas.width || 600;



    const h = canvas.height || 140;



    const startX = Math.max(30, w * 0.15);



    const scale = Math.min(1.2, w / 480);







    ctx.moveTo(startX, h * 0.55);



    ctx.bezierCurveTo(startX + 30 * scale, h * 0.2, startX + 60 * scale, h * 0.85, startX + 100 * scale, h * 0.35);



    ctx.bezierCurveTo(startX + 130 * scale, h * 0.65, startX + 160 * scale, h * 0.25, startX + 200 * scale, h * 0.5);



    ctx.bezierCurveTo(startX + 230 * scale, h * 0.75, startX + 270 * scale, h * 0.3, startX + 300 * scale, h * 0.55);



    ctx.moveTo(startX - 5, h * 0.6);



    ctx.lineTo(startX + 310 * scale, h * 0.6);



    ctx.stroke();







    lastPosRef.current = null;



    setManualSignatureDrawn(true);



  };







  // Sinkronisasi otomatis resolusi canvas ke ukuran fisik kotak modal (mencegah distorsi dan melesetnya kursor)



  React.useEffect(() => {



    if (verifikasiStep !== 2) return;



    const canvas = sigCanvasRef.current;



    if (!canvas) return;







    const syncCanvasSize = () => {



      const rect = canvas.getBoundingClientRect();



      if (rect.width > 0 && rect.height > 0) {



        const targetW = Math.round(rect.width);



        const targetH = Math.round(rect.height);



        if (canvas.width !== targetW || canvas.height !== targetH) {



          // Simpan goresan jika sudah ada



          const prevData = canvas.toDataURL();



          canvas.width = targetW;



          canvas.height = targetH;



          if (manualSignatureDrawn && typeof window !== "undefined") {



            const img = new window.Image();



            img.onload = () => {



              const ctx = canvas.getContext("2d");



              if (ctx) ctx.drawImage(img, 0, 0, targetW, targetH);



            };



            img.src = prevData;



          }



        }



      }



    };







    syncCanvasSize();



    const timer = setTimeout(syncCanvasSize, 60);







    window.addEventListener("resize", syncCanvasSize);



    return () => {



      clearTimeout(timer);



      window.removeEventListener("resize", syncCanvasSize);



    };



  }, [verifikasiStep, manualSignatureDrawn]);







  // Pilihan Dosen Pembimbing & Program Studi



  const [formDosenNip, setFormDosenNip] = useState(DAFTAR_DOSEN[0].nip);



  const [dosenSearchQuery, setDosenSearchQuery] = useState("");



  const [dosenDropdownOpen, setDosenDropdownOpen] = useState(false);



  const [prodiDropdownOpen, setProdiDropdownOpen] = useState(false);



  const [anggotaProdiDropdownOpen, setAnggotaProdiDropdownOpen] = useState(false);







  // Tanggal default: Hari ini (format YYYY-MM-DD)



  const getTodayDateString = () => {



    const today = new Date();



    const yyyy = today.getFullYear();



    const mm = String(today.getMonth() + 1).padStart(2, "0");



    const dd = String(today.getDate()).padStart(2, "0");



    return `${yyyy}-${mm}-${dd}`;



  };







  // Ruang & Waktu



  const [formRuangId, setFormRuangId] = useState(1);



  const [ruangDropdownOpen, setRuangDropdownOpen] = useState(false);



  const [formTgl, setFormTgl] = useState(getTodayDateString());



  const [formJamMulai, setFormJamMulai] = useState("17:15");



  const [formJamSelesai, setFormJamSelesai] = useState("20:00");



  const [formAgenda, setFormAgenda] = useState("");



  const [formPesertaHima, setFormPesertaHima] = useState(1);



  const [formValidationError, setFormValidationError] = useState<string | null>(null);



  const [isSubmittingPermohonan, setIsSubmittingPermohonan] = useState(false);







  // Helper Deteksi Akhir Pekan (Sabtu & Minggu) Tanpa Offset UTC



  const isDateWeekend = (tgl: string) => {



    if (!tgl) return false;



    const parts = tgl.split("-").map(Number);



    if (parts.length !== 3) return false;



    const d = new Date(parts[0], parts[1] - 1, parts[2]);



    const day = d.getDay();



    return day === 0 || day === 6; // 0: Minggu, 6: Sabtu



  };







  // Kunci dan sesuaikan otomatis jam mulai & selesai sesuai hari yang dipilih



  useEffect(() => {



    if (!formTgl) return;



    const weekend = isDateWeekend(formTgl);



    if (!weekend) {



      // HARI KERJA (Senin - Jumat: Wajib Izin 17.15 - 21.00 WIB)



      const [hM, mM] = formJamMulai.split(":").map(Number);



      const totalMulai = (hM || 0) * 60 + (mM || 0);



      const minMulai = 17 * 60 + 15;



      const maxMulai = 20 * 60 + 45;







      const [hS, mS] = formJamSelesai.split(":").map(Number);



      const totalSelesai = (hS || 0) * 60 + (mS || 0);



      const maxSelesai = 21 * 60;







      if (totalMulai < minMulai || totalMulai > maxMulai) {



        setFormJamMulai("17:15");



      }



      if (totalSelesai > maxSelesai || totalSelesai <= minMulai) {



        setFormJamSelesai("20:00");



      }



    } else {



      // AKHIR PEKAN (Sabtu - Minggu: Wajib Izin 08.00 - 20.00 WIB)



      const [hM, mM] = formJamMulai.split(":").map(Number);



      const totalMulai = (hM || 0) * 60 + (mM || 0);



      const minMulai = 8 * 60;



      const maxMulai = 19 * 60 + 30;







      const [hS, mS] = formJamSelesai.split(":").map(Number);



      const totalSelesai = (hS || 0) * 60 + (mS || 0);



      const maxSelesai = 20 * 60;







      if (totalMulai < minMulai || totalMulai > maxMulai) {



        setFormJamMulai("08:00");



      }



      if (totalSelesai > maxSelesai || totalSelesai <= minMulai) {



        setFormJamSelesai("12:00");



      }



    }



  }, [formTgl]);







  // Handler Jam Mulai dengan Strict SOP Clamping (Tidak bisa lewat batas)



  const handleFormJamMulaiChange = (val: string) => {



    const weekend = isDateWeekend(formTgl);



    if (!weekend) {



      const [h, m] = val.split(":").map(Number);



      const total = (h || 0) * 60 + (m || 0);



      if (total < 17 * 60 + 15) {



        setFormJamMulai("17:15");



        return;



      }



      if (total > 19 * 60 + 45) {



        setFormJamMulai("19:45");



        return;



      }



    } else {



      const [h, m] = val.split(":").map(Number);



      const total = (h || 0) * 60 + (m || 0);



      if (total < 8 * 60) {



        setFormJamMulai("08:00");



        return;



      }



      if (total > 19 * 60 + 30) {



        setFormJamMulai("19:30");



        return;



      }



    }



    setFormJamMulai(val);



  };







  // Handler Jam Selesai dengan Strict SOP Clamping (Tidak bisa lewat batas)



  const handleFormJamSelesaiChange = (val: string) => {



    const weekend = isDateWeekend(formTgl);



    if (!weekend) {



      const [h, m] = val.split(":").map(Number);



      const total = (h || 0) * 60 + (m || 0);



      if (total > 20 * 60) {



        setFormJamSelesai("20:00");



        return;



      }



      if (total < 17 * 60 + 30) {



        setFormJamSelesai("17:30");



        return;



      }



    } else {



      const [h, m] = val.split(":").map(Number);



      const total = (h || 0) * 60 + (m || 0);



      if (total > 20 * 60) {



        setFormJamSelesai("20:00");



        return;



      }



      if (total < 8 * 60 + 30) {



        setFormJamSelesai("08:30");



        return;



      }



    }



    setFormJamSelesai(val);



  };







  // AI Assist Generator State



  const [isGeneratingAi, setIsGeneratingAi] = useState(false);



  const [aiSuccessToast, setAiSuccessToast] = useState(false);







  // AI Agenda Suggestions



  const handleGenerateAiAgenda = () => {



    setIsGeneratingAi(true);



    setTimeout(() => {



      if (jenisIzin === "praktikum_ta") {



        const targetRuang = masterRuangList.find((r) => r.id === formRuangId);



        const templates = [



          `Pengujian Eksperimental Algoritma Deep Learning Computer Vision dan Kalibrasi Sensor Hardware di ${targetRuang?.nama || "Laboratorium"} untuk Penyelesaian Naskah Tugas Akhir`,



          `Pengembangan Modul IoT Embedded System Menggunakan Mikrokontroller ESP32 Berbasis Protokol MQTT untuk Riset Tugas Akhir Mandiri`,



          `Praktikum Mandiri Pemrograman Sistem Cerdas & Pengujian Akurasi Model Komputasi Citra Digital Tugas Akhir`,



        ];



        const randomChoice = templates[Math.floor(Math.random() * templates.length)];



        setFormAgenda(randomChoice);



      } else {



        const targetRuang = masterRuangList.find((r) => r.id === formRuangId);



        const templates = [



          `Rapat Pleno Koordinasi Pengurus ${formNamaHima || "HIMA"} Persiapan Pelaksanaan Workshop Sertifikasi Kompetensi BNSP & Pembekalan Anggota di ${targetRuang?.nama || "Ruang Pertemuan"}`,



          `Latihan Keterampilan Manajemen Mahasiswa Tingkat Dasar (LKMM-TD) dan Pembekalan Organisasi Mahasiswa Sekolah Vokasi UNS`,



          `Konsolidasi Program Kerja Himpunan Mahasiswa dan Diskusi Evaluasi Kegiatan Akademik Semester Berjalan`,



        ];



        const randomChoice = templates[Math.floor(Math.random() * templates.length)];



        setFormAgenda(randomChoice);



      }



      setIsGeneratingAi(false);



      setAiSuccessToast(true);



      setTimeout(() => setAiSuccessToast(false), 3000);



    }, 400);



  };







  // Pengaturan WhatsApp Mahasiswa (Notifikasi Otomatis & No. WA)



  const [mhsAutoWaNotif, setMhsAutoWaNotif] = useState<boolean>(true);



  const [mhsNoWaSetting, setMhsNoWaSetting] = useState<string>("");



  const [mhsWaSettingSaved, setMhsWaSettingSaved] = useState<boolean>(false);







  // Filter & Pemisahan Akun Dosen



  const [selectedDosenVerifikatorNip, setSelectedDosenVerifikatorNip] = useState<string>("1991091420200801"); // Default: Darmawan Lahru Riatma, S.Kom., M.MT.



  const [superAdminVerifikasiFilter, setSuperAdminVerifikasiFilter] = useState<"semua" | "praktikum_ta" | "acara_hima">("semua");







  useEffect(() => {



    if (roleParam) {



      setCurrentRole(roleParam);



      if (roleParam === "dosen_pembimbing") {



        setSelectedDosenVerifikatorNip("1991091420200801"); // Darmawan



      } else if (roleParam === "pembina_hima") {



        setSelectedDosenVerifikatorNip("198905282024062001"); // Rifa Khoirunisa



      } else if (roleParam === "kahim") {



        setJenisIzin("acara_hima");



      } else if (roleParam === "mahasiswa") {



        setJenisIzin("praktikum_ta");



      }



    }



    const action = searchParams.get("action");



    if (action === "ajukan") {



      setActiveMenu("ajukan");



    } else {



      setActiveMenu("dashboard");



    }



  }, [roleParam, searchParams]);







  const switchRole = (r: Role) => {



    setCurrentRole(r);



    router.push(`/dashboard?role=${r}`);



    setActiveMenu("dashboard");



    if (r === "dosen_pembimbing") {



      setSelectedDosenVerifikatorNip("1991091420200801"); // Darmawan



    } else if (r === "pembina_hima") {



      setSelectedDosenVerifikatorNip("198905282024062001"); // Rifa Khoirunisa



    } else if (r === "kahim") {



      setJenisIzin("acara_hima");



    } else if (r === "mahasiswa") {



      setJenisIzin("praktikum_ta");



    }



  };







  // Helper identifikasi role aktif (Kahim, Mahasiswa & akun tanpa role / belum di-set admin berhak mengajukan perizinan)



  const isSuper = currentRole === "super_admin" || currentRole === "admin";



  const isDosen = currentRole === "dosen_pembimbing" || currentRole === "pembina_hima";



  const isSatpam = currentRole === "satpam";



  const isMahasiswa = !isDosen && !isSatpam && !isSuper;



  const canSeeAjukan = isMahasiswa || isSuper;







  // Proteksi Akses Menu Log WAG: Hanya Super Admin / Admin yang diizinkan membuka



  useEffect(() => {



    if (!isSuper && activeMenu === "wa_log") {



      setActiveMenu(isDosen ? "verifikasi" : "dashboard");



    }



  }, [isSuper, activeMenu, isDosen]);







  // Data Permohonan Terisolasi Per User & Role



  const filteredPermohonanByRole = permohonanList.filter((tiket) => {



    if (currentRole === "mahasiswa") {



      // Mahasiswa hanya melihat tiket miliknya sendiri (sesuai NIM / akun pemohon)



      if (formNim) {



        return tiket.nim.toUpperCase() === formNim.toUpperCase() || tiket.nama.toLowerCase() === formNama.toLowerCase();



      }



      return true;



    }



    if (currentRole === "kahim") {



      // Kahim HIMA hanya melihat permohonan kegiatan ormawa / HIMA



      return tiket.jenisIzin === "acara_hima";



    }



    if (currentRole === "dosen_pembimbing") {



      // Dosen TA hanya melihat pengajuan praktikum/TA bimbingannya



      return tiket.jenisIzin === "praktikum_ta";



    }



    if (currentRole === "pembina_hima") {



      // Dosen Pembina HIMA hanya melihat pengajuan permohonan acara HIMA



      return tiket.jenisIzin === "acara_hima";



    }



    if (currentRole === "satpam") {



      // Satpam melihat yang aktif / disetujui / selesai hari ini



      return tiket.status === "disetujui" || tiket.status === "checkin" || tiket.status === "selesai";



    }



    if (currentRole === "super_admin" || currentRole === "admin") {



      if (superAdminVerifikasiFilter === "praktikum_ta") return tiket.jenisIzin === "praktikum_ta";



      if (superAdminVerifikasiFilter === "acara_hima") return tiket.jenisIzin === "acara_hima";



      return true;



    }



    return true;



  });







  // Tambah & Hapus Anggota Mahasiswa Lain



  const handleTambahAnggota = () => {



    const cleanNim = inputNimBaru.trim().toUpperCase();



    const cleanNama = inputNamaBaru.trim();



    if (!cleanNim || !cleanNama) {



      alert("Mohon masukkan NIM dan Nama Mahasiswa dengan lengkap.");



      return;



    }



    if (!cleanNim.startsWith("V")) {



      alert("NIM Mahasiswa Vokasi UNS wajib diawali huruf 'V' (Contoh: V3423014).");



      return;



    }



    const cleanProdi = inputProdiBaru || formProdi || prodiList[0] || "D3 Teknik Informatika";



    setAnggotaList([...anggotaList, { nim: cleanNim, nama: cleanNama, prodi: cleanProdi }]);



    setInputNimBaru("");



    setInputNamaBaru("");



  };







  const handleHapusAnggota = (index: number) => {



    setAnggotaList(anggotaList.filter((_, i) => i !== index));



  };







  // Logika Cek Aturan Jam Sesuai AGENTS.md (Senin-Jumat: 17.15-21.00 WIB, Weekend: 08.00-20.00 WIB)



  const cekAturanJam = (tgl: string, jamMulai: string, jamSelesai: string) => {



    const dateObj = new Date(tgl + "T00:00:00");



    const dayOfWeek = dateObj.getDay(); // 0: Min, 6: Sab



    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;







    const [hMulai, mMulai] = jamMulai.split(":").map(Number);



    const [hSelesai, mSelesai] = jamSelesai.split(":").map(Number);



    const m1 = hMulai * 60 + mMulai;



    const m2 = hSelesai * 60 + mSelesai;







    if (isNaN(m1) || isNaN(m2)) {



      return { valid: false, msg: "Mohon masukkan jam mulai dan jam selesai dengan benar." };



    }







    if (m2 <= m1) {



      return { valid: false, msg: "Jam selesai harus lebih akhir dari jam mulai." };



    }







    if (!isWeekend) {



      // SENIN - JUMAT: 17.15 - 21.00 WIB (Sesuai AGENTS.md & SOP Kampus Madiun)



      if (m1 < 17 * 60 + 15) {



        return {



          valid: false,



          msg: "Hari Senin–Jumat: Jam akses wajib izin dimulai pukul 17.15 WIB (setelah jam perkuliahan reguler selesai).",



        };



      }



      if (m2 > 21 * 60) {



        return {



          valid: false,



          msg: "Hari Senin–Jumat: Jam akses wajib izin maksimal pukul 21.00 WIB (seluruh kegiatan tuntas dan lab dikunci).",



        };



      }



    } else {



      // SABTU & MINGGU: 08.00 - 20.00 WIB (Sesuai AGENTS.md & SOP Kampus Madiun)



      if (m1 < 8 * 60) {



        return {



          valid: false,



          msg: "Hari Sabtu–Minggu: Jam akses wajib izin dibuka mulai pukul 08.00 WIB.",



        };



      }



      if (m2 > 20 * 60) {



        return {



          valid: false,



          msg: "Hari Sabtu–Minggu: Jam akses wajib izin maksimal pukul 20.00 WIB.",



        };



      }



    }







    return { valid: true, isWeekend };



  };







  // Submit Formulir ke Backend & Database MySQL



  const handleAjukanSubmit = async (e: React.FormEvent) => {



    e.preventDefault();



    setFormValidationError(null);







    const cleanNim = formNim.trim().toUpperCase();



    const cleanNama = formNama.trim();







    if (!cleanNim || !cleanNama) {



      setFormValidationError("Mohon lengkapi NIM dan Nama Lengkap Penanggung Jawab.");



      return;



    }







    if (!cleanNim.startsWith("V")) {



      setFormValidationError("NIM Mahasiswa harus diawali dengan huruf 'V' (Format Vokasi UNS, contoh: V3423001).");



      return;



    }







    if (!formProdi) {



      setFormValidationError("Mohon pilih Program Studi resmi Anda dari dropdown yang tersedia.");



      return;



    }







    if (!formWa.trim()) {



      setFormValidationError("Mohon isi Nomor WhatsApp aktif untuk pengiriman Gate Pass resmi.");



      return;



    }







    if (!formTgl) {



      setFormValidationError("Mohon tentukan tanggal permohonan izin akses.");



      return;



    }







    if (!formJamMulai || !formJamSelesai) {



      setFormValidationError("Mohon lengkapi jam mulai dan jam selesai akses.");



      return;



    }







    const validasiWaktu = cekAturanJam(formTgl, formJamMulai, formJamSelesai);



    if (!validasiWaktu.valid) {



      setFormValidationError(validasiWaktu.msg || "Waktu tidak memenuhi ketentuan SOP.");



      return;



    }







    if (!formAgenda.trim()) {



      setFormValidationError("Mohon isi agenda atau keperluan kegiatan di laboratorium/ruangan.");



      return;



    }







    const targetRuang = masterRuangList.find((r) => r.id === Number(formRuangId)) || masterRuangList[0];



    const targetDosen = dosenList.find((d) => d.nip === formDosenNip) || dosenList[0];







    // Deteksi Bentrok Jadwal / Ruangan Terisi



    const roomAlreadyBooked = permohonanList.find(



      (p) =>



        p.tgl === formTgl &&



        (p.ruang.toLowerCase() === targetRuang.nama.toLowerCase() || p.ruang.toLowerCase().includes(targetRuang.nama.toLowerCase())) &&



        (p.status === "disetujui" || p.status === "checkin" || p.status === "menunggu")



    );



    if (roomAlreadyBooked) {



      setFormValidationError(`Ruangan ${targetRuang.nama} telah dipesan oleh ${roomAlreadyBooked.nama} (${roomAlreadyBooked.nim}) pada tanggal ${formTgl} (${roomAlreadyBooked.jam}). Silakan pilih ruangan lain atau ganti tanggal.`);



      return;



    }







    const newId = String(Date.now());



    const ticketNo = `IZN/${formTgl.replace(/-/g, "")}/0${Math.floor(100 + Math.random() * 900)}`;







    const totalPeserta = jenisIzin === "praktikum_ta" ? 1 + anggotaList.length : formPesertaHima;







    const newTiket: Permohonan = {



      id: newId,



      noTiket: ticketNo,



      jenisIzin: jenisIzin,



      nim: formNim,



      nama: formNama,



      prodi: formProdi,



      noWa: formWa,



      namaHima: jenisIzin === "acara_hima" ? formNamaHima : undefined,



      jabatanOrmawa: jenisIzin === "acara_hima" ? formJabatanOrmawa : undefined,



      ruang: targetRuang.nama,



      gedung: targetRuang.gedung,



      kategori: targetRuang.kategori,



      tgl: formTgl,



      jam: `${formJamMulai} - ${formJamSelesai} WIB`,



      agenda: formAgenda,



      peserta: totalPeserta,



      anggotaLain: jenisIzin === "praktikum_ta" ? [...anggotaList] : undefined,



      dosenPembimbing: targetDosen.nama,



      dosenNip: targetDosen.nip,



      verifikator: jenisIzin === "praktikum_ta" ? targetDosen.nama : `${targetDosen.nama} (Pembina HIMA)`,



      status: "menunggu",



      fasilitasTambahan: [...fasilitasTambahan],



      catatanFasilitas: catatanFasilitas,



    };







    setIsSubmittingPermohonan(true);



    try {



      // Kirim langsung ke Endpoint API Backend (tersimpan di Database MySQL unsmadiun_id_03)



      const res = await fetch("/api/permohonan", {



        method: "POST",



        headers: { "Content-Type": "application/json" },



        body: JSON.stringify({



          jenisIzin,



          nim: formNim,



          nama: formNama,



          prodi: formProdi,



          noWa: formWa,



          namaHima: jenisIzin === "acara_hima" ? formNamaHima : undefined,



          jabatanOrmawa: jenisIzin === "acara_hima" ? formJabatanOrmawa : undefined,



          ruang: targetRuang.nama,



          gedung: targetRuang.gedung,



          kategori: targetRuang.kategori,



          tgl: formTgl,



          jam: `${formJamMulai} - ${formJamSelesai} WIB`,



          agenda: formAgenda,



          peserta: totalPeserta,



          anggotaLain: jenisIzin === "praktikum_ta" ? anggotaList : [],



          dosenPembimbing: targetDosen.nama,



          dosenNip: targetDosen.nip,



          dosenWa: targetDosen.noWa,



          verifikator: jenisIzin === "praktikum_ta" ? targetDosen.nama : `${targetDosen.nama} (Pembina HIMA)`,



          fasilitasTambahan,



          catatanFasilitas,



        }),



      });







      const resData = await res.json();



      if (resData.success) {



        const ticketCreated = resData.noTiket || ticketNo;







        // Otomatisasi Notifikasi WhatsApp ke Dosen Pembimbing untuk Meminta Verifikasi



        const dosenWaNumber = targetDosen.noWa || "081234567890";



        const dosenVerifyMsg = `*PERMOHONAN IZIN AKSES LAB/RUANG BARU — MEMERLUKAN VERIFIKASI*



━━━━━━━━━━━━━━━━━━━━━━━━━━━━



Yth. *${targetDosen.nama}*,







Mahasiswa berikut telah mengajukan permohonan izin akses fasilitas kampus:



• No. Tiket: *${ticketCreated}*



• Pemohon: *${formNama}* (${formNim} - ${formProdi})



• Fasilitas: *${targetRuang.nama}* (${targetRuang.gedung})



• Tanggal & Waktu: *${formTgl}* | *${formJamMulai} - ${formJamSelesai} WIB*



• Keperluan / Agenda: ${formAgenda}



• Estimasi Peserta: ${totalPeserta} Orang







Silakan akses dashboard perizinan untuk meninjau dan memberikan persetujuan (TTE Digital):



https://ruangku.unsmadiun.id/dashboard







_Sistem IzinLab PASS - PSDKU UNS Kampus Madiun_`;







        // Simpan Log WA Dosen ke Database MySQL (Non-Dummy)



        fetch("/api/wa-log", {



          method: "POST",



          headers: { "Content-Type": "application/json" },



          body: JSON.stringify({



            penerima: targetDosen.nama,



            role: "dosen",



            noWa: dosenWaNumber,



            tipeNotif: "permohonan_butuh_verifikasi_dosen",



            pesan: dosenVerifyMsg,



            status: "terkirim",



          }),



        }).catch(() => {});







        const dosenReqLogItem: WaBroadcastItem = {



          id: `WAG-REQ-${Date.now().toString().slice(-4)}`,



          waktu: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) + " WIB",



          tujuan: `WhatsApp Dosen: ${targetDosen.nama} (${dosenWaNumber})`,



          pengirim: `Sistem Izin Akses (${formNama})`,



          noTiket: ticketCreated,



          pesan: dosenVerifyMsg,



          status: "TERKIRIM",



        };



        setWaLogs((prev) => [dosenReqLogItem, ...prev]);







        await refreshAllDatabaseData();



        setAlertSuccess(`Permohonan ${ticketCreated} berhasil diajukan! Notifikasi verifikasi telah diteruskan ke WhatsApp ${targetDosen.nama}.`);



        setActiveMenu("daftar_izin");



      } else {



        setFormValidationError(resData.message || "Gagal menyimpan permohonan ke server.");



      }



    } catch {



      // Fallback local persistence jika koneksi terganggu



      setPermohonanList([newTiket, ...permohonanList]);



      setAlertSuccess(`Permohonan ${ticketNo} berhasil diajukan! Menunggu persetujuan dari ${targetDosen.nama}.`);



      setActiveMenu("daftar_izin");



    } finally {



      setIsSubmittingPermohonan(false);



    }



  };







  // Dosen Melakukan Validasi / Approval -> Otomatis Konversi TTD ke Barcode Validasi & Broadcast WA



  const handleApprove = async (id: string, signatureStr?: string) => {



    const item = permohonanList.find((p) => p.id === id);



    if (!item) return;







    setActionLoadingId("approve_" + id);







    const waktuNow = new Date().toLocaleDateString("id-ID", {



      day: "2-digit",



      month: "short",



      year: "numeric",



      hour: "2-digit",



      minute: "2-digit"



    }) + " WIB";







    const barcodeGenerated = `UNS-GATEPASS-VALID-${item.noTiket.replace(/\//g, "-")}-${Date.now().toString().slice(-4)}`;







    // Format Pesan Notif WA ke WAG Satpam



    let waMessage = "";



    if (item.jenisIzin === "praktikum_ta") {



      const daftarMhs = (item.anggotaLain || [])



        .map((m, idx) => `  ${idx + 1}. ${m.nama} (${m.nim})`)



        .join("\n");



      waMessage = `*IZIN AKSES LAB TELAH DISETUJUI DOSEN PEMBIMBING*



Yth. Petugas Keamanan / Satpam Kampus UNS Madiun,



Telah disetujui izin akses praktikum/pengerjaan TA:



- No. Tiket: ${item.noTiket}



- Pemohon: ${item.nama} (${item.nim} - ${item.prodi})



- Dosen Pembimbing: ${item.dosenPembimbing}



- Ruangan: ${item.ruang} (${item.gedung})



- Tanggal/Jam: ${item.tgl} | ${item.jam}



- Agenda: ${item.agenda}



- Mahasiswa Lain yang Ikut (${(item.anggotaLain || []).length} Orang):



${daftarMhs || "  (Hanya pemohon mandiri)"}







Petugas dipersilakan melakukan verifikasi kartu identitas / KTM dan memindai barcode gate pass saat mahasiswa melapor di pos satpam.`;



    } else {



      waMessage = `*IZIN PINJAM RUANG/AULA TELAH DISETUJUI PEMBINA HIMA*



Yth. Petugas Keamanan / Satpam Kampus UNS Madiun,



Telah disetujui peminjaman ruangan acara ormawa/HIMA:



- No. Tiket: ${item.noTiket}



- Ormawa/HIMA: ${item.namaHima || "HIMA UNS Madiun"}



- Penanggung Jawab: ${item.nama} (${item.jabatanOrmawa || "Kahim"})



- Dosen Pembina: ${item.dosenPembimbing}



- Ruangan/Aula: ${item.ruang} (${item.gedung})



- Tanggal/Jam: ${item.tgl} | ${item.jam}



- Agenda: ${item.agenda}



- Estimasi Peserta: ${item.peserta} Orang







Petugas keamanan dimohon mempersiapkan pembukaan kunci ruangan sesuai jam yang tertera.`;



    }







    const newWaLog: WaBroadcastItem = {



      id: `WAG-${Date.now().toString().slice(-4)}`,



      waktu: waktuNow,



      tujuan: "SECURITY VOKASI MADIUN (120363401334355735@g.us)",



      pengirim: `Sistem Izin Akses (Validasi ${item.dosenPembimbing})`,



      noTiket: item.noTiket,



      pesan: waMessage,



      status: "TERKIRIM",



    };







    // Broadcast Otomatis ke WhatsApp Pribadi Mahasiswa Pemohon



    const waLogsToAdd: WaBroadcastItem[] = [newWaLog];







    // Simpan WAG Satpam ke database MySQL (Non-Dummy)



    fetch("/api/wa-log", {



      method: "POST",



      headers: { "Content-Type": "application/json" },



      body: JSON.stringify({



        penerima: "SECURITY VOKASI MADIUN",



        role: "satpam",



        noWa: "120363401334355735@g.us",



        tipeNotif: "broadcast_satpam_acc",



        pesan: waMessage,



        status: "terkirim",



      }),



    }).catch(() => {});







    if (mhsAutoWaNotif && item.noWa) {



      const studentWaMsg = `*NOTIFIKASI RESMI PERIZINAN AKSES KAMPUS UNS MADIUN*



Halo ${item.nama} (${item.nim}),







Permohonan izin akses ruangan Anda telah *DISETUJUI & DIVALIDASI* oleh ${item.dosenPembimbing}.







*Rincian Perizinan:*



- No. Registrasi: ${item.noTiket}



- Fasilitas: ${item.ruang} (${item.gedung})



- Tanggal & Waktu: ${item.tgl} | ${item.jam}



- Keperluan: ${item.agenda}



- Status Dokumen: Surat Izin Resmi Digital, TTE & Barcode Gate Pass telah aktif.







Notifikasi data mahasiswa telah otomatis dikirimkan ke Pos Keamanan / Satpam Kampus UNS Madiun.



Silakan buka dan tunjukkan surat izin digital saat pengambilan kunci:



https://ruangku.unsmadiun.id/surat/${item.noTiket}







*Sistem IzinLab PASS - PSDKU UNS Kampus Caruban Madiun*`;







      const mhsLogItem: WaBroadcastItem = {



        id: `WAG-MHS-${Date.now().toString().slice(-4)}`,



        waktu: waktuNow,



        tujuan: `WhatsApp Pemohon: ${item.nama} (${item.noWa})`,



        pengirim: `Sistem Izin Akses (Validasi ${item.dosenPembimbing})`,



        noTiket: item.noTiket,



        pesan: studentWaMsg,



        status: "TERKIRIM",



      };



      waLogsToAdd.push(mhsLogItem);







      // Simpan WA Mahasiswa ke database MySQL



      fetch("/api/wa-log", {



        method: "POST",



        headers: { "Content-Type": "application/json" },



        body: JSON.stringify({



          penerima: item.nama,



          role: "mahasiswa",



          noWa: item.noWa,



          tipeNotif: "izin_disetujui_mhs",



          pesan: studentWaMsg,



          status: "terkirim",



        }),



      }).catch(() => {});



    }







    // 3. Notifikasi Arsip Konfirmasi ke WhatsApp Dosen Pembimbing



    const dosenData = dosenList.find((d) => d.nip === item.dosenNip);



    const dosenWa = dosenData?.noWa || "081234567890";



    const dosenConfirmMsg = `*ARSIP PENGESAHAN PERIZINAN AKSES KAMPUS UNS MADIUN*



Yth. ${item.dosenPembimbing},







Anda telah berhasil mengesahkan permohonan izin akses ruangan:



- No. Tiket: ${item.noTiket}



- Pemohon: ${item.nama} (${item.nim} - ${item.prodi})



- Fasilitas: ${item.ruang} (${item.gedung})



- Tanggal & Waktu: ${item.tgl} | ${item.jam}



- Keperluan: ${item.agenda}







Dokumen telah dibubuhi Tanda Tangan Elektronik (TTE) dan Barcode Gate Pass resmi telah diteruskan ke Pos Satpam Kampus Caruban Madiun.



_Sistem IzinLab PASS - PSDKU UNS Madiun_`;







    const dosenLogItem: WaBroadcastItem = {



      id: `WAG-DOSEN-${Date.now().toString().slice(-4)}`,



      waktu: waktuNow,



      tujuan: `WhatsApp Dosen: ${item.dosenPembimbing} (${dosenWa})`,



      pengirim: `Sistem Izin Akses (Validasi ${item.dosenPembimbing})`,



      noTiket: item.noTiket,



      pesan: dosenConfirmMsg,



      status: "TERKIRIM",



    };



    waLogsToAdd.push(dosenLogItem);







    // Simpan WA Dosen ke database MySQL



    fetch("/api/wa-log", {



      method: "POST",



      headers: { "Content-Type": "application/json" },



      body: JSON.stringify({



        penerima: item.dosenPembimbing,



        role: "dosen",



        noWa: dosenWa,



        tipeNotif: "konfirmasi_pengesahan_dosen",



        pesan: dosenConfirmMsg,



        status: "terkirim",



      }),



    }).catch(() => {});







    setWaLogs((prevLogs) => [...waLogsToAdd, ...prevLogs]);



    setPermohonanList((prev) =>



      prev.map((p) =>



        p.id === id



          ? {



              ...p,



              status: "disetujui",



              waktuValidasi: waktuNow,



              notifWaTerkirim: true,



              ttdVerifikator: signatureStr || "VALID_DIGITAL_SIGNATURE",



              barcodeValidasi: barcodeGenerated,



            }



          : p



      )



    );







    setActiveWaMessage(waMessage);



    setWaModalOpen(false);







    // Kirim Pembaruan Status Approval ke Database MySQL



    try {



      await fetch("/api/permohonan", {



        method: "PUT",



        headers: { "Content-Type": "application/json" },



        body: JSON.stringify({



          id: item.id,



          noTiket: item.noTiket,



          status: "disetujui",



          catatanVerifikator: "Disetujui untuk kegiatan riset/praktikum resmi.",



        }),



      });



      await refreshAllDatabaseData();



      showToastSuccess(



        `Permohonan ${item.noTiket} berhasil di-ACC! Barcode Gate Pass aktif, notifikasi otomatis terkirim ke WAG Satpam, WhatsApp Mahasiswa, dan Dosen.`



      );



    } catch {



      showToastError(`Gagal memperbarui status ACC permohonan ${item.noTiket}.`);



    } finally {



      setActionLoadingId(null);



    }



  };







  // Helper Kirim / Bagikan Bukti Izin ke WhatsApp Mahasiswa



  const handleKirimWaMahasiswa = (tiket: Permohonan) => {



    const text = encodeURIComponent(`*SURAT IZIN AKSES RESMI UNS MADIUN*



No. Register: ${tiket.noTiket}



Pemohon: ${tiket.nama} (${tiket.nim})



Ruangan: ${tiket.ruang} (${tiket.gedung})



Waktu Akses: ${tiket.tgl} | ${tiket.jam}



Agenda: ${tiket.agenda}



Divalidasi Oleh: ${tiket.dosenPembimbing} (TTE Sah)



Status: DISETUJUI & TTE TERBIT



Buka Surat Digital: https://ruangku.unsmadiun.id/surat/${tiket.noTiket}`);



    const cleanNumber = (tiket.noWa || "081234567890").replace(/^0/, "62").replace(/\D/g, "");



    window.open(`https://wa.me/${cleanNumber}?text=${text}`, "_blank");



  };







  // Tolak Izin dengan Alasan Penolakan Wajib



  const handleReject = async (id: string, reason?: string) => {



    const item = permohonanList.find((p) => p.id === id);



    if (!item) return;







    setActionLoadingId("reject_" + id);



    const finalReason = reason || "Jadwal bertabrakan dengan perkuliahan reguler atau belum melengkapi SOP.";







    try {



      setPermohonanList((prev) =>



        prev.map((p) =>



          p.id === id



            ? {



                ...p,



                status: "ditolak",



                catatanVerifikator: finalReason,



                alasanPenolakan: finalReason,



              }



            : p



        )



      );







      // Kirim Pembaruan Penolakan ke Database MySQL



      await fetch("/api/permohonan", {



        method: "PUT",



        headers: { "Content-Type": "application/json" },



        body: JSON.stringify({



          id: item.id,



          noTiket: item.noTiket,



          status: "ditolak",



          alasanPenolakan: finalReason,



        }),



      });



      await refreshAllDatabaseData();







      // Broadcast Otomatis Penolakan ke WhatsApp Mahasiswa



      if (item.noWa) {



        const rejectWaMsg = `*PEMBERITAHUAN PENOLAKAN PERMOHONAN IZIN AKSES UNS MADIUN*



Halo ${item.nama} (${item.nim}),







Mohon maaf, permohonan izin akses ruangan Anda *TIDAK DISETUJUI* oleh ${item.dosenPembimbing}.







*Rincian Pengajuan:*



- No. Tiket: ${item.noTiket}



- Ruangan: ${item.ruang} (${item.gedung})



- Tanggal & Waktu: ${item.tgl} | ${item.jam}







*Alasan Penolakan / Catatan Perbaikan:*



"${finalReason}"







Silakan ajukan permohonan baru dengan menyesuaikan jadwal atau ruangan yang tersedia.`;







        const rejectLog: WaBroadcastItem = {



          id: `WAG-REJECT-${Date.now().toString().slice(-4)}`,



          waktu: new Date().toLocaleTimeString("id-ID") + " WIB",



          tujuan: `WhatsApp Pemohon: ${item.nama} (${item.noWa})`,



          pengirim: `Sistem Izin Akses (${item.dosenPembimbing})`,



          noTiket: item.noTiket,



          pesan: rejectWaMsg,



          status: "TERKIRIM",



        };



        setWaLogs((prev) => [rejectLog, ...prev]);







        // Simpan log WA penolakan ke MySQL



        fetch("/api/wa-log", {



          method: "POST",



          headers: { "Content-Type": "application/json" },



          body: JSON.stringify({



            penerima: item.nama,



            role: "mahasiswa",



            noWa: item.noWa,



            tipeNotif: "penolakan_izin_mhs",



            pesan: rejectWaMsg,



            status: "terkirim",



          }),



        }).catch(() => {});



      }







      showToastSuccess(`Permohonan ${item.noTiket} telah DITOLAK. Catatan penolakan diteruskan ke mahasiswa.`);



    } catch {



      showToastError("Gagal memproses penolakan permohonan.");



    } finally {



      setActionLoadingId(null);



    }



  };







  // Satpam Check-In & Check-Out



  const handleCheckIn = async (id: string) => {



    setActionLoadingId("checkin_" + id);



    try {



      setPermohonanList((prev) =>



        prev.map((item) => (item.id === id ? { ...item, status: "checkin" } : item))



      );







      // Update Checkin di MySQL



      await fetch("/api/permohonan", {



        method: "PUT",



        headers: { "Content-Type": "application/json" },



        body: JSON.stringify({



          id,



          status: "checkin",



          satpamPetugas: "Petugas Pos Gerbang",



        }),



      });



      await refreshAllDatabaseData();







      showToastSuccess("Check-In berhasil! Mahasiswa diizinkan masuk ke ruangan & serah terima kunci selesai.");



    } catch {



      showToastError("Gagal memproses check-in ke database.");



    } finally {



      setActionLoadingId(null);



    }



  };







  // Check-Out saat ruangan selesai digunakan -> Notif otomatis ke Mahasiswa, Dosen & WAG Satpam



  const handleCheckOut = async (id: string) => {



    const item = permohonanList.find((p) => p.id === id);



    setActionLoadingId("checkout_" + id);







    try {



      setPermohonanList((prev) =>



        prev.map((p) => (p.id === id ? { ...p, status: "selesai" } : p))



      );







      // Update Checkout di MySQL



      await fetch("/api/permohonan", {



        method: "PUT",



        headers: { "Content-Type": "application/json" },



        body: JSON.stringify({



          id,



          status: "selesai",



        }),



      });



      await refreshAllDatabaseData();







      if (item) {



        const waktuNow = new Date().toLocaleTimeString("id-ID") + " WIB";



        const waCheckoutLogs: WaBroadcastItem[] = [];







        // 1. Notifikasi Selesai ke Mahasiswa Pemohon



        if (item.noWa) {



          const mhsMsg = `*NOTIFIKASI SELESAI PENGGUNAAN RUANGAN UNS MADIUN*



Halo ${item.nama} (${item.nim}),







Penggunaan fasilitas *${item.ruang} (${item.gedung})* untuk agenda "${item.agenda}" telah *SELESAI*.



Kunci ruangan telah dikembalikan dan diverifikasi oleh Petugas Keamanan / Satpam di Pos Jaga Kampus Caruban.







Terima kasih telah mematuhi SOP serta menjaga kebersihan dan keamanan fasilitas kampus.



_Sistem IzinLab PASS - PSDKU UNS Kampus Caruban Madiun_`;







          waCheckoutLogs.push({



            id: `WAG-OUT-MHS-${Date.now().toString().slice(-4)}`,



            waktu: waktuNow,



            tujuan: `WhatsApp Pemohon: ${item.nama} (${item.noWa})`,



            pengirim: "Pos Satpam UNS Madiun",



            noTiket: item.noTiket,



            pesan: mhsMsg,



            status: "TERKIRIM",



          });







          fetch("/api/wa-log", {



            method: "POST",



            headers: { "Content-Type": "application/json" },



            body: JSON.stringify({



              penerima: item.nama,



              role: "mahasiswa",



              noWa: item.noWa,



              tipeNotif: "selesai_penggunaan_mhs",



              pesan: mhsMsg,



              status: "terkirim",



            }),



          }).catch(() => {});



        }







      // 2. Notifikasi Laporan Selesai ke Dosen Pembimbing



      const dosenData = dosenList.find((d) => d.nip === item.dosenNip);



      const dosenWa = dosenData?.noWa || "081234567890";



      const dosenMsg = `*LAPORAN PENGGUNAAN RUANGAN SELESAI*



Yth. ${item.dosenPembimbing},







Kami informasikan bahwa mahasiswa bimbingan Anda:



- Pemohon: ${item.nama} (${item.nim} - ${item.prodi})



- Fasilitas: ${item.ruang} (${item.gedung})



- Agenda: ${item.agenda}







telah *SELESAI* menggunakan ruangan pada pukul ${waktuNow}. Kunci telah diserahterimakan kembali ke Pos Satpam dalam kondisi baik, rapi, dan terkunci.







_Pos Keamanan / Satpam Kampus UNS Madiun_`;







      waCheckoutLogs.push({



        id: `WAG-OUT-DOSEN-${Date.now().toString().slice(-4)}`,



        waktu: waktuNow,



        tujuan: `WhatsApp Dosen: ${item.dosenPembimbing} (${dosenWa})`,



        pengirim: "Pos Satpam UNS Madiun",



        noTiket: item.noTiket,



        pesan: dosenMsg,



        status: "TERKIRIM",



      });







      fetch("/api/wa-log", {



        method: "POST",



        headers: { "Content-Type": "application/json" },



        body: JSON.stringify({



          penerima: item.dosenPembimbing,



          role: "dosen",



          noWa: dosenWa,



          tipeNotif: "selesai_penggunaan_dosen",



          pesan: dosenMsg,



          status: "terkirim",



        }),



      }).catch(() => {});







      // 3. Notifikasi Rekam Jejak WAG Satpam



      const satpamMsg = `*REKAM JEJAK CHECK-OUT & PENUTUPAN RUANGAN*



No. Tiket: ${item.noTiket}



Ruangan: ${item.ruang} (${item.gedung})



Mahasiswa PIC: ${item.nama} (${item.nim})



Waktu Selesai: ${waktuNow}



Keterangan: Kunci telah diterima dan disimpan di lemari kunci Pos Satpam. Fasilitas aman & tertutup rapat.`;







      waCheckoutLogs.push({



        id: `WAG-OUT-SATPAM-${Date.now().toString().slice(-4)}`,



        waktu: waktuNow,



        tujuan: "SECURITY VOKASI MADIUN (120363401334355735@g.us)",



        pengirim: "Sistem Log Pos Jaga",



        noTiket: item.noTiket,



        pesan: satpamMsg,



        status: "TERKIRIM",



      });







      fetch("/api/wa-log", {



        method: "POST",



        headers: { "Content-Type": "application/json" },



        body: JSON.stringify({



          penerima: "SECURITY VOKASI MADIUN",



          role: "satpam",



          noWa: "120363401334355735@g.us",



          tipeNotif: "selesai_penggunaan_satpam",



          pesan: satpamMsg,



          status: "terkirim",



        }),



      }).catch(() => {});







        setWaLogs((prev) => [...waCheckoutLogs, ...prev]);



      }







      showToastSuccess(



        "Check-Out berhasil! Kunci ruangan diterima, laporan selesai otomatis dikirimkan ke Mahasiswa & Dosen Pembimbing."



      );



    } catch {



      showToastError("Gagal memproses check-out ke database.");



    } finally {



      setActionLoadingId(null);



    }



  };







  // Filtered Ruang Matrix



  const filteredRuangList = masterRuangList.filter((r) => {



    if (selectedGedungFilter !== "Semua" && r.gedung !== selectedGedungFilter) return false;



    if (searchQuery.trim() && !r.nama.toLowerCase().includes(searchQuery.toLowerCase())) return false;



    return true;



  });







  return (



    <div



      className={`h-screen flex overflow-hidden antialiased font-sans transition-colors duration-200 ${



        darkMode ? "bg-slate-950 text-slate-100 dark" : "bg-[#f8fafc] text-slate-900"



      } selection:bg-blue-900 selection:text-white`}



    >



      {/* 1. SIDEBAR KIRI MODULAR (STASIONER & TIDAK IKUT TERSCROLL) */}



      <Sidebar



        sidebarOpen={sidebarOpen}



        setSidebarOpen={setSidebarOpen}



        activeMenu={activeMenu}



        setActiveMenu={setActiveMenu}



        currentRole={currentRole}



        switchRole={switchRole}



        pendingCount={permohonanList.filter((p) => p.status === "menunggu").length}



        darkMode={darkMode}



        onOpenSettings={() => setActiveMenu("pengaturan_sistem")}



        onToggleDarkMode={handleToggleDarkMode}



        studentProfile={studentProfile}



        onOpenProfileSetup={() => setProfileModalOpen(true)}



        onLogout={handleLogout}



      />







      {/* 2. AREA KONTEN UTAMA DENGAN INDEPENDENT SCROLL */}



      <div className="flex-1 flex flex-col h-screen overflow-y-auto min-w-0 scroll-smooth">



        {/* HEADER DASHBOARD ATAS MODULAR */}



        <Header



          sidebarOpen={sidebarOpen}



          setSidebarOpen={setSidebarOpen}



          activeMenu={activeMenu}



          currentRole={currentRole}



          switchRole={switchRole}



          darkMode={darkMode}



          onToggleDarkMode={handleToggleDarkMode}



          onOpenSettings={() => setActiveMenu("pengaturan_sistem")}



          currentTime={currentTime}

          studentProfile={studentProfile}

        />







        {/* Unified Floating Toast Notification (Success, Error, Info) */}



        {toast && (



          <div className="fixed top-5 right-5 z-[99999] max-w-md w-[calc(100%-2.5rem)] animate-in fade-in slide-in-from-top-4 duration-200 pointer-events-auto">



            <div



              className={`p-4 rounded-2xl shadow-2xl border flex items-start justify-between gap-3 backdrop-blur-md ${



                toast.type === "success"



                  ? "bg-emerald-950/95 text-white border-emerald-500 shadow-emerald-950/40"



                  : toast.type === "error"



                  ? "bg-rose-950/95 text-white border-rose-500 shadow-rose-950/40"



                  : "bg-blue-950/95 text-white border-blue-500 shadow-blue-950/40"



              }`}



            >



              <div className="flex items-start gap-3 min-w-0">



                <div



                  className={`size-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${



                    toast.type === "success"



                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-400/30"



                      : toast.type === "error"



                      ? "bg-rose-500/20 text-rose-400 border border-rose-400/30"



                      : "bg-blue-500/20 text-blue-400 border border-blue-400/30"



                  }`}



                >



                  {toast.type === "success" ? (



                    <CheckCircle2 className="size-5" />



                  ) : toast.type === "error" ? (



                    <AlertCircle className="size-5" />



                  ) : (



                    <Info className="size-5" />



                  )}



                </div>



                <div className="min-w-0">



                  <div className="font-extrabold text-xs tracking-wide uppercase font-heading">



                    {toast.type === "success"



                      ? "Berhasil Dilakukan"



                      : toast.type === "error"



                      ? "Terjadi Kendala / Gagal"



                      : "Informasi Sistem"}



                  </div>



                  <div className="text-xs text-slate-100 mt-0.5 leading-relaxed font-medium">



                    {toast.message}



                  </div>



                </div>



              </div>



              <button



                type="button"



                onClick={() => setToast(null)}



                className="size-7 rounded-lg hover:bg-white/10 text-white/80 hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"



              >



                <X className="size-4" />



              </button>



            </div>



          </div>



        )}







        {/* Konten Menu dengan Padding Responsif */}



        <main className="flex-1 p-3 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-16 min-w-0">



          



          {/* ========================================================================= */}



          {/* MENU 0: DASHBOARD PERSONAL SESUAI ROLE (MAHASISWA, KAHIM, DOSEN, SATPAM, ADMIN) */}



          {/* ========================================================================= */}



          {activeMenu === "dashboard" && (



            <div className="space-y-6 animate-fade-up">



              



              {/* 1. HEADER HERO DASHBOARD SESUAI ROLE */}



              <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 text-white shadow-md border border-blue-900/60 relative overflow-hidden">



                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">



                  <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4 min-w-0 flex-1">



                    <div className="size-11 sm:size-14 rounded-xl sm:rounded-2xl bg-white/10 border border-white/20 p-2 sm:p-2.5 flex items-center justify-center shrink-0 shadow-inner">



                      {currentRole === "mahasiswa" ? (



                        <GraduationCap className="size-6 sm:size-8 text-amber-400" />



                      ) : currentRole === "kahim" ? (



                        <Users className="size-6 sm:size-8 text-amber-400" />



                      ) : currentRole === "dosen_pembimbing" || currentRole === "pembina_hima" ? (



                        <UserCheck className="size-6 sm:size-8 text-amber-400" />



                      ) : currentRole === "satpam" ? (



                        <Shield className="size-6 sm:size-8 text-amber-400" />



                      ) : (



                        <ShieldAlert className="size-6 sm:size-8 text-amber-400" />



                      )}



                    </div>



                    <div className="min-w-0 flex-1">



                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1.5">



                        <span className="text-[9px] sm:text-[10px] font-black uppercase px-2 sm:px-2.5 py-0.5 rounded-full bg-amber-400 text-blue-950 shrink-0">



                          {currentRole === "mahasiswa"



                            ? "Mahasiswa UNS"



                            : currentRole === "kahim"



                            ? "Ketua Himpunan (Kahim)"



                            : currentRole === "dosen_pembimbing"



                            ? "Dosen Pembimbing TA & Kalab"



                            : currentRole === "pembina_hima"



                            ? "Dosen Pembina HIMA"



                            : currentRole === "satpam"



                            ? "Pos Keamanan Kampus"



                            : "Super Admin"}



                        </span>



                        <span className="text-[10px] sm:text-[11px] text-blue-200 flex items-center gap-1 font-mono shrink-0">



                          <Clock className="size-3 text-amber-300" /> {currentTime || "WIB"}



                        </span>



                      </div>



                      <h1 className="font-heading font-black text-sm sm:text-lg md:text-xl text-white leading-snug break-words">



                        {currentRole === "mahasiswa"



                          ? studentProfile.nama && studentProfile.nama !== studentProfile.email



                            ? `Selamat Datang, ${studentProfile.nama} (${studentProfile.nim || "Mahasiswa"})`



                            : `Selamat Datang, ${studentProfile.email || emailParam || "Mahasiswa UNS"}`



                          : currentRole === "kahim"



                          ? `Portal Ormawa — HIMA D3 Teknik Informatika`



                          : currentRole === "dosen_pembimbing"



                          ? `Panel Validasi — Darmawan Lahru Riatma, S.Kom., M.MT.`



                          : currentRole === "pembina_hima"



                          ? `Panel Pembina — Rifa Khoirunisa, M.Kom`



                          : currentRole === "satpam"



                          ? `Pos Komando Satpam & Keamanan Kampus Caruban`



                          : `Pusat Kendali Administrasi Sistem — IzinLab PASS`}



                      </h1>



                      <p className="text-[11px] sm:text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">



                        {currentRole === "mahasiswa"



                          ? `Sistem izin akses laboratorium riset tugas akhir dan praktikum mandiri di luar jam kuliah. Notifikasi otomatis terhubung ke WhatsApp ${studentProfile.no_wa ? `(${studentProfile.no_wa})` : "(Belum disetel)"}.`



                          : currentRole === "kahim"



                          ? `Kelola permohonan peminjaman ruang pertemuan dan aula untuk kegiatan organisasi mahasiswa terverifikasi pembina.`



                          : currentRole === "dosen_pembimbing"



                          ? `Validasi permohonan riset tugas akhir & praktikum lab mahasiswa bimbingan. Terhubung otomatis ke WAG Satpam dan WhatsApp mahasiswa.`



                          : currentRole === "pembina_hima"



                          ? `Verifikasi izin peminjaman ruang aula dan ruang pertemuan kegiatan Himpunan Mahasiswa D3 Teknik Informatika.`



                          : currentRole === "satpam"



                          ? `Pantau izin operasional lab/ruangan hari ini, verifikasi kartu identitas/KTM mahasiswa, dan kelola serah terima kunci gedung.`



                          : `Akses menyeluruh terhadap master data fasilitas, manajemen pengguna, role sistem, serta konfigurasi WhatsApp Gateway.`}



                      </p>







                      {/* Tombol Cepat Setup / Edit Profil Mahasiswa */}



                      {currentRole === "mahasiswa" && (



                        <div className="mt-2.5 flex items-center gap-2">



                          <button



                            type="button"



                            onClick={() => setProfileModalOpen(true)}



                            className="text-[10px] sm:text-[11px] font-bold px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-amber-300 flex items-center gap-1.5 transition-all cursor-pointer backdrop-blur-xs shadow-xs hover:-translate-y-0.5 active:translate-y-0"



                          >



                            <PenTool className="size-3 text-amber-400 shrink-0" />



                            <span>{studentProfile.prodi && studentProfile.no_wa ? "Edit / Lengkapi Data Profil" : "Setup Awal Data Mahasiswa"}</span>



                          </button>



                        </div>



                      )}



                    </div>



                  </div>







                  {/* Tombol Aksi Cepat di Banner (Full width di HP, rapi dan proporsional) */}



                  <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0 w-full md:w-auto mt-2 md:mt-0">



                    {canSeeAjukan && (



                      <button



                        onClick={() => {



                          if (currentRole === "kahim") setJenisIzin("acara_hima");



                          else setJenisIzin("praktikum_ta");



                          setActiveMenu("ajukan");



                        }}



                        className="liquid-glass-btn liquid-btn-gold w-full px-4 py-2.5 rounded-xl text-slate-950 text-xs font-black flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                      >



                        <Plus className="size-4" />



                        <span>{currentRole === "kahim" ? "Pinjam Ruang HIMA" : "Ajukan Izin Baru"}</span>



                      </button>



                    )}



                    <button



                      onClick={() => setActiveMenu(isMahasiswa ? "daftar_izin" : isDosen ? "verifikasi" : isSatpam ? "satpam" : "master_data")}



                      className="liquid-glass-btn w-full px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs font-bold flex items-center justify-center gap-2 backdrop-blur-md shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                    >



                      <ArrowRight className="size-4 text-amber-300" />



                      <span>{isMahasiswa ? "Lihat Status Saya" : isDosen ? "Panel Verifikasi" : isSatpam ? "Pos Check-In" : "Kelola Data"}</span>



                    </button>



                  </div>



                </div>







                {/* Garis Aksen Bawah Banner */}



                <div className="absolute -bottom-10 -right-10 size-48 rounded-full bg-blue-600/20 blur-2xl pointer-events-none" />



              </div>







              {/* 2. KARTU METRIK UTAMA LIQUID GLASS (4 STATS PER ROLE) */}



              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">



                {/* Stat 1 */}



                <div className="liquid-card p-3 sm:p-4 rounded-xl sm:rounded-2xl space-y-1 hover:-translate-y-0.5 transition-all">



                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 gap-1">



                    <span className="text-[10px] sm:text-[11px] font-bold line-clamp-1">



                      {isMahasiswa ? "Total Pengajuan" : isDosen ? "Antrean ACC" : isSatpam ? "Izin Hari Ini" : "Total Fasilitas"}



                    </span>



                    <FileText className="size-3.5 sm:size-4 text-blue-600 dark:text-cyan-400 shrink-0" />



                  </div>



                  <div className="font-heading font-black text-lg sm:text-xl text-slate-900 dark:text-white">



                    {isMahasiswa



                      ? filteredPermohonanByRole.length



                      : isDosen



                      ? filteredPermohonanByRole.filter((p) => p.status === "menunggu").length



                      : isSatpam



                      ? filteredPermohonanByRole.length



                      : 15}



                  </div>



                  <div className="text-[9px] sm:text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">



                    {isMahasiswa ? "Permohonan terdaftar" : isDosen ? "Perlu ditinjau" : isSatpam ? "Ruang terverifikasi" : "Lab, ruang & aula"}



                  </div>



                </div>







                {/* Stat 2 */}



                <div className="liquid-card p-3 sm:p-4 rounded-xl sm:rounded-2xl space-y-1 hover:-translate-y-0.5 transition-all">



                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 gap-1">



                    <span className="text-[10px] sm:text-[11px] font-bold line-clamp-1">



                      {isMahasiswa ? "Menunggu ACC" : isDosen ? "Izin Disetujui" : isSatpam ? "Sedang Digunakan" : "Total Pengajuan"}



                    </span>



                    <Clock className="size-3.5 sm:size-4 text-amber-500 shrink-0" />



                  </div>



                  <div className="font-heading font-black text-lg sm:text-xl text-amber-600 dark:text-amber-400">



                    {isMahasiswa



                      ? filteredPermohonanByRole.filter((p) => p.status === "menunggu").length



                      : isDosen



                      ? filteredPermohonanByRole.filter((p) => p.status === "disetujui" || p.status === "checkin" || p.status === "selesai").length



                      : isSatpam



                      ? filteredPermohonanByRole.filter((p) => p.status === "checkin").length



                      : permohonanList.length}



                  </div>



                  <div className="text-[9px] sm:text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">



                    {isMahasiswa ? "Verifikasi pembimbing" : isDosen ? "Gate pass terbit" : isSatpam ? "Di dalam gedung" : "Semua model"}



                  </div>



                </div>







                {/* Stat 3 */}



                <div className="liquid-card p-3 sm:p-4 rounded-xl sm:rounded-2xl space-y-1 hover:-translate-y-0.5 transition-all">



                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 gap-1">



                    <span className="text-[10px] sm:text-[11px] font-bold line-clamp-1">



                      {isMahasiswa ? "Izin ACC Siap" : isDosen ? "Praktikan" : isSatpam ? "Belum Ambil Kunci" : "Delivery WAG"}



                    </span>



                    <CheckCircle2 className="size-3.5 sm:size-4 text-emerald-600 dark:text-emerald-400 shrink-0" />



                  </div>



                  <div className="font-heading font-black text-lg sm:text-xl text-emerald-600 dark:text-emerald-400">



                    {isMahasiswa



                      ? filteredPermohonanByRole.filter((p) => p.status === "disetujui" || p.status === "checkin").length



                      : isDosen



                      ? 3



                      : isSatpam



                      ? filteredPermohonanByRole.filter((p) => p.status === "disetujui").length



                      : "100%"}



                  </div>



                  <div className="text-[9px] sm:text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">



                    {isMahasiswa ? "Surat & QR aktif" : isDosen ? "Aktif di lab" : isSatpam ? "Menunggu di pos" : "Terkirim ke WAG"}



                  </div>



                </div>







                {/* Stat 4 */}



                <div className="liquid-card p-3 sm:p-4 rounded-xl sm:rounded-2xl space-y-1 hover:-translate-y-0.5 transition-all">



                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 gap-1">



                    <span className="text-[10px] sm:text-[11px] font-bold line-clamp-1">



                      {isMahasiswa ? "No. WhatsApp" : isDosen ? "WAG Satpam" : isSatpam ? "Kunci Kembali" : "Pengguna"}



                    </span>



                    <MessageSquare className="size-3.5 sm:size-4 text-teal-600 dark:text-teal-400 shrink-0" />



                  </div>



                  <div className="font-heading font-black text-xs sm:text-sm text-slate-900 dark:text-white truncate pt-1 font-mono">



                    {isMahasiswa



                      ? mhsNoWaSetting || "Aktif"



                      : isDosen



                      ? "ONLINE"



                      : isSatpam



                      ? "1 Ruang Selesai"



                      : `${totalUsersCount} Pengguna`}



                  </div>



                  <div className="text-[9px] sm:text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">



                    {isMahasiswa ? "Auto-Save aktif" : isDosen ? "Bot resmi kampus" : isSatpam ? "Aman di pos" : "Civitas Terdaftar"}



                  </div>



                </div>



              </div>







              {/* 3. SECTION AKTIVITAS UTAMA SESUAI KEBUTUHAN ROLE */}



              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">



                



                {/* Kolom Kiri / Utama (2 Kolom): Permohonan & Pantauan Progres Stepper */}



                <div className="lg:col-span-2 space-y-4">



                  <div className="flex items-center justify-between">



                    <h2 className="font-heading font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">



                      <span>{isMahasiswa ? "Permohonan Izin Terkini & Alur Centang" : isDosen ? "Antrean Verifikasi Mendesak" : isSatpam ? "Status Ruangan & Akses Kunci Hari Ini" : "Aktivitas Permohonan Lintas Role"}</span>



                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300">



                        {filteredPermohonanByRole.length} Data



                      </span>



                    </h2>



                    <button



                      onClick={() => setActiveMenu(isMahasiswa ? "daftar_izin" : isDosen ? "verifikasi" : isSatpam ? "satpam" : "daftar_izin")}



                      className="liquid-glass-btn px-3 py-1 rounded-xl text-xs font-bold text-blue-700 dark:text-cyan-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 flex items-center gap-1 cursor-pointer transition-all"



                    >



                      <span>Lihat Selengkapnya</span>



                      <ArrowRight className="size-3.5" />



                    </button>



                  </div>







                  {filteredPermohonanByRole.length === 0 ? (



                    <div className="p-8 text-center liquid-card rounded-2xl space-y-2.5">



                      <FileText className="size-8 text-slate-400 mx-auto" />



                      <div className="font-bold text-xs text-slate-800 dark:text-slate-200">Belum Ada Data Permohonan Aktif</div>



                      <p className="text-[11px] text-slate-500 max-w-xs mx-auto">



                        Saat ini tidak ada permohonan yang memerlukan tindak lanjut pada akun ini.



                      </p>



                    </div>



                  ) : (



                    <div className="space-y-4">



                      {filteredPermohonanByRole.slice(0, 2).map((tiket) => {



                        const isApproved = tiket.status === "disetujui" || tiket.status === "checkin" || tiket.status === "selesai";



                        const isCheckin = tiket.status === "checkin" || tiket.status === "selesai";



                        const isSelesai = tiket.status === "selesai";
                    const isRejected = tiket.status === "ditolak";







                        return (



                          <div key={tiket.id} className="p-5 rounded-2xl liquid-card space-y-3.5 hover:-translate-y-0.5 transition-all">



                            <div className="flex items-center justify-between">



                              <div className="flex items-center gap-2">



                                <span className="text-[11px] font-mono font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">



                                  {tiket.noTiket}



                                </span>



                                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300">



                                  {tiket.jenisIzin === "praktikum_ta" ? "Praktikum / TA" : "Acara HIMA"}



                                </span>



                              </div>



                              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${



                                isApproved ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"



                              }`}>



                                {isSelesai ? "Selesai (Kunci Ditutup)" : isCheckin ? "Sedang Digunakan" : isApproved ? "Disetujui Pembimbing" : "Menunggu Validasi"}



                              </span>



                            </div>







                            {/* STEPPER DENGAN REL GARIS PENGHUBUNG KONTINU */}



                            <div className="p-3 bg-slate-50/70 dark:bg-slate-800/40 rounded-xl border border-slate-200/60 dark:border-slate-800 space-y-2 backdrop-blur-xs">



                              <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">



                                <span>Alur Progres:</span>



                                <span className={isApproved ? "text-emerald-600 font-extrabold" : "text-amber-600 font-extrabold"}>



                                  {isSelesai ? "Tuntas (100%)" : isCheckin ? "Check-In (85%)" : isApproved ? "ACC & Surat Terbit (75%)" : "Menunggu Dosen (25%)"}



                                </span>



                              </div>







                              <div className="relative flex items-center justify-between px-3 pt-1 pb-1">



                                {/* Garis Rel */}



                                <div className="absolute left-6 right-6 top-[15px] -translate-y-1/2 h-1 bg-slate-200 dark:bg-slate-700 z-0">



                                  <div



                                    className={`h-full transition-all duration-500 rounded-full ${



                                      isSelesai



                                        ? "w-full bg-emerald-600"



                                        : isCheckin



                                        ? "w-[85%] bg-blue-900 dark:bg-blue-600"



                                        : isApproved



                                        ? "w-[66%] bg-blue-900 dark:bg-blue-600"



                                        : "w-[15%] bg-amber-500"



                                    }`}



                                  />



                                </div>







                                <div className="relative z-10 flex flex-col items-center gap-1">



                                  <div className="size-6 rounded-full bg-blue-900 text-white text-[10px] font-bold flex items-center justify-center ring-4 ring-slate-50 dark:ring-slate-800 shadow-xs">



                                    <Check className="size-3 stroke-[3]" />



                                  </div>



                                  <span className="text-[9px] font-bold text-slate-700 dark:text-slate-300">Pengajuan</span>



                                </div>







                                <div className="relative z-10 flex flex-col items-center gap-1">



                                  <div className={`size-6 rounded-full text-[10px] font-bold flex items-center justify-center ring-4 ring-slate-50 dark:ring-slate-800 shadow-xs ${



                                    isApproved ? "bg-blue-900 text-white" : "bg-amber-400 text-slate-950 ring-2 ring-amber-300 animate-pulse"



                                  }`}>



                                    {isApproved ? <Check className="size-3 stroke-[3]" /> : "2"}



                                  </div>



                                  <span className="text-[9px] font-bold text-slate-700 dark:text-slate-300">ACC Dosen</span>



                                </div>







                                <div className="relative z-10 flex flex-col items-center gap-1">



                                  <div className={`size-6 rounded-full text-[10px] font-bold flex items-center justify-center ring-4 ring-slate-50 dark:ring-slate-800 shadow-xs ${



                                    isApproved ? "bg-blue-900 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-500"



                                  }`}>



                                    {isApproved ? <Check className="size-3 stroke-[3]" /> : "3"}



                                  </div>



                                  <span className="text-[9px] font-bold text-slate-700 dark:text-slate-300">WAG &amp; Surat</span>



                                </div>







                                <div className="relative z-10 flex flex-col items-center gap-1">



                                  <div className={`size-6 rounded-full text-[10px] font-bold flex items-center justify-center ring-4 ring-slate-50 dark:ring-slate-800 shadow-xs ${



                                    isSelesai ? "bg-emerald-700 text-white" : isCheckin ? "bg-amber-400 text-slate-950 ring-2 ring-amber-300" : "bg-slate-200 dark:bg-slate-700 text-slate-500"



                                  }`}>



                                    {isSelesai ? <Check className="size-3 stroke-[3]" /> : "4"}



                                  </div>



                                  <span className="text-[9px] font-bold text-slate-700 dark:text-slate-300">Satpam</span>



                                </div>







                                <div className="relative z-10 flex flex-col items-center gap-1">



                                  <div className={`size-6 rounded-full text-[10px] font-bold flex items-center justify-center ring-4 ring-slate-50 dark:ring-slate-800 shadow-xs ${



                                    isRejected ? "bg-red-600 text-white" : isSelesai ? "bg-emerald-600 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-500"



                                  }`}>



                                    {isRejected ? <XCircle className="size-3" /> : isSelesai ? <Check className="size-3 stroke-[3]" /> : "5"}



                                  </div>



                                  <span className="text-[9px] font-bold text-slate-700 dark:text-slate-300">Selesai</span>



                                </div>



                              </div>



                            </div>







                            <div>



                              <div className="font-heading font-extrabold text-xs text-slate-900 dark:text-white">



                                {tiket.ruang} ({tiket.gedung})



                              </div>



                              <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed truncate">



                                {tiket.agenda}



                              </p>



                            </div>







                            {/* Tombol Aksi di Kartu */}



                            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">



                              <span className="text-[10px] text-slate-500">



                                {tiket.tgl} &bull; {tiket.jam}



                              </span>



                              <div className="flex items-center gap-2">



                                {isApproved && (



                                  <button



                                    onClick={() => handleKirimWaMahasiswa(tiket)}



                                    className="liquid-glass-btn liquid-btn-emerald px-3 py-1.5 rounded-xl text-white text-[11px] font-bold flex items-center gap-1 shadow-xs cursor-pointer active:scale-95"



                                  >



                                    <Share2 className="size-3" />



                                    <span>Ke WA</span>



                                  </button>



                                )}



                                <button



                                  onClick={() => {



                                    setSelectedTicket(tiket);



                                    setQrModalOpen(true);



                                  }}



                                  className="liquid-glass-btn liquid-btn-primary px-3.5 py-1.5 rounded-xl text-white text-[11px] font-bold flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95"



                                >



                                  <FileCheck className="size-3 text-amber-400" />



                                  <span>Surat Resmi</span>



                                </button>



                              </div>



                            </div>



                          </div>



                        );



                      })}



                    </div>



                  )}



                </div>







                {/* Kolom Kanan (1 Kolom): SOP Jam Malam & Shortcut Layanan Cepat */}



                <div className="space-y-4">



                  {/* Card SOP Jam Malam */}



                  <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-3">



                    <div className="flex items-center gap-2 text-slate-900 dark:text-white font-heading font-extrabold text-xs">



                      <Clock className="size-4 text-amber-500" />



                      <span>Regulasi Jam Akses UNS Madiun</span>



                    </div>



                    <div className="space-y-2 text-xs">



                      <div className="p-3 rounded-xl bg-blue-50/60 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/60 space-y-1">



                        <div className="font-bold text-blue-950 dark:text-blue-200 text-[11px]">



                          Senin &ndash; Jumat (Hari Kerja):



                        </div>



                        <div className="text-slate-600 dark:text-slate-300 text-[11px]">



                          Jam <strong>17.20 s.d. 20.00 WIB</strong> (setelah perkuliahan reguler).



                        </div>



                      </div>



                      <div className="p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/60 space-y-1">



                        <div className="font-bold text-amber-950 dark:text-amber-200 text-[11px]">



                          Sabtu &amp; Minggu (Akhir Pekan):



                        </div>



                        <div className="text-slate-600 dark:text-slate-300 text-[11px]">



                          Jam <strong>08.00 s.d. 17.00 WIB</strong>.



                        </div>



                      </div>



                    </div>



                    <div className="text-[10px] text-slate-500 dark:text-slate-400 italic">



                      * Akses wajib berizin resmi melalui validasi pembimbing dan diteruskan ke pos satpam.



                    </div>



                  </div>







                  {/* Card Profil Akun & WhatsApp Terhubung */}



                  <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-3">



                    <div className="flex items-center justify-between">



                      <span className="font-heading font-extrabold text-xs text-slate-900 dark:text-white">



                        Profil Pengguna



                      </span>



                      <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">



                        SSO Aktif



                      </span>



                    </div>



                    <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">



                      <div>



                        <strong>Nama:</strong> {currentRole === "kahim" ? "Ahmad Fauzi" : isMahasiswa ? (formNama || "Mahasiswa Pemohon") : isDosen ? (currentRole === "pembina_hima" ? "Rifa Khoirunisa, M.Kom" : "Darmawan Lahru Riatma, S.Kom., M.MT.") : isSatpam ? "Regu Jaga Satpam Malam" : "Administrator Utama"}



                      </div>



                      <div>



                        <strong>NIM/NIP:</strong> {currentRole === "kahim" ? "V3423089" : isMahasiswa ? (formNim || "-") : isDosen ? (currentRole === "pembina_hima" ? "198905282024062001" : "1991091420200801") : "Ext. 102"}



                      </div>



                      <div>



                        <strong>Program Studi:</strong> {formProdi || "Sekolah Vokasi UNS"}



                      </div>



                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">



                        <span className="text-slate-500">Nomor WhatsApp:</span>



                        <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{formWa || mhsNoWaSetting || "-"}</span>



                      </div>



                    </div>



                  </div>







                  {/* Quick Shortcut Radar 15 Ruangan */}



                  <div



                    onClick={() => setActiveMenu("monitoring")}



                    className="p-4 rounded-2xl bg-gradient-to-r from-blue-900 to-blue-950 text-white cursor-pointer hover:shadow-md transition-all flex items-center justify-between"



                  >



                    <div className="flex items-center gap-3">



                      <Building2 className="size-5 text-amber-400" />



                      <div>



                        <div className="font-heading font-extrabold text-xs">Radar 15 Ruangan Kampus</div>



                        <div className="text-[10px] text-blue-200">Pantau ketersediaan lab &amp; aula</div>



                      </div>



                    </div>



                    <ArrowRight className="size-4 text-amber-400" />



                  </div>



                </div>



              </div>



            </div>



          )}







          {/* ========================================================================= */}



          {/* MENU 1: AJUKAN IZIN AKSES (Dua Model Pak Darmawan + Aturan Jam) */}



          {/* ========================================================================= */}



          {activeMenu === "ajukan" && (



            <div className="max-w-3xl mx-auto space-y-6 animate-fade-up">



              



              {/* Banner Aturan Jam Pak Darmawan */}



              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950 to-slate-900 text-white shadow-sm border border-blue-900/50">



                <div className="flex items-start gap-3.5">



                  <div className="size-10 rounded-xl bg-amber-400/20 border border-amber-400/40 p-2 text-amber-300 shrink-0 flex items-center justify-center">



                    <Clock className="size-6" />



                  </div>



                  <div className="space-y-1">



                    <h3 className="font-heading font-black text-sm text-white">



                      Ketentuan Jam Wajib Izin Akses (Regulasi UNS Madiun)



                    </h3>



                    <p className="text-xs text-slate-300 leading-relaxed">



                      Sesuai SOP Keamanan Kampus, akses di luar jadwal perkuliahan wajib berizin resmi:



                    </p>



                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1.5 text-xs">



                      <div className="p-2.5 rounded-xl bg-white/10 border border-white/15">



                        <div className="font-bold text-amber-300">- Senin - Jumat (Hari Kerja):</div>



                        <div className="text-slate-200">Jam <strong>17.15 s.d. 21.00 WIB</strong> (setelah jam perkuliahan reguler).</div>



                      </div>



                      <div className="p-2.5 rounded-xl bg-white/10 border border-white/15">



                        <div className="font-bold text-amber-300">- Sabtu &amp; Minggu (Akhir Pekan):</div>



                        <div className="text-slate-200">Jam <strong>08.00 s.d. 20.00 WIB</strong>.</div>



                      </div>



                    </div>



                  </div>



                </div>



              </div>







              {/* Visualisasi Alur Progres Perizinan (Sesuai Referensi Pengguna) */}



              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-3.5 transition-colors">



                <div className="flex items-center justify-between">



                  <div className="flex items-center gap-2">



                    <div className="size-2 rounded-full bg-blue-600 animate-ping" />



                    <span className="font-heading font-extrabold text-xs text-slate-900 dark:text-white uppercase tracking-wider">



                      Alur Tahapan Perizinan Akses



                    </span>



                  </div>



                  <span className="text-xs font-mono font-black text-blue-900 dark:text-cyan-300 bg-blue-50 dark:bg-blue-950/70 px-2.5 py-0.5 rounded-lg border border-blue-200 dark:border-blue-800">



                    Tahap 1 / 5 (20%)



                  </span>



                </div>







                {/* Progress Stepper Track */}



                <div className="relative flex items-center justify-between pt-1">



                  <div className="absolute left-6 right-6 top-4 -translate-y-1/2 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full z-0">



                    <div className="h-full bg-blue-900 dark:bg-blue-500 rounded-full w-[25%] transition-all duration-500" />



                  </div>







                  {/* Step 1: Sedang diisi */}



                  <div className="relative z-10 flex flex-col items-center gap-1.5">



                    <div className="size-8 rounded-full bg-blue-900 text-white flex items-center justify-center font-black text-xs ring-4 ring-blue-100 dark:ring-blue-950 shadow-xs">



                      1



                    </div>



                    <div className="text-center">



                      <div className="text-[11px] font-extrabold text-blue-950 dark:text-blue-200">Pengajuan Form</div>



                      <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold">Sedang Aktif</div>



                    </div>



                  </div>







                  {/* Step 2: Menunggu ACC */}



                  <div className="relative z-10 flex flex-col items-center gap-1.5">



                    <div className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 flex items-center justify-center font-bold text-xs ring-4 ring-white dark:ring-slate-900">



                      2



                    </div>



                    <div className="text-center">



                      <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Validasi Dosen</div>



                      <div className="text-[10px] text-slate-400">Kalab / Pembina</div>



                    </div>



                  </div>







                  {/* Step 3: WAG & Terbit Surat */}



                  <div className="relative z-10 flex flex-col items-center gap-1.5">



                    <div className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 flex items-center justify-center font-bold text-xs ring-4 ring-white dark:ring-slate-900">



                      3



                    </div>



                    <div className="text-center">



                      <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">WAG &amp; Surat</div>



                      <div className="text-[10px] text-slate-400">Notif Otomatis</div>



                    </div>



                  </div>







                  {/* Step 4: Pos Satpam */}



                  <div className="relative z-10 flex flex-col items-center gap-1.5">



                    <div className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 flex items-center justify-center font-bold text-xs ring-4 ring-white dark:ring-slate-900">



                      4



                    </div>



                    <div className="text-center">



                      <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Pos Satpam</div>



                      <div className="text-[10px] text-slate-400">Ambil Kunci</div>



                    </div>



                  </div>







                  {/* Step 5: Selesai */}



                  <div className="relative z-10 flex flex-col items-center gap-1.5">



                    <div className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 flex items-center justify-center font-bold text-xs ring-4 ring-white dark:ring-slate-900">



                      5



                    </div>



                    <div className="text-center">



                      <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Selesai</div>



                      <div className="text-[10px] text-slate-400">Kunci Kembali</div>



                    </div>



                  </div>



                </div>



              </div>







              {/* Card Form Utama */}



              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">



                



                {/* Header Form */}



                <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">



                  <div>



                    <h2 className="text-base font-extrabold font-heading text-slate-900 dark:text-white">



                      Pilih Model Permohonan Izin Akses



                    </h2>



                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">



                      Silakan pilih model izin sesuai kebutuhan kegiatan Anda:



                    </p>



                  </div>



                </div>







                <form onSubmit={handleAjukanSubmit} className="p-6 space-y-6 text-xs">



                  



                  {/* Selector 2 Model Izin Pak Darmawan */}



                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">



                    



                    {/* Model 1: Praktikum & Pengerjaan TA */}



                    <div



                      onClick={() => setJenisIzin("praktikum_ta")}



                      className={`liquid-glass-btn p-4 rounded-2xl border-2 cursor-pointer transition-all hover:-translate-y-0.5 active:translate-y-0 ${



                        jenisIzin === "praktikum_ta"



                          ? "border-blue-900 dark:border-blue-500 bg-blue-50/70 dark:bg-blue-950/50 shadow-md ring-2 ring-blue-900/10 dark:ring-blue-500/20 backdrop-blur-md"



                          : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white/70 dark:bg-slate-800/40 backdrop-blur-xs shadow-2xs"



                      }`}



                    >



                      <div className="flex items-center justify-between mb-2">



                        <div className="size-9 rounded-xl bg-blue-900 dark:bg-blue-700 text-white flex items-center justify-center shadow-xs">



                          <Laptop className="size-5" />



                        </div>



                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${



                          jenisIzin === "praktikum_ta" ? "bg-blue-900 text-white shadow-xs" : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"



                        }`}>



                          Model 1



                        </span>



                      </div>



                      <div className="font-heading font-extrabold text-xs text-blue-950 dark:text-blue-200">



                        Izin Praktikum &amp; Pengerjaan TA



                      </div>



                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">



                        Diajukan mahasiswa untuk riset TA &amp; praktikum. Melengkapi <strong>nama anggota mahasiswa lain</strong>. Validasi oleh <strong>Dosen Pembimbing</strong> &rarr; Notif WA ke Satpam.



                      </p>



                    </div>







                    {/* Model 2: Acara HIMA / Ruang Pertemuan & Aula */}



                    <div



                      onClick={() => setJenisIzin("acara_hima")}



                      className={`liquid-glass-btn p-4 rounded-2xl border-2 cursor-pointer transition-all hover:-translate-y-0.5 active:translate-y-0 ${



                        jenisIzin === "acara_hima"



                          ? "border-amber-600 dark:border-amber-500 bg-amber-50/70 dark:bg-amber-950/50 shadow-md ring-2 ring-amber-600/10 dark:ring-amber-500/20 backdrop-blur-md"



                          : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white/70 dark:bg-slate-800/40 backdrop-blur-xs shadow-2xs"



                      }`}



                    >



                      <div className="flex items-center justify-between mb-2">



                        <div className="size-9 rounded-xl bg-amber-600 dark:bg-amber-700 text-white flex items-center justify-center shadow-xs">



                          <Building2 className="size-5" />



                        </div>



                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${



                          jenisIzin === "acara_hima" ? "bg-amber-600 text-white shadow-xs" : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"



                        }`}>



                          Model 2



                        </span>



                      </div>



                      <div className="font-heading font-extrabold text-xs text-amber-950 dark:text-amber-200">



                        Pinjam Ruang Pertemuan / Aula HIMA



                      </div>



                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">



                        Diajukan oleh <strong>Kahim (Ketua Himpunan)</strong> untuk acara organisasi. Validasi oleh <strong>Dosen Pembina HIMA</strong> &rarr; Notif WA ke Satpam.



                      </p>



                    </div>



                  </div>







                  {/* Error Box */}



                  {formValidationError && (



                    <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200 flex items-start gap-2.5">



                      <AlertCircle className="size-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />



                      <div className="text-xs font-semibold leading-relaxed">



                        {formValidationError}



                      </div>



                    </div>



                  )}







                  {/* 1. Identitas Pemohon */}



                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3">



                    <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center justify-between">



                      <div className="flex items-center gap-1.5">



                        <CheckCircle2 className="size-3.5 text-blue-900 dark:text-blue-400" />



                        <span>Identitas Penanggung Jawab ({jenisIzin === "acara_hima" ? "Kahim" : "Mahasiswa Pemohon"})</span>



                      </div>



                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">SSO UNS Active</span>



                    </div>







                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">



                      <div>



                        <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">



                          NIM Mahasiswa (Vokasi) <span className="text-rose-500">*</span>



                        </label>



                        <input



                          type="text"



                          required



                          value={formNim}



                          onChange={(e) => setFormNim(e.target.value.toUpperCase())}



                          placeholder="Contoh: V3423001 (Wajib diawali 'V')"



                          className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold text-xs placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors uppercase tracking-wider"



                        />



                      </div>



                      <div>



                        <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">



                          Nama Lengkap Pemohon <span className="text-rose-500">*</span>



                        </label>



                        <input



                          type="text"



                          required



                          value={formNama}



                          onChange={(e) => setFormNama(e.target.value)}



                          placeholder="Masukkan nama lengkap pemohon"



                          className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold text-xs placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"



                        />



                      </div>



                      <div className="relative">



                        <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">



                          Program Studi <span className="text-rose-500">*</span>



                        </label>







                        {/* Custom UI/UX Dropdown Trigger Button */}



                        <button



                          type="button"



                          onClick={() => {



                            setProdiDropdownOpen(!prodiDropdownOpen);



                            setDosenDropdownOpen(false);



                            setRuangDropdownOpen(false);



                            setAnggotaProdiDropdownOpen(false);



                          }}



                          className={`w-full h-10 px-3.5 rounded-xl border-2 text-left flex items-center justify-between transition-all cursor-pointer shadow-2xs group ${



                            prodiDropdownOpen



                              ? "border-blue-900 dark:border-blue-500 bg-blue-50/40 dark:bg-blue-950/40 ring-2 ring-blue-900/10"



                              : "border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-blue-900 dark:hover:border-blue-500"



                          }`}



                        >



                          <div className="flex items-center gap-2.5 min-w-0">



                            <div className={`size-6 rounded-lg flex items-center justify-center shrink-0 ${



                              formProdi



                                ? "bg-blue-900 text-white shadow-2xs"



                                : "bg-slate-100 dark:bg-slate-700 text-slate-400"



                            }`}>



                              <GraduationCap className="size-3.5" />



                            </div>



                            <span className={`text-xs truncate ${formProdi ? "font-bold text-slate-900 dark:text-white" : "font-medium text-slate-400 dark:text-slate-500"}`}>



                              {formProdi || "-- Pilih Program Studi --"}



                            </span>



                          </div>



                          <ChevronDown className={`size-4 text-slate-500 dark:text-slate-400 transition-transform duration-200 shrink-0 ${prodiDropdownOpen ? "rotate-180 text-blue-900 dark:text-blue-400" : "group-hover:text-slate-800 dark:group-hover:text-slate-200"}`} />



                        </button>







                        {/* Custom UI/UX Dropdown Menu Popup */}



                        {prodiDropdownOpen && (



                          <>



                            <div



                              className="fixed inset-0 z-30"



                              onClick={() => setProdiDropdownOpen(false)}



                            />







                            <div className="absolute top-full left-0 right-0 mt-1.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl z-40 p-2 space-y-1 animate-fadeIn">



                              <div className="px-2.5 py-1.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">



                                <span>6 Program Studi Resmi UNS Madiun</span>



                                <span className="text-[9px] font-extrabold text-blue-900 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-md">



                                  Sekolah Vokasi



                                </span>



                              </div>



                              <div className="max-h-60 overflow-y-auto space-y-1 py-1">



                                {prodiList.map((p) => {



                                  const isD3 = p.startsWith("D3");



                                  const isD4 = p.startsWith("D4");



                                  const jenjang = isD3 ? "D3" : isD4 ? "D4" : "KAMPUS";



                                  const isSelected = formProdi === p;







                                  return (



                                    <button



                                      key={p}



                                      type="button"



                                      onClick={() => {



                                        setFormProdi(p);



                                        if (!inputProdiBaru) setInputProdiBaru(p);



                                        setProdiDropdownOpen(false);



                                      }}



                                      className={`w-full p-2.5 rounded-xl text-left flex items-center justify-between transition-all cursor-pointer ${



                                        isSelected



                                          ? "bg-blue-50 dark:bg-blue-950/60 border border-blue-300 dark:border-blue-800 text-blue-950 dark:text-blue-200 shadow-2xs"



                                          : "hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-transparent"



                                      }`}



                                    >



                                      <div className="flex items-center gap-2.5 min-w-0">



                                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md shrink-0 ${



                                          isD3



                                            ? "bg-blue-900 text-white"



                                            : isD4



                                            ? "bg-amber-500 text-slate-950 font-black"



                                            : "bg-emerald-700 text-white"



                                        }`}>



                                          {jenjang}



                                        </span>



                                        <div className="min-w-0">



                                          <div className={`text-xs truncate ${isSelected ? "font-extrabold text-blue-950 dark:text-white" : "font-semibold text-slate-900 dark:text-slate-200"}`}>



                                            {p}



                                          </div>



                                          <div className="text-[10px] text-slate-400 dark:text-slate-500">



                                            Sekolah Vokasi &bull; Kampus Caruban Madiun



                                          </div>



                                        </div>



                                      </div>



                                      {isSelected && (



                                        <div className="size-5 rounded-md bg-blue-900 dark:bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-2xs">



                                          <Check className="size-3.5" />



                                        </div>



                                      )}



                                    </button>



                                  );



                                })}



                              </div>



                            </div>



                          </>



                        )}



                      </div>



                      <div>



                        <div className="flex items-center justify-between mb-1">



                          <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">



                            No. WhatsApp Aktif <span className="text-rose-500">*</span>



                          </label>



                          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">



                            <Check className="size-3" /> Auto-Save Aktif



                          </span>



                        </div>



                        <input



                          type="tel"



                          required



                          value={formWa}



                          onChange={(e) => {



                            setFormWa(e.target.value);



                            setMhsNoWaSetting(e.target.value);



                          }}



                          placeholder="Contoh: 081234567890"



                          className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold text-xs placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"



                        />



                        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">



                          Nomor WhatsApp tersimpan otomatis ke akun pemohon untuk notifikasi izin resmi setelah di-ACC dosen.



                        </p>



                      </div>



                    </div>







                    {/* Jika Model 2 (HIMA), tampilkan nama organisasi */}



                    {jenisIzin === "acara_hima" && (



                      <div className="pt-2 border-t border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-3">



                        <div>



                          <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Nama Organisasi / HIMA</label>



                          <input



                            type="text"



                            required



                            value={formNamaHima}



                            onChange={(e) => setFormNamaHima(e.target.value)}



                            placeholder="Contoh: HIMA D3 Teknik Informatika"



                            className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold text-xs placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"



                          />



                        </div>



                        <div>



                          <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">Jabatan Pemohon</label>



                          <input



                            type="text"



                            required



                            value={formJabatanOrmawa}



                            onChange={(e) => setFormJabatanOrmawa(e.target.value)}



                            placeholder="Contoh: Ketua Himpunan (Kahim)"



                            className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold text-xs placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"



                          />



                        </div>



                      </div>



                    )}



                  </div>







                  {/* 2. KHUSUS MODEL 1: DAFTAR MAHASISWA LAIN YANG MENGGUNAKAN (Point 1 Pak Darmawan) */}



                  {jenisIzin === "praktikum_ta" && (



                    <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 space-y-3">



                      <div className="flex items-center justify-between">



                        <div>



                          <div className="font-heading font-extrabold text-xs text-blue-950 dark:text-blue-200 flex items-center gap-1.5">



                            <Users className="size-4 text-blue-900 dark:text-blue-400" />



                            <span>Daftar Mahasiswa Lain yang Ikut Menggunakan Ruang / Lab</span>



                          </div>



                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">



                            Lengkapi nama &amp; NIM seluruh rekan tim praktikan / peneliti TA yang berada di ruangan.



                          </p>



                        </div>



                        <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-200 font-bold text-[10px]">



                          Total: {1 + anggotaList.length} Orang



                        </span>



                      </div>







                      {/* Tabel Anggota Lain */}



                      <div className="space-y-2">



                        {/* Baris Pemohon (Otomatis) */}



                        <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between">



                          <div className="flex items-center gap-2">



                            <span className="size-5 rounded-full bg-blue-900 dark:bg-blue-700 text-white text-[10px] font-bold flex items-center justify-center">



                              1



                            </span>



                            <div>



                              <span className="font-bold text-slate-900 dark:text-white">{formNama || "(Nama Pemohon)"}</span>



                              <span className="text-slate-500 dark:text-slate-400 ml-1.5">({formNim || "NIM Pemohon"})</span>



                            </div>



                          </div>



                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300">



                            Ketua / Pemohon Utama



                          </span>



                        </div>







                        {/* Anggota Tambahan */}



                        {anggotaList.map((mhs, idx) => (



                          <div key={idx} className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between">



                            <div className="flex items-center gap-2">



                              <span className="size-5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-[10px] font-bold flex items-center justify-center">



                                {idx + 2}



                              </span>



                              <div>



                                <span className="font-bold text-slate-900 dark:text-white">{mhs.nama}</span>



                                <span className="text-slate-500 dark:text-slate-400 ml-1.5">({mhs.nim} - {mhs.prodi})</span>



                              </div>



                            </div>



                            <button



                              type="button"



                              onClick={() => handleHapusAnggota(idx)}



                              className="text-rose-600 dark:text-rose-400 hover:text-rose-800 dark:hover:text-rose-300 p-1 transition-colors"



                              title="Hapus Anggota"



                            >



                              <Trash2 className="size-4" />



                            </button>



                          </div>



                        ))}



                      </div>







                      {/* Form Tambah Anggota */}



                      <div className="pt-2 border-t border-blue-200/70 dark:border-blue-900/60">



                        <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">



                          + Tambah Mahasiswa Lain:



                        </div>



                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">



                          <div className="sm:col-span-3">



                            <input



                              type="text"



                              placeholder="NIM (Contoh: V3423014)"



                              value={inputNimBaru}



                              onChange={(e) => setInputNimBaru(e.target.value.toUpperCase())}



                              className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors uppercase tracking-wider"



                            />



                          </div>



                          <div className="sm:col-span-4">



                            <input



                              type="text"



                              placeholder="Nama Lengkap Mahasiswa"



                              value={inputNamaBaru}



                              onChange={(e) => setInputNamaBaru(e.target.value)}



                              className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"



                            />



                          </div>



                          <div className="sm:col-span-3 relative">



                            <button



                              type="button"



                              onClick={() => {



                                setAnggotaProdiDropdownOpen(!anggotaProdiDropdownOpen);



                                setProdiDropdownOpen(false);



                                setDosenDropdownOpen(false);



                                setRuangDropdownOpen(false);



                              }}



                              className={`w-full h-10 px-3 rounded-xl border-2 text-left flex items-center justify-between transition-all cursor-pointer shadow-2xs ${



                                anggotaProdiDropdownOpen



                                  ? "border-blue-900 dark:border-blue-500 bg-blue-50/40 dark:bg-blue-950/40 ring-2 ring-blue-900/10"



                                  : "border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-blue-900 dark:hover:border-blue-500"



                              }`}



                            >



                              <div className="flex items-center gap-2 min-w-0">



                                <GraduationCap className="size-3.5 text-blue-900 dark:text-blue-400 shrink-0" />



                                <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">



                                  {inputProdiBaru || formProdi || prodiList[0]}



                                </span>



                              </div>



                              <ChevronDown className={`size-3.5 text-slate-500 dark:text-slate-400 shrink-0 transition-transform duration-200 ${anggotaProdiDropdownOpen ? "rotate-180 text-blue-900 dark:text-blue-400" : ""}`} />



                            </button>







                            {anggotaProdiDropdownOpen && (



                              <>



                                <div



                                  className="fixed inset-0 z-30"



                                  onClick={() => setAnggotaProdiDropdownOpen(false)}



                                />



                                <div className="absolute bottom-full left-0 right-0 mb-1.5 sm:bottom-auto sm:top-full sm:mt-1.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl z-40 p-1.5 space-y-1 animate-fadeIn">



                                  <div className="px-2.5 py-1 text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">



                                    Pilih Program Studi Anggota



                                  </div>



                                  <div className="max-h-48 overflow-y-auto space-y-0.5 py-0.5">



                                    {prodiList.map((p) => {



                                      const isSelected = (inputProdiBaru || formProdi || prodiList[0]) === p;



                                      return (



                                        <button



                                          key={p}



                                          type="button"



                                          onClick={() => {



                                            setInputProdiBaru(p);



                                            setAnggotaProdiDropdownOpen(false);



                                          }}



                                          className={`w-full p-2 rounded-lg text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${



                                            isSelected



                                              ? "bg-blue-50 dark:bg-blue-950/60 text-blue-950 dark:text-blue-200 font-bold"



                                              : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"



                                          }`}



                                        >



                                          <span className="truncate">{p}</span>



                                          {isSelected && <Check className="size-3.5 text-blue-900 dark:text-blue-400 shrink-0" />}



                                        </button>



                                      );



                                    })}



                                  </div>



                                </div>



                              </>



                            )}



                          </div>



                          <div className="sm:col-span-2">



                            <button



                              type="button"



                              onClick={handleTambahAnggota}



                              className="w-full liquid-glass-btn liquid-btn-primary h-10 px-3 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                            >



                              <Plus className="size-4 text-amber-300 shrink-0" />



                              <span>Tambah</span>



                            </button>



                          </div>



                        </div>



                      </div>



                    </div>



                  )}







                  {/* 3. PILIHAN DOSEN PEMBIMBING (Point 2 Pak Darmawan) - CUSTOM SLEEK SELECTOR */}



                  <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 space-y-3">



                    <div className="flex items-center justify-between">



                      <label className="text-[11px] font-extrabold text-amber-950 dark:text-amber-200 block">



                        {jenisIzin === "praktikum_ta"



                          ? "Pilih Dosen Pembimbing Tugas Akhir / Praktikum *"



                          : "Pilih Dosen Pembina HIMA / Ormawa *"}



                      </label>



                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-200/70 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200">



                        Verifikator Resmi



                      </span>



                    </div>







                    {/* Custom Dosen Selector Card */}



                    <div className="relative">



                      <button



                        type="button"



                        onClick={() => {



                          setDosenDropdownOpen(!dosenDropdownOpen);



                          setProdiDropdownOpen(false);



                          setRuangDropdownOpen(false);



                          setAnggotaProdiDropdownOpen(false);



                        }}



                        className="w-full p-3 rounded-xl border-2 border-amber-300 dark:border-amber-700/80 bg-white dark:bg-slate-800 text-left flex items-center justify-between hover:border-amber-500 transition-all cursor-pointer shadow-2xs"



                      >



                        {(() => {



                          const eligibleDosen = dosenList.filter((d) =>



                            jenisIzin === "praktikum_ta"



                              ? d.role === "dosen_pembimbing"



                              : d.role === "pembina_hima"



                          );







                          const curDosen = eligibleDosen.find((d) => d.nip === formDosenNip) || eligibleDosen[0];







                          if (!curDosen) {



                            return (



                              <div className="flex items-center gap-3 min-w-0">



                                <div className="size-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center shrink-0 shadow-2xs">



                                  <GraduationCap className="size-5" />



                                </div>



                                <div className="min-w-0">



                                  <div className="font-extrabold text-xs text-rose-600 dark:text-rose-400 truncate">



                                    Belum Ada Dosen Ditugaskan



                                  </div>



                                  <div className="text-[11px] text-slate-500 truncate">



                                    Wajib diset role-nya oleh Admin pada Data Users



                                  </div>



                                </div>



                              </div>



                            );



                          }







                          const displayNama = (curDosen.nama || "Dosen Verifikator").replace(/^Dr\.\s+(?=Darmawan)/i, "");



                          return (



                            <div className="flex items-center gap-3 min-w-0">



                              <div className="size-9 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0 shadow-2xs">



                                <GraduationCap className="size-5" />



                              </div>



                              <div className="min-w-0">



                                <div className="font-extrabold text-xs text-slate-900 dark:text-white truncate flex items-center gap-2">



                                  <span>{displayNama}</span>



                                  <span className="text-[9px] px-1.5 py-0.5 rounded font-bold bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-100">



                                    {curDosen.role === "dosen_pembimbing" ? "Pembimbing TA" : "Pembina HIMA"}



                                  </span>



                                </div>



                                <div className="text-[11px] text-amber-800 dark:text-amber-300/90 truncate">



                                  {curDosen.jabatan || (curDosen.role === "dosen_pembimbing" ? "Dosen Pembimbing TA & Riset Kalab" : "Dosen Pembina HIMA")} • NIP: {curDosen.nip || formDosenNip}



                                </div>



                              </div>



                            </div>



                          );



                        })()}



                        <ChevronDown className={`size-4 text-amber-700 dark:text-amber-400 transition-transform ${dosenDropdownOpen ? "rotate-180" : ""}`} />



                      </button>







                      {/* Dropdown Options with Search Box and Guaranteed Scroll */}



                      {dosenDropdownOpen && (



                        <>



                          <div



                            className="fixed inset-0 z-30"



                            onClick={() => {



                              setDosenDropdownOpen(false);



                              setDosenSearchQuery("");



                            }}



                          />



                          <div className="absolute top-full left-0 right-0 mt-1.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl z-40 p-2.5 space-y-2 animate-fadeIn">



                            {/* Search Box untuk Dosen yang telah diset rolenya */}



                            <div className="relative">



                              <Search className="size-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />



                              <input



                                type="text"



                                value={dosenSearchQuery}



                                onChange={(e) => setDosenSearchQuery(e.target.value)}



                                placeholder="Cari nama dosen, gelar, atau NIP..."



                                className="w-full text-xs pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-amber-500"



                              />



                            </div>



                            <div className="px-1 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center justify-between">



                              <span>



                                {jenisIzin === "praktikum_ta"



                                  ? "Dosen Pembimbing TA (Diset Admin)"



                                  : "Dosen Pembina HIMA (Diset Admin)"}



                              </span>



                              <span className="text-amber-700 dark:text-amber-400 font-mono font-bold">



                                {dosenList.filter((d) => (jenisIzin === "praktikum_ta" ? d.role === "dosen_pembimbing" : d.role === "pembina_hima")).length} Dosen Ditugaskan



                              </span>



                            </div>



                            {/* List Container dengan Scrollbar Terlihat dan Rapi */}



                            <div 



                              className="overflow-y-auto space-y-1 p-0.5 custom-scrollbar"



                              style={{ maxHeight: "250px" }}



                            >



                              {(() => {



                                const eligibleDosen = dosenList



                                  .filter((d) => {



                                    const isAssigned = jenisIzin === "praktikum_ta"



                                      ? d.role === "dosen_pembimbing"



                                      : d.role === "pembina_hima";



                                    if (!isAssigned) return false;







                                    if (!dosenSearchQuery) return true;



                                    const q = dosenSearchQuery.toLowerCase();



                                    return (



                                      d.nama.toLowerCase().includes(q) ||



                                      (d.nip && d.nip.toLowerCase().includes(q)) ||



                                      (d.jabatan && d.jabatan.toLowerCase().includes(q))



                                    );



                                  })



                                  .sort((a, b) => a.nama.localeCompare(b.nama));







                                if (eligibleDosen.length === 0) {



                                  return (



                                    <div className="p-4 text-center space-y-1 bg-amber-50/50 dark:bg-amber-950/20 rounded-xl border border-dashed border-amber-200 dark:border-amber-900/60">



                                      <div className="text-xs font-bold text-amber-900 dark:text-amber-200">



                                        Belum Ada Dosen Ditugaskan



                                      </div>



                                      <p className="text-[11px] text-amber-800/80 dark:text-amber-400/80 leading-relaxed">



                                        {jenisIzin === "praktikum_ta"



                                          ? "Dosen belum diset sebagai Dosen Pembimbing TA oleh Admin. Buka menu Data Users untuk menugaskan role."



                                          : "Dosen belum diset sebagai Dosen Pembina HIMA oleh Admin. Buka menu Data Users untuk menugaskan role."}



                                      </p>



                                    </div>



                                  );



                                }







                                return eligibleDosen.map((d) => {



                                  const cleanName = d.nama.replace(/^Dr\.\s+(?=Darmawan)/i, "");



                                  const isSelected = formDosenNip === d.nip;



                                  return (



                                    <button



                                      key={d.nip || d.nama}



                                      type="button"



                                      onClick={() => {



                                        setFormDosenNip(d.nip);



                                        setDosenDropdownOpen(false);



                                        setDosenSearchQuery("");



                                      }}



                                      className={`w-full p-2.5 rounded-xl text-left flex items-center justify-between transition-colors cursor-pointer ${



                                        isSelected



                                          ? "bg-blue-50 dark:bg-blue-950/60 border border-blue-300 dark:border-blue-800"



                                          : "hover:bg-slate-100 dark:hover:bg-slate-800"



                                      }`}



                                    >



                                      <div className="min-w-0 pr-2">



                                        <div className="font-bold text-xs text-slate-900 dark:text-white truncate flex items-center gap-1.5">



                                          <span>{cleanName}</span>



                                          {d.role === "dosen_pembimbing" && (



                                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-blue-100 dark:bg-blue-900/60 text-blue-900 dark:text-blue-200 font-bold shrink-0">



                                              Pembimbing TA



                                            </span>



                                          )}



                                          {d.role === "pembina_hima" && (



                                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 font-bold shrink-0">



                                              Pembina HIMA



                                            </span>



                                          )}



                                        </div>



                                        <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">



                                          {d.jabatan} • NIP: {d.nip}



                                        </div>



                                      </div>



                                      {isSelected && <Check className="size-4 text-blue-900 dark:text-cyan-400 shrink-0" />}



                                    </button>



                                  );



                                });



                              })()}



                            </div>



                          </div>



                        </>



                      )}



                    </div>







                    <div className="text-[11px] text-amber-900/80 dark:text-amber-300/80 leading-relaxed">



                      <em>Persetujuan ada di Dosen Pembimbing yang Anda pilih. Setelah divalidasi, sistem akan otomatis mengirim notifikasi ke WAG Satpam/Security.</em>



                    </div>



                  </div>







                  {/* 4. PILIH RUANGAN & WAKTU - CUSTOM SLEEK SELECTOR */}



                  <div className="space-y-4">



                    <div>



                      <div className="flex items-center justify-between mb-1.5">



                        <label className="text-xs font-bold text-slate-900 dark:text-slate-200">



                          Pilih Ruang / Fasilitas Dituju <span className="text-rose-500">*</span>



                        </label>



                        <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">



                          15 Ruangan Kampus Caruban



                        </span>



                      </div>







                      {/* Custom Ruang Selector Card */}



                      <div className="relative">



                        <button



                          type="button"



                          onClick={() => {



                            setRuangDropdownOpen(!ruangDropdownOpen);



                            setProdiDropdownOpen(false);



                            setDosenDropdownOpen(false);



                            setAnggotaProdiDropdownOpen(false);



                          }}



                          className="w-full p-3 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-left flex items-center justify-between hover:border-blue-900 dark:hover:border-blue-500 transition-all cursor-pointer shadow-2xs"



                        >



                          {(() => {



                            const currentR = masterRuangList.find((r) => r.id === formRuangId) || masterRuangList[0];



                            return (



                              <div className="flex items-center gap-3 min-w-0">



                                <div className={`size-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${



                                  currentR.gedung === "GEDUNG BIRU"



                                    ? "bg-blue-100 dark:bg-blue-900/50 text-blue-900 dark:text-blue-300"



                                    : "bg-amber-100 dark:bg-amber-900/50 text-amber-900 dark:text-amber-300"



                                }`}>



                                  <Building2 className="size-4" />



                                </div>



                                <div className="min-w-0">



                                  <div className="font-extrabold text-xs text-slate-900 dark:text-white truncate flex items-center gap-2">



                                    <span>{currentR.nama}</span>



                                    <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${



                                      currentR.gedung === "GEDUNG BIRU"



                                        ? "bg-blue-900 text-white"



                                        : "bg-amber-500 text-slate-950 font-black"



                                    }`}>



                                      {currentR.gedung}



                                    </span>



                                  </div>



                                  <div className="text-[11px] text-slate-500 dark:text-slate-400">



                                    Kapasitas: {currentR.kursi} Kursi &bull; {currentR.kategori.toUpperCase()}



                                  </div>



                                </div>



                              </div>



                            );



                          })()}



                          <ChevronDown className={`size-4 text-slate-600 dark:text-slate-400 transition-transform ${ruangDropdownOpen ? "rotate-180" : ""}`} />



                        </button>







                        {/* Ruang Options Dropdown */}



                        {ruangDropdownOpen && (



                          <>



                            <div



                              className="fixed inset-0 z-30"



                              onClick={() => setRuangDropdownOpen(false)}



                            />



                            <div className="absolute top-full left-0 right-0 mt-1.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl z-40 p-2 max-h-60 overflow-y-auto space-y-1 animate-fadeIn">



                              {masterRuangList.filter((r) =>



                                jenisIzin === "praktikum_ta" ? r.kategori === "lab" : r.kategori !== "lab"



                              ).map((r) => (



                                <button



                                  key={r.id}



                                  type="button"



                                  onClick={() => {



                                    setFormRuangId(r.id);



                                    setRuangDropdownOpen(false);



                                  }}



                                  className={`w-full p-2.5 rounded-xl text-left flex items-center justify-between transition-colors cursor-pointer ${



                                    formRuangId === r.id



                                      ? "bg-blue-50 dark:bg-blue-950/60 border border-blue-300 dark:border-blue-800"



                                      : "hover:bg-slate-100 dark:hover:bg-slate-800"



                                  }`}



                                >



                                  <div>



                                    <div className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">



                                      <span>{r.nama}</span>



                                      <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400">({r.gedung})</span>



                                    </div>



                                    <div className="text-[10px] text-slate-500 dark:text-slate-400">



                                      Kapasitas {r.kursi} Kursi &bull; {r.papanTulis ? "Papan Tulis" : "LCD TV"} &bull; {r.proyektor ? "Proyektor" : ""}



                                    </div>



                                  </div>



                                  {formRuangId === r.id && <Check className="size-4 text-blue-900 dark:text-blue-400" />}



                                </button>



                              ))}



                            </div>



                          </>



                        )}



                      </div>



                    </div>







                    {/* Status SOP & Penguncian Jam Otomatis Sesuai Hari */}



                    <div className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 transition-colors ${



                      isDateWeekend(formTgl)



                        ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200"



                        : "bg-blue-50 dark:bg-blue-950/30 border-blue-300 dark:border-blue-800 text-blue-900 dark:text-blue-200"



                    }`}>



                      <Clock className="size-4 shrink-0 mt-0.5" />



                      <div className="leading-snug">



                        <div className="font-bold flex items-center gap-2">



                          <span>{isDateWeekend(formTgl) ? "SOP Akhir Pekan (Sabtu - Minggu)" : "SOP Hari Kerja (Senin - Jumat)"}</span>



                          <span className="text-[10px] px-2 py-0.5 rounded-full font-black uppercase tracking-wider bg-white/80 dark:bg-slate-900/80">



                            {isDateWeekend(formTgl) ? "08.00 - 20.00 WIB" : "17.15 - 21.00 WIB"}



                          </span>



                        </div>



                        <div className="text-[11px] opacity-90 mt-0.5">



                          {isDateWeekend(formTgl)



                            ? "Akses laboratorium resmi akhir pekan dibuka mulai pukul 08.00 s.d. maksimal 20.00 WIB (Terkunci otomatis)."



                            : "Akses luar jam kuliah resmi hari kerja hanya diperbolehkan pukul 17.15 s.d. maksimal 21.00 WIB (Terkunci otomatis)."}



                        </div>



                      </div>



                    </div>







                    {/* Waktu & Tanggal */}



                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">



                      <div>



                        <label className="text-xs font-bold text-slate-900 dark:text-slate-200 block mb-1">



                          Tanggal Izin <span className="text-rose-500">*</span>



                        </label>



                        <input



                          type="date"



                          required



                          value={formTgl}



                          onChange={(e) => setFormTgl(e.target.value)}



                          className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold [color-scheme:light] dark:[color-scheme:dark] focus:border-cyan-400 focus:outline-none transition-colors"



                        />



                      </div>



                      <div>



                        <label className="text-xs font-bold text-slate-900 dark:text-slate-200 block mb-1">



                          Jam Mulai <span className="text-rose-500">*</span>



                        </label>



                        <input



                          type="time"



                          required



                          min={isDateWeekend(formTgl) ? "08:00" : "17:15"}



                          max={isDateWeekend(formTgl) ? "19:30" : "19:45"}



                          value={formJamMulai}



                          onChange={(e) => handleFormJamMulaiChange(e.target.value)}



                          className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold [color-scheme:light] dark:[color-scheme:dark] focus:border-cyan-400 focus:outline-none transition-colors"



                        />



                      </div>



                      <div>



                        <label className="text-xs font-bold text-slate-900 dark:text-slate-200 block mb-1">



                          Jam Selesai <span className="text-rose-500">*</span>



                        </label>



                        <input



                          type="time"



                          required



                          min={formJamMulai || (isDateWeekend(formTgl) ? "08:30" : "17:30")}



                          max="20:00"



                          value={formJamSelesai}



                          onChange={(e) => handleFormJamSelesaiChange(e.target.value)}



                          className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold [color-scheme:light] dark:[color-scheme:dark] focus:border-cyan-400 focus:outline-none transition-colors"



                        />



                      </div>



                    </div>







                    {/* Quick Preset Waktu Sesuai SOP (Dinamis Hari Kerja vs Akhir Pekan) */}



                    <div className="flex items-center gap-1.5 flex-wrap text-[10px] pt-1">



                      <span className="text-slate-500 dark:text-slate-400 font-semibold">Preset Jam SOP:</span>



                      {!isDateWeekend(formTgl) ? (



                        <>



                          <button



                            type="button"



                            onClick={() => {



                              setFormJamMulai("17:15");



                              setFormJamSelesai("20:00");



                            }}



                            className="px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-900/60 bg-blue-50/80 dark:bg-blue-950/40 hover:bg-blue-100 text-blue-900 dark:text-blue-200 font-bold transition-colors cursor-pointer"



                          >



                            17.15 - 20.00 WIB (Sesi Sore)



                          </button>



                          <button



                            type="button"



                            onClick={() => {



                              setFormJamMulai("17:15");



                              setFormJamSelesai("21:00");



                            }}



                            className="px-2.5 py-1 rounded-lg border border-blue-300 dark:border-blue-800 bg-blue-100/70 dark:bg-blue-900/50 hover:bg-blue-200 text-blue-950 dark:text-white font-black transition-colors cursor-pointer"



                          >



                            17.15 - 21.00 WIB (Sesi Penuh Malam - Maks)



                          </button>



                          <span className="text-slate-400 text-[10px] italic">



                            (Preset akhir pekan terkunci pada hari kerja)



                          </span>



                        </>



                      ) : (



                        <>



                          <button



                            type="button"



                            onClick={() => {



                              setFormJamMulai("08:00");



                              setFormJamSelesai("12:00");



                            }}



                            className="px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/80 dark:bg-emerald-950/40 hover:bg-emerald-100 text-emerald-900 dark:text-emerald-200 font-bold transition-colors cursor-pointer"



                          >



                            08.00 - 12.00 WIB (Weekend Pagi)



                          </button>



                          <button



                            type="button"



                            onClick={() => {



                              setFormJamMulai("13:00");



                              setFormJamSelesai("17:00");



                            }}



                            className="px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/80 dark:bg-emerald-950/40 hover:bg-emerald-100 text-emerald-900 dark:text-emerald-200 font-bold transition-colors cursor-pointer"



                          >



                            13.00 - 17.00 WIB (Weekend Siang)



                          </button>



                          <button



                            type="button"



                            onClick={() => {



                              setFormJamMulai("08:00");



                              setFormJamSelesai("20:00");



                            }}



                            className="px-2.5 py-1 rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-100/70 dark:bg-emerald-900/50 hover:bg-emerald-200 text-emerald-950 dark:text-white font-black transition-colors cursor-pointer"



                          >



                            08.00 - 20.00 WIB (Weekend Penuh - Maks)



                          </button>



                        </>



                      )}



                    </div>







                    {/* Deteksi Real-Time Bentrok Okupansi */}



                    {(() => {



                      const currentR = masterRuangList.find((r) => r.id === formRuangId) || masterRuangList[0];



                      const roomBookedOnDate = permohonanList.find(



                        (p) =>



                          p.tgl === formTgl &&



                          (p.ruang.toLowerCase() === currentR.nama.toLowerCase() || p.ruang.toLowerCase().includes(currentR.nama.toLowerCase())) &&



                          (p.status === "disetujui" || p.status === "checkin" || p.status === "menunggu")



                      );



                      if (roomBookedOnDate) {



                        return (



                          <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-800 dark:text-rose-300 flex items-center gap-2.5">



                            <AlertTriangle className="size-4 shrink-0 text-rose-600 dark:text-rose-400" />



                            <div>



                              <strong>Peringatan Okupansi:</strong> Ruangan <strong>{currentR.nama}</strong> telah dipesan oleh <strong>{roomBookedOnDate.nama}</strong> ({roomBookedOnDate.nim}) untuk sesi <strong>{roomBookedOnDate.jam}</strong> pada tanggal {formTgl}. Silakan pilih ruangan lain atau ganti tanggal peminjaman.



                            </div>



                          </div>



                        );



                      }



                      return null;



                    })()}



                  </div>







                  {/* Fasilitas Tambahan yang Dibutuhkan */}



                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-3">



                    <div className="flex items-center justify-between">



                      <label className="text-xs font-bold text-slate-900 dark:text-slate-200 flex items-center gap-2">



                        <Layers className="size-4 text-blue-900 dark:text-cyan-400" />



                        <span>Fasilitas Tambahan yang Dibutuhkan (Opsional)</span>



                      </label>



                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">



                        Pilih perlengkapan penunjang acara / riset



                      </span>



                    </div>







                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">



                      {[



                        "Sound System & Mic Wireless",



                        "Proyektor & Layar Lebar",



                        "Podium & Meja Pembicara",



                        "Kursi Tambahan Peserta",



                        "Papan Tulis / Whiteboard",



                        "Koneksi Internet LAN / Zoom",



                        "AC & Sirkulasi Udara Tambahan",



                        "Perekaman & Dokumentasi Acara",



                      ].map((item) => {



                        const isChecked = fasilitasTambahan.includes(item);



                        return (



                          <label



                            key={item}



                            className={`p-2.5 rounded-xl border flex items-center gap-2.5 cursor-pointer transition-all select-none ${



                              isChecked



                                ? "bg-blue-50 dark:bg-blue-950/60 border-blue-400 dark:border-blue-600 text-blue-950 dark:text-blue-200 font-bold shadow-2xs"



                                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300"



                            }`}



                          >



                            <input



                              type="checkbox"



                              checked={isChecked}



                              onChange={(e) => {



                                if (e.target.checked) {



                                  setFasilitasTambahan([...fasilitasTambahan, item]);



                                } else {



                                  setFasilitasTambahan(fasilitasTambahan.filter((f) => f !== item));



                                }



                              }}



                              className="size-4 rounded text-blue-900 focus:ring-blue-900 cursor-pointer"



                            />



                            <span className="text-[11px] font-medium flex-1">{item}</span>



                          </label>



                        );



                      })}



                    </div>







                    <div>



                      <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">



                        Catatan Khusus Kebutuhan Fasilitas:



                      </label>



                      <input



                        type="text"



                        placeholder="Contoh: Butuh meja registrasi di depan pintu masuk & kabel roll 15 meter"



                        value={catatanFasilitas}



                        onChange={(e) => setCatatanFasilitas(e.target.value)}



                        className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-medium placeholder:text-slate-400 focus:outline-none"



                      />



                    </div>



                  </div>







                  {/* Agenda / Keperluan Kegiatan dengan AI Generator Assistant */}



                  <div className="space-y-2">



                    <div className="flex items-center justify-between gap-2 flex-wrap">



                      <label className="text-xs font-bold text-slate-900 dark:text-slate-200 block">



                        Nama Agenda / Keperluan Kegiatan <span className="text-rose-500">*</span>



                      </label>



                      <button



                        type="button"



                        onClick={handleGenerateAiAgenda}



                        disabled={isGeneratingAi}



                        className="liquid-glass-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-900/10 dark:bg-blue-800/30 hover:bg-blue-900/20 text-blue-950 dark:text-blue-300 border border-blue-900/20 dark:border-blue-700/50 text-[11px] font-bold transition-all cursor-pointer backdrop-blur-xs shadow-2xs hover:-translate-y-0.5 active:translate-y-0"



                        title="Bantu susun alasan dan deskripsi agenda formal dengan AI"



                      >



                        <Cpu className={`size-3.5 text-blue-900 dark:text-blue-400 ${isGeneratingAi ? "animate-spin" : ""}`} />



                        <span>{isGeneratingAi ? "Menyusun Deskripsi AI..." : "Bantu Tulis Agenda (AI Assist)"}</span>



                      </button>



                    </div>







                    {aiSuccessToast && (



                      <div className="p-2.5 rounded-xl bg-blue-50/80 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-[11px] text-blue-950 dark:text-blue-300 font-semibold flex items-center gap-2 backdrop-blur-xs animate-fadeIn shadow-2xs">



                        <CheckCircle2 className="size-3.5 text-blue-700 dark:text-blue-400 shrink-0" />



                        <span>Narasi agenda formal berhasil disusun oleh AI sesuai standar regulasi UNS!</span>



                      </div>



                    )}







                    <textarea



                      rows={2}



                      required



                      placeholder={



                        jenisIzin === "praktikum_ta"



                          ? "Contoh: Pengerjaan Tugas Akhir IoT Pertanian Presisi & Uji Algoritma ESP32"



                          : "Contoh: Rapat Kerja HIMA D3 Teknik Informatika Persiapan Serkom & Sertifikasi BNSP"



                      }



                      value={formAgenda}



                      onChange={(e) => setFormAgenda(e.target.value)}



                      className="liquid-input w-full p-3.5 rounded-xl text-xs font-medium placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none transition-colors"



                    />







                    {/* Quick Template Chips Liquid Glass */}



                    <div className="flex items-center gap-1.5 flex-wrap text-[10px]">



                      <span className="text-slate-500 dark:text-slate-400 font-semibold">Template Cepat:</span>



                      {jenisIzin === "praktikum_ta" ? (



                        <>



                          <button



                            type="button"



                            onClick={() => setFormAgenda("Riset Eksperimen Deep Learning Computer Vision & Pengujian Model TA")}



                            className="liquid-glass-btn px-2.5 py-1 rounded-lg bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400 hover:text-blue-900 dark:hover:text-cyan-300 backdrop-blur-xs shadow-2xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                          >



                            Computer Vision TA



                          </button>



                          <button



                            type="button"



                            onClick={() => setFormAgenda("Pengujian Modul Sensor IoT ESP32 & Kalibrasi Hardware Tugas Akhir")}



                            className="liquid-glass-btn px-2.5 py-1 rounded-lg bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400 hover:text-blue-900 dark:hover:text-cyan-300 backdrop-blur-xs shadow-2xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                          >



                            IoT &amp; Hardware



                          </button>



                          <button



                            type="button"



                            onClick={() => setFormAgenda("Praktikum Mandiri Basis Data & Deploy Aplikasi Cloud Mahasiswa")}



                            className="liquid-glass-btn px-2.5 py-1 rounded-lg bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400 hover:text-blue-900 dark:hover:text-cyan-300 backdrop-blur-xs shadow-2xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                          >



                            Cloud &amp; Web Praktikum



                          </button>



                        </>



                      ) : (



                        <>



                          <button



                            type="button"



                            onClick={() => setFormAgenda("Rapat Pleno Koordinasi Pengurus HIMA Persiapan Workshop Sertifikasi BNSP")}



                            className="liquid-glass-btn px-2.5 py-1 rounded-lg bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-400 hover:text-amber-900 dark:hover:text-amber-300 backdrop-blur-xs shadow-2xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                          >



                            Rapat Pleno HIMA



                          </button>



                          <button



                            type="button"



                            onClick={() => setFormAgenda("Latihan Keterampilan Manajemen Mahasiswa Tingkat Dasar (LKMM-TD)")}



                            className="liquid-glass-btn px-2.5 py-1 rounded-lg bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-400 hover:text-amber-900 dark:hover:text-amber-300 backdrop-blur-xs shadow-2xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                          >



                            LKMM-TD Ormawa



                          </button>



                        </>



                      )}



                    </div>



                  </div>







                  {/* Error Feedback Banner Langsung di Atas Tombol Submit */}



                  {formValidationError && (



                    <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border-2 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200 flex items-start gap-2.5 animate-in fade-in duration-150">



                      <AlertCircle className="size-4.5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />



                      <div>



                        <div className="font-bold text-xs">Formulir Belum Lengkap / Tidak Sesuai SOP:</div>



                        <div className="text-xs font-medium mt-0.5">{formValidationError}</div>



                      </div>



                    </div>



                  )}







                  {/* Tombol Aksi */}



                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5">



                    <button



                      type="button"



                      disabled={isSubmittingPermohonan}



                      onClick={() => setActiveMenu("monitoring")}



                      className="liquid-glass-btn w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer text-center disabled:opacity-50"



                    >



                      Batal



                    </button>



                    <button



                      type="submit"



                      disabled={isSubmittingPermohonan}



                      className="liquid-glass-btn liquid-btn-primary w-full sm:w-auto px-6 py-2.5 rounded-xl text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer text-center disabled:opacity-50"



                    >



                      {isSubmittingPermohonan ? (



                        <>



                          <Loader2 className="size-4 animate-spin text-amber-300" />



                          <span>Menyimpan ke Server &amp; Database...</span>



                        </>



                      ) : (



                        <>



                          <Send className="size-4 text-amber-300" />



                          <span>Kirim Permohonan ke Dosen Pembimbing</span>



                        </>



                      )}



                    </button>



                  </div>



                </form>



              </div>



            </div>



          )}







          {/* ========================================================================= */}



          {/* MENU 2: DAFTAR IZIN & DIGITAL GATE PASS */}



          {/* ========================================================================= */}



          {activeMenu === "daftar_izin" && (



            <div className="space-y-4 animate-fade-up">



              {/* Header Menu */}



              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 liquid-card p-5 rounded-2xl shadow-sm transition-colors">



                <div>



                  <h2 className="font-heading font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">



                    <span>



                      {isMahasiswa ? "Status & Pantauan Permohonan Izin Saya" : "Daftar Permohonan Izin Akses"}



                    </span>



                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300">



                      {filteredPermohonanByRole.length} Permohonan



                    </span>



                  </h2>



                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">



                    {isMahasiswa



                      ? "Pantau status verifikasi pembimbing, penerbitan surat TTE resmi, dan notifikasi otomatis WhatsApp."



                      : "Pantau status permohonan izin akses ruangan dan penerbitan QR Gate Pass resmi."}



                  </p>



                </div>



                {canSeeAjukan && (



                  <button



                    onClick={() => setActiveMenu("ajukan")}



                    className="liquid-glass-btn liquid-btn-primary px-4 py-2 rounded-xl text-white text-xs font-bold flex items-center gap-2 shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                  >



                    <Plus className="size-4 text-amber-300" />



                    <span>Ajukan Izin Baru</span>



                  </button>



                )}



              </div>







              {/* PANEL PENGATURAN NOTIFIKASI WHATSAPP KHUSUS MAHASISWA */}



              {isMahasiswa && (



                <div className="liquid-card p-4 sm:p-5 rounded-2xl border-emerald-300/60 dark:border-emerald-700/40 shadow-sm space-y-3">



                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-200/60 dark:border-emerald-800/40 pb-3">



                    <div className="flex items-center gap-2.5">



                      <div className="size-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold shadow-xs">



                        <MessageSquare className="size-4" />



                      </div>



                      <div>



                        <h3 className="font-heading font-extrabold text-xs text-emerald-950 dark:text-emerald-200 flex items-center gap-1.5">



                          <span>Pengaturan Notifikasi WhatsApp Pemohon</span>



                          <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-200/80 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200 uppercase">



                            Aktif



                          </span>



                        </h3>



                        <p className="text-[11px] text-slate-600 dark:text-slate-400">



                          Surat Izin Resmi dan notifikasi ACC akan otomatis diteruskan ke nomor WhatsApp di bawah ini.



                        </p>



                      </div>



                    </div>







                    <div className="flex items-center gap-2 text-[11px]">



                      <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-800 dark:text-slate-200">



                        <input



                          type="checkbox"



                          checked={mhsAutoWaNotif}



                          onChange={(e) => {



                            setMhsAutoWaNotif(e.target.checked);



                            setAlertSuccess(e.target.checked ? "Notifikasi otomatis WA Mahasiswa Diaktifkan." : "Notifikasi otomatis WA Mahasiswa Dinonaktifkan.");



                          }}



                          className="size-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"



                        />



                        <span>Kirim Otomatis Saat di-ACC</span>



                      </label>



                    </div>



                  </div>







                  <div className="flex flex-col sm:flex-row items-center gap-2.5">



                    <div className="relative flex-1 w-full">



                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">



                        <Phone className="size-3.5" />



                      </div>



                      <input



                        type="tel"



                        value={mhsNoWaSetting}



                        onChange={(e) => setMhsNoWaSetting(e.target.value)}



                        placeholder="Nomor WhatsApp Mahasiswa (e.g. 081234567890)"



                        className="liquid-input w-full pl-9 pr-3 py-2 rounded-xl text-xs font-semibold text-slate-900 dark:text-white focus:outline-none transition-colors"



                      />



                    </div>



                    <button



                      type="button"



                      onClick={() => {



                        setFormWa(mhsNoWaSetting);



                        setMhsWaSettingSaved(true);



                        setAlertSuccess(`Nomor WhatsApp penerima berhasil disimpan: ${mhsNoWaSetting}`);



                        setTimeout(() => setMhsWaSettingSaved(false), 3000);



                      }}



                      className="liquid-glass-btn liquid-btn-emerald w-full sm:w-auto px-4 py-2 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                    >



                      <Check className="size-3.5" />



                      <span>{mhsWaSettingSaved ? "Tersimpan!" : "Simpan No. WhatsApp"}</span>



                    </button>



                  </div>



                </div>



              )}







              {/* Grid Daftar Permohonan dengan Progres Stepper */}



              {filteredPermohonanByRole.length === 0 ? (



                <div className="liquid-card p-12 text-center rounded-2xl space-y-3">



                  <div className="size-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 flex items-center justify-center mx-auto border border-blue-200/50">



                    <FileText className="size-6" />



                  </div>



                  <div className="font-heading font-extrabold text-sm text-slate-800 dark:text-slate-200">



                    Belum Ada Riwayat Permohonan Izin



                  </div>



                  <p className="text-xs text-slate-500 max-w-sm mx-auto">



                    {isMahasiswa



                      ? "Anda belum mengajukan izin peminjaman laboratorium atau ruang. Klik tombol di bawah untuk membuat pengajuan baru."



                      : "Tidak ada permohonan izin yang sesuai dengan hak akses role Anda saat ini."}



                  </p>



                  {canSeeAjukan && (



                    <button



                      onClick={() => setActiveMenu("ajukan")}



                      className="liquid-glass-btn liquid-btn-primary mt-2 px-4 py-2 rounded-xl text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs cursor-pointer hover:-translate-y-0.5 active:translate-y-0 transition-all"



                    >



                      <Plus className="size-4 text-amber-300" />



                      <span>Mulai Buat Pengajuan Izin</span>



                    </button>



                  )}



                </div>



              ) : (



                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">



                  {filteredPermohonanByRole.map((tiket) => {



                    const isApproved = tiket.status === "disetujui" || tiket.status === "checkin" || tiket.status === "selesai";



                    const isCheckin = tiket.status === "checkin" || tiket.status === "selesai";



                    const isSelesai = tiket.status === "selesai";
                    const isRejected = tiket.status === "ditolak";







                    return (



                      <div key={tiket.id} className="liquid-card rounded-2xl p-5 space-y-4 shadow-sm hover:-translate-y-0.5 transition-all">



                        {/* Header Tiket */}



                        <div className="flex items-center justify-between">



                          <div className="flex items-center gap-2">



                            <span className="text-[11px] font-mono font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">



                              {tiket.noTiket}



                            </span>



                            <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${



                              tiket.jenisIzin === "praktikum_ta"



                                ? "bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300"



                                : "bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300"



                            }`}>



                              {tiket.jenisIzin === "praktikum_ta" ? "Praktikum / TA" : "Acara HIMA"}



                            </span>



                          </div>



                          <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${



                            tiket.status === "disetujui"



                              ? "bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300"



                              : tiket.status === "menunggu"



                              ? "bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-300"



                              : tiket.status === "checkin"



                              ? "bg-blue-100 dark:bg-blue-950/80 text-blue-900 dark:text-blue-300"



                              : tiket.status === "selesai"



                              ? "bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-300"



                              : "bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300"



                          }`}>



                            {tiket.status === "disetujui"



                              ? "Disetujui Pembimbing"



                              : tiket.status === "menunggu"



                              ? "Menunggu Validasi"



                              : tiket.status === "checkin"



                              ? "Sedang Digunakan"



                              : tiket.status === "selesai"



                              ? "Selesai (Kunci Ditutup)"



                              : "Ditolak"}



                          </span>



                        </div>







                        {/* ALUR PROGRES STEPPER INTERAKTIF PADA KARTU DENGAN GARIS REL PENGHUBUNG */}



                        <div className="p-3.5 bg-slate-50/70 dark:bg-slate-800/40 rounded-xl border border-slate-200/70 dark:border-slate-800 space-y-2.5 backdrop-blur-xs">



                          <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 dark:text-slate-400">



                            <span className="flex items-center gap-1.5">



                              <span className="size-2 rounded-full bg-blue-600 animate-pulse" />



                              <span>Tahapan Izin Akses:</span>



                            </span>



                            <span className={`px-2 py-0.5 rounded font-extrabold ${



                              isRejected

                                ? "bg-red-100 dark:bg-red-950/70 text-red-800 dark:text-red-300"

                                : isApproved

                                ? "bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300"

                                : "bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300"



                            }`}>



                              {isRejected ? "Ditolak (Selesai)" : isSelesai ? "Tuntas (100%)" : isCheckin ? "Check-In (85%)" : isApproved ? "ACC & Surat Terbit (75%)" : "Menunggu Dosen (25%)"}



                            </span>



                          </div>







                          {/* Stepper dengan Rel Garis Horizontal yang Menyambung */}



                          <div className="relative flex items-center justify-between px-3 pt-1 pb-1">



                            {/* Garis Track Rel Latar Belakang */}



                            <div className="absolute left-6 right-6 top-[15px] -translate-y-1/2 h-1 bg-slate-200 dark:bg-slate-700 z-0">



                              {/* Garis Warna Progres Berjalan */}



                              <div



                                className={`h-full transition-all duration-500 rounded-full ${



                                  isRejected

                                    ? "w-full bg-red-600"

                                    : isSelesai

                                    ? "w-full bg-emerald-600"



                                    : isCheckin



                                    ? "w-[85%] bg-blue-900 dark:bg-blue-600"



                                    : isApproved



                                    ? "w-[66%] bg-blue-900 dark:bg-blue-600"



                                    : "w-[15%] bg-amber-500"



                                }`}



                              />



                            </div>







                            {/* Step 1: Pengajuan */}



                            <div className="relative z-10 flex flex-col items-center gap-1">



                              <div className="size-7 rounded-full bg-blue-900 text-white text-[10px] font-bold flex items-center justify-center ring-4 ring-slate-50 dark:ring-slate-800 shadow-xs">



                                <Check className="size-3.5 stroke-[3]" />



                              </div>



                              <span className="text-[9px] font-bold text-slate-700 dark:text-slate-300">Pengajuan</span>



                            </div>







                            {/* Step 2: ACC Dosen */}



                            <div className="relative z-10 flex flex-col items-center gap-1">



                              <div className={`size-7 rounded-full text-[10px] font-bold flex items-center justify-center ring-4 ring-slate-50 dark:ring-slate-800 shadow-xs ${



                                isRejected ? "bg-red-600 text-white" : isApproved ? "bg-blue-900 text-white" : "bg-amber-400 text-slate-950 ring-4 ring-amber-200 dark:ring-amber-900/50 animate-pulse"



                              }`}>



                                {isApproved ? <Check className="size-3.5 stroke-[3]" /> : "2"}



                              </div>



                              <span className="text-[9px] font-bold text-slate-700 dark:text-slate-300">ACC Dosen</span>



                            </div>







                            {/* Step 3: WAG & Surat */}



                            <div className="relative z-10 flex flex-col items-center gap-1">



                              <div className={`size-7 rounded-full text-[10px] font-bold flex items-center justify-center ring-4 ring-slate-50 dark:ring-slate-800 shadow-xs ${



                                isApproved ? "bg-blue-900 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-500"



                              }`}>



                                {isApproved ? <Check className="size-3.5 stroke-[3]" /> : "3"}



                              </div>



                              <span className="text-[9px] font-bold text-slate-700 dark:text-slate-300">WAG &amp; Surat</span>



                            </div>







                            {/* Step 4: Pos Satpam */}



                            <div className="relative z-10 flex flex-col items-center gap-1">



                              <div className={`size-7 rounded-full text-[10px] font-bold flex items-center justify-center ring-4 ring-slate-50 dark:ring-slate-800 shadow-xs ${



                                isSelesai ? "bg-emerald-700 text-white" : isCheckin ? "bg-amber-400 text-slate-950 ring-4 ring-amber-300" : "bg-slate-200 dark:bg-slate-700 text-slate-500"



                              }`}>



                                {isSelesai ? <Check className="size-3.5 stroke-[3]" /> : "4"}



                              </div>



                              <span className="text-[9px] font-bold text-slate-700 dark:text-slate-300">Satpam</span>



                            </div>







                            {/* Step 5: Selesai */}



                            <div className="relative z-10 flex flex-col items-center gap-1">



                              <div className={`size-7 rounded-full text-[10px] font-bold flex items-center justify-center ring-4 ring-slate-50 dark:ring-slate-800 shadow-xs ${



                                isRejected ? "bg-red-600 text-white" : isSelesai ? "bg-emerald-600 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-500"



                              }`}>



                                {isRejected ? <XCircle className="size-3.5" /> : isSelesai ? <Check className="size-3.5 stroke-[3]" /> : "5"}



                              </div>



                              <span className="text-[9px] font-bold text-slate-700 dark:text-slate-300">Selesai</span>



                            </div>



                          </div>



                        </div>







                        {/* Detail Ruang & Agenda */}



                        <div>



                          <h3 className="font-heading font-extrabold text-sm text-slate-900 dark:text-white">



                            {tiket.ruang} ({tiket.gedung})



                          </h3>



                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 font-medium leading-relaxed">



                            {tiket.agenda}



                          </p>



                        </div>







                        {/* Rincian Peserta & Waktu */}



                        <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1 bg-slate-50/70 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">



                          <div>



                            <strong>Penanggung Jawab:</strong> {tiket.nama} ({tiket.nim})



                          </div>



                          <div>



                            <strong>Verifikator:</strong> {tiket.verifikator}



                          </div>



                          <div>



                            <strong>Waktu Akses:</strong> {tiket.tgl} &bull; {tiket.jam}



                          </div>



                          {tiket.anggotaLain && tiket.anggotaLain.length > 0 && (



                            <div>



                              <strong>Anggota Ikut ({tiket.anggotaLain.length} org):</strong>{" "}



                              {tiket.anggotaLain.map((a) => a.nama).join(", ")}



                            </div>



                          )}



                        </div>







                        {/* Kotak Catatan Penolakan Dosen jika Ditolak */}



                        {tiket.status === "ditolak" && (



                          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 space-y-1 animate-fadeIn">



                            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800 dark:text-rose-300">



                              <AlertTriangle className="size-3.5 shrink-0" />



                              <span>Permohonan Ditolak oleh Dosen Pembimbing</span>



                            </div>



                            <p className="text-[11px] text-rose-700 dark:text-rose-400 italic">



                              &ldquo;{tiket.catatanVerifikator || tiket.alasanPenolakan || "Jadwal bertabrakan atau belum memenuhi persyaratan SOP."}&rdquo;



                            </p>



                          </div>



                        )}







                        {/* Footer Status WAG & Tombol Aksi */}



                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">



                          {isApproved ? (



                            <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">



                              <CheckCheck className="size-3.5" />



                              <span>WAG Satpam &amp; WA Mhs Terkirim</span>



                            </span>



                          ) : tiket.status === "ditolak" ? (



                            <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1">



                              <X className="size-3.5" />



                              <span>Ditolak &bull; Silakan Revisi</span>



                            </span>



                          ) : (



                            <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold italic">



                              Menunggu ACC Dosen Pembimbing



                            </span>



                          )}







                          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">



                            {tiket.status === "ditolak" && (



                              <button



                                type="button"



                                onClick={() => {



                                  setFormNim(tiket.nim);



                                  setFormNama(tiket.nama);



                                  setFormProdi(tiket.prodi);



                                  setFormWa(tiket.noWa || "");



                                  setFormAgenda(tiket.agenda);



                                  setActiveMenu("ajukan");



                                }}



                                className="liquid-glass-btn flex-1 sm:flex-initial justify-center px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                              >



                                <Undo2 className="size-3.5" />



                                <span>Revisi &amp; Ajukan Ulang</span>



                              </button>



                            )}







                            {isApproved && (



                              <button



                                type="button"



                                onClick={() => handleKirimWaMahasiswa(tiket)}



                                className="liquid-glass-btn liquid-btn-emerald flex-1 sm:flex-initial justify-center px-3.5 py-1.5 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                                title="Kirim atau Bagikan ke WhatsApp Pemohon"



                              >



                                <Share2 className="size-3.5" />



                                <span>Ke WA Saya</span>



                              </button>



                            )}







                            <button



                              onClick={() => {



                                setSelectedTicket(tiket);



                                setQrModalOpen(true);



                              }}



                              className="liquid-glass-btn liquid-btn-primary flex-1 sm:flex-initial justify-center px-3.5 py-1.5 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                            >



                              <FileCheck className="size-3.5 text-amber-300" />



                              <span>Buka Surat Resmi</span>



                            </button>



                          </div>



                        </div>



                      </div>



                    );



                  })}



                </div>



              )}



            </div>



          )}







          {/* ========================================================================= */}



          {/* MENU 3: VERIFIKASI DOSEN PEMBIMBING & PEMBINA HIMA (DATA TERPISAH PER ROLE) */}



          {/* ========================================================================= */}



          {activeMenu === "verifikasi" && (



            <div className="space-y-5 animate-fade-up">



              



              {/* Header Panel Verifikasi Disesuaikan Per Role */}



              <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 text-white p-5 rounded-2xl border border-blue-900 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">



                <div>



                  <h2 className="font-heading font-black text-base text-white flex items-center gap-2">



                    <UserCheck className="size-5 text-amber-400" />



                    <span>



                      {currentRole === "super_admin"



                        ? "Panel Verifikasi Global — Super Administrator (Full Akses)"



                        : currentRole === "pembina_hima"



                        ? "Panel Validasi Dosen Pembina HIMA / Ormawa"



                        : "Panel Validasi Bimbingan TA & Riset Lab — Dosen Pembimbing"}



                    </span>



                  </h2>



                  <p className="text-xs text-blue-200 mt-1">



                    {currentRole === "super_admin"



                      ? "Melihat seluruh permohonan bimbingan riset TA dan kegiatan HIMA dengan wewenang approval langsung."



                      : currentRole === "pembina_hima"



                      ? "Khusus memvalidasi peminjaman ruang pertemuan & aula untuk kegiatan resmi himpunan mahasiswa."



                      : "Khusus memvalidasi permohonan riset pengerjaan tugas akhir & praktikum laboratorium mahasiswa bimbingan."}



                  </p>



                </div>







                {/* Profil Verifikator Aktif */}



                <div className="flex items-center gap-2 text-xs">



                  {currentRole === "dosen_pembimbing" ? (



                    <div className="p-2 rounded-xl bg-white/10 border border-white/20 text-right">



                      <div className="text-[10px] text-amber-300 font-bold uppercase">Akun Dosen Aktif:</div>



                      <div className="font-extrabold text-white">



                        {dosenList.find((d) => d.nip === selectedDosenVerifikatorNip)?.nama || "Darmawan Lahru Riatma, S.Kom., M.MT."}



                      </div>



                    </div>



                  ) : currentRole === "pembina_hima" ? (



                    <div className="p-2 rounded-xl bg-white/10 border border-white/20 text-right">



                      <div className="text-[10px] text-amber-300 font-bold uppercase">Dosen Pembina HIMA:</div>



                      <div className="font-extrabold text-white">Rifa Khoirunisa, M.Kom</div>



                    </div>



                  ) : (



                    <div className="p-2 rounded-xl bg-amber-400 text-slate-950 font-black border border-amber-500">



                      SUPER ADMIN AUTHORITY



                    </div>



                  )}



                </div>



              </div>







              {/* Filter Khusus Super Admin */}



              {currentRole === "super_admin" && (



                <div className="flex items-center gap-2 flex-wrap text-xs bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">



                  <span className="font-bold text-slate-500 dark:text-slate-400">Filter Verifikasi Super Admin:</span>



                  <button



                    onClick={() => setSuperAdminVerifikasiFilter("semua")}



                    className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-colors cursor-pointer ${



                      superAdminVerifikasiFilter === "semua"



                        ? "bg-blue-950 text-white"



                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"



                    }`}



                  >



                    Semua Pengajuan Global



                  </button>



                  <button



                    onClick={() => setSuperAdminVerifikasiFilter("praktikum_ta")}



                    className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-colors cursor-pointer ${



                      superAdminVerifikasiFilter === "praktikum_ta"



                        ? "bg-blue-950 text-white"



                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"



                    }`}



                  >



                    Bimbingan TA &amp; Lab (Kalab)



                  </button>



                  <button



                    onClick={() => setSuperAdminVerifikasiFilter("acara_hima")}



                    className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-colors cursor-pointer ${



                      superAdminVerifikasiFilter === "acara_hima"



                        ? "bg-blue-950 text-white"



                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"



                    }`}



                  >



                    Kegiatan Ruang HIMA (Pembina)



                  </button>



                </div>



              )}







              {/* Pemilih Dosen TA (Jika login sebagai Dosen Pembimbing TA) */}



              {currentRole === "dosen_pembimbing" && (



                <div className="flex items-center gap-2 flex-wrap text-xs bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">



                  <span className="font-bold text-slate-500 dark:text-slate-400">Pilih Profil Dosen:</span>



                  {dosenList.filter(d => d.jabatan.includes("TA") || d.jabatan.includes("Kalab") || d.jabatan.includes("Lab")).map((d) => (



                    <button



                      key={d.nip}



                      onClick={() => setSelectedDosenVerifikatorNip(d.nip)}



                      className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-colors cursor-pointer ${



                        selectedDosenVerifikatorNip === d.nip



                          ? "bg-blue-950 text-white"



                          : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"



                      }`}



                    >



                      {d.nama.split(",")[0]}



                    </button>



                  ))}



                </div>



              )}







              {/* List Permohonan yang Perlu Divalidasi Terfilter Tegas */}



              {(() => {



                const targetDosenObj = dosenList.find((d) => d.nip === selectedDosenVerifikatorNip);



                const filteredVerifikasi = permohonanList.filter((p) => {



                  if (p.status !== "menunggu") return false;







                  // 1. Role Dosen Pembimbing TA



                  if (currentRole === "dosen_pembimbing") {



                    if (p.jenisIzin !== "praktikum_ta") return false; // HIMA disaring keluar



                    if (targetDosenObj && p.dosenPembimbing && !p.dosenPembimbing.includes(targetDosenObj.nama.split(",")[0])) {



                      return false;



                    }



                    return true;



                  }







                  // 2. Role Dosen Pembina HIMA



                  if (currentRole === "pembina_hima") {



                    return p.jenisIzin === "acara_hima"; // Khusus HIMA



                  }







                  // 3. Super Admin (Full Akses)



                  if (superAdminVerifikasiFilter === "praktikum_ta") return p.jenisIzin === "praktikum_ta";



                  if (superAdminVerifikasiFilter === "acara_hima") return p.jenisIzin === "acara_hima";



                  return true;



                });







                if (filteredVerifikasi.length === 0) {



                  return (



                    <div className="bg-white dark:bg-slate-900 p-12 text-center rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 space-y-2 transition-colors">



                      <CheckCircle2 className="size-10 text-emerald-500 mx-auto" />



                      <div className="font-bold text-sm text-slate-800 dark:text-slate-200">



                        Semua Pengajuan Untuk Anda Telah Ditinjau



                      </div>



                      <p className="text-xs text-slate-500 dark:text-slate-400">



                        {currentRole === "dosen_pembimbing"



                          ? `Tidak ada antrean permohonan riset TA yang menunggu validasi ${targetDosenObj?.nama || "Dosen"}.`



                          : currentRole === "pembina_hima"



                          ? "Tidak ada antrean permohonan pinjam ruang HIMA yang menunggu validasi Pembina."



                          : "Tidak ada permohonan izin baru yang menunggu validasi di sistem."}



                      </p>



                    </div>



                  );



                }







                return (



                  <div className="space-y-3.5">



                    {filteredVerifikasi.map((item) => (



                      <div key={item.id} className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-blue-100 dark:border-blue-950/70 p-5 space-y-4 shadow-sm transition-colors">



                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">



                          <div className="flex items-center gap-2">



                            <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">



                              {item.noTiket}



                            </span>



                            <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded ${



                              item.jenisIzin === "praktikum_ta"



                                ? "bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300"



                                : "bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300"



                            }`}>



                              {item.jenisIzin === "praktikum_ta" ? "Model 1: Praktikum / TA" : "Model 2: Acara HIMA"}



                            </span>



                          </div>



                          <span className="text-xs text-slate-500 dark:text-slate-400">



                            Diajukan: {item.tgl}



                          </span>



                        </div>







                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">



                          <div className="space-y-1.5 text-slate-700 dark:text-slate-300">



                            <div><strong>Penanggung Jawab:</strong> {item.nama} ({item.nim} - {item.prodi})</div>



                            <div><strong>No. WhatsApp:</strong> {item.noWa}</div>



                            {item.namaHima && <div><strong>Nama Organisasi:</strong> {item.namaHima} ({item.jabatanOrmawa})</div>}



                            <div><strong>Ruang Dituju:</strong> <span className="font-bold text-blue-950 dark:text-blue-300">{item.ruang} ({item.gedung})</span></div>



                            <div><strong>Waktu Izin:</strong> {item.tgl} | {item.jam}</div>



                            <div><strong>Dosen Verifikator:</strong> {item.dosenPembimbing}</div>



                          </div>







                          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">



                            <div className="font-bold text-slate-800 dark:text-slate-200">Keperluan Agenda:</div>



                            <p className="text-slate-600 dark:text-slate-300 italic">"{item.agenda}"</p>



                            



                            {item.anggotaLain && item.anggotaLain.length > 0 && (



                              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-[11px]">



                                <div className="font-bold text-blue-950 dark:text-blue-300 mb-1">



                                  Daftar Mahasiswa Lain yang Ikut ({item.anggotaLain.length} Orang):



                                </div>



                                <ul className="list-decimal list-inside space-y-0.5 text-slate-700 dark:text-slate-300">



                                  {item.anggotaLain.map((mhs, idx) => (



                                    <li key={idx}>



                                      <strong>{mhs.nama}</strong> ({mhs.nim})



                                    </li>



                                  ))}



                                </ul>



                              </div>



                            )}



                          </div>



                        </div>







                        {/* Tombol Validasi / Tolak */}



                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">



                          <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">



                            <Bell className="size-3.5 text-amber-500" />



                            <span>



                              Validasi wajib diawali peninjauan dokumen surat &amp; pembubuhan TTD digital verifikator.



                            </span>



                          </div>







                          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">



                            <button



                              type="button"



                              onClick={() => {



                                setRejectItemId(item.id);



                                setRejectReason("");



                                setRejectModalOpen(true);



                              }}



                              className="liquid-glass-btn liquid-btn-rose flex-1 sm:flex-initial justify-center px-3.5 py-2 rounded-xl text-white text-xs font-bold shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer flex items-center gap-1.5"



                            >



                              <X className="size-3.5" />



                              <span>Tolak Izin</span>



                            </button>



                            <button



                              type="button"



                              onClick={() => {



                                setReviewItem(item);



                                setTtdItemId(item.id);



                                setVerifikasiStep(1);



                                setManualSignatureDrawn(false);



                                setReviewSuratModalOpen(true);



                              }}



                              className="liquid-glass-btn liquid-btn-primary flex-1 sm:flex-initial justify-center px-4 py-2 rounded-xl text-white text-xs font-extrabold hover:bg-blue-900 dark:hover:bg-blue-700 flex items-center gap-2 shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                            >



                              <FileCheck className="size-4 text-emerald-300 stroke-[2.5]" />



                              <span>Tinjau Berkas &amp; Validasi</span>



                            </button>



                          </div>



                        </div>



                      </div>



                    ))}



                  </div>



                );



              })()}



            </div>



          )}







          {/* ========================================================================= */}



          {/* MENU 4: POS SATPAM / SECURITY (Check-In & Check-Out) */}



          {/* ========================================================================= */}



          {activeMenu === "satpam" && (



            <div className="space-y-4 animate-fade-up">



              <div className="bg-emerald-950/90 text-white p-5 rounded-2xl border border-emerald-900/80 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">



                <div className="flex items-center gap-3">



                  <div className="size-11 rounded-xl bg-white/10 p-2 text-emerald-400 shrink-0 flex items-center justify-center border border-white/15 shadow-xs">



                    <Shield className="size-6" />



                  </div>



                  <div>



                    <h2 className="font-heading font-black text-base text-white">



                      Pos Keamanan / Satpam Kampus UNS Madiun



                    </h2>



                    <p className="text-xs text-emerald-200 mt-0.5">



                      Daftar izin akses yang telah divalidasi oleh Dosen Pembimbing hari ini.



                    </p>



                  </div>



                </div>



                <div className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 backdrop-blur-xs">



                  Tanggal Operasional: <strong>15 September 2026</strong>



                </div>



              </div>







              <div className="space-y-3">



                {permohonanList



                  .filter((p) => p.status === "disetujui" || p.status === "checkin" || p.status === "selesai")



                  .map((item) => (



                    <div key={item.id} className="liquid-card rounded-2xl p-5 space-y-3.5 shadow-sm hover:-translate-y-0.5 transition-all">



                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">



                        <div className="flex items-center gap-2.5">



                          <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">



                            {item.noTiket}



                          </span>



                          <span className="font-heading font-extrabold text-sm text-slate-900 dark:text-white">



                            {item.ruang} ({item.gedung})



                          </span>



                        </div>



                        <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${



                          item.status === "checkin"



                            ? "bg-blue-100 dark:bg-blue-950/80 text-blue-900 dark:text-blue-300 animate-pulse"



                            : item.status === "disetujui"



                            ? "bg-emerald-100 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-300"



                            : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"



                        }`}>



                          {item.status === "checkin"



                            ? "- Sedang Berlangsung di Ruangan"



                            : item.status === "disetujui"



                            ? "Siap Masuk (Belum Check-In)"



                            : "Selesai (Kunci Ditutup)"}



                        </span>



                      </div>







                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">



                        <div className="space-y-1 text-slate-700 dark:text-slate-300">



                          <div><strong>Penanggung Jawab:</strong> {item.nama} ({item.nim})</div>



                          <div><strong>No. WA:</strong> {item.noWa}</div>



                          <div><strong>Waktu Izin:</strong> {item.tgl} | {item.jam}</div>



                          <div><strong>Divalidasi Oleh:</strong> {item.dosenPembimbing}</div>



                        </div>







                        <div className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-700 text-[11px] space-y-1 backdrop-blur-xs">



                          <div className="font-bold text-slate-800 dark:text-slate-200">Peserta yang Berhak Masuk:</div>



                          <div className="text-slate-600 dark:text-slate-300">



                            1. <strong>{item.nama}</strong> ({item.nim})



                          </div>



                          {item.anggotaLain &&



                            item.anggotaLain.map((a, idx) => (



                              <div key={idx} className="text-slate-600 dark:text-slate-300">



                                {idx + 2}. <strong>{a.nama}</strong> ({a.nim})



                              </div>



                            ))}



                        </div>



                      </div>







                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">



                        <button



                          type="button"



                          onClick={() => {



                            setSelectedTicket(item);



                            setQrModalOpen(true);



                          }}



                          className="liquid-glass-btn liquid-btn-primary flex-1 sm:flex-initial justify-center px-3.5 py-2 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



                        >



                          <FileCheck className="size-4 text-amber-300" />



                          <span>Buka Surat Resmi</span>



                        </button>







                        {item.status === "disetujui" && (



                          <button



                            type="button"



                            disabled={!!actionLoadingId}



                            onClick={() => handleCheckIn(item.id)}



                            className="liquid-glass-btn liquid-btn-emerald flex-1 sm:flex-initial justify-center px-4 py-2 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"



                          >



                            {actionLoadingId === "checkin_" + item.id ? (



                              <Loader2 className="size-4 animate-spin text-white" />



                            ) : (



                              <UserCheck className="size-4" />



                            )}



                            <span>



                              {actionLoadingId === "checkin_" + item.id



                                ? "Memproses Check-In..."



                                : "Verifikasi & Check-In Masuk"}



                            </span>



                          </button>



                        )}







                        {item.status === "checkin" && (



                          <button



                            type="button"



                            disabled={!!actionLoadingId}



                            onClick={() => handleCheckOut(item.id)}



                            className="liquid-glass-btn flex-1 sm:flex-initial justify-center px-4 py-2 rounded-xl bg-slate-800/90 dark:bg-slate-700/90 hover:bg-slate-900 text-white text-xs font-bold border border-white/20 backdrop-blur-md flex items-center gap-1.5 shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"



                          >



                            {actionLoadingId === "checkout_" + item.id ? (



                              <Loader2 className="size-4 animate-spin text-white" />



                            ) : (



                              <DoorOpen className="size-4 text-amber-300" />



                            )}



                            <span>



                              {actionLoadingId === "checkout_" + item.id



                                ? "Memproses Check-Out..."



                                : "Check-Out & Kunci Ruangan"}



                            </span>



                          </button>



                        )}



                      </div>



                    </div>



                  ))}



              </div>



            </div>



          )}







          {/* ========================================================================= */}



          {/* MENU 5: LOG NOTIFIKASI WAG SATPAM (KHUSUS SUPER ADMIN & ADMIN) */}



          {/* ========================================================================= */}



          {activeMenu === "wa_log" && (



            isSuper ? (



              <div className="space-y-4 animate-fade-up">



                <div className="bg-teal-950 text-white p-5 rounded-2xl border border-teal-900 flex items-center justify-between">



                  <div>



                    <h2 className="font-heading font-black text-base text-white flex items-center gap-2">



                      <MessageSquare className="size-5 text-teal-400" />



                      <span>Log Notifikasi WhatsApp Gateway ke Satpam</span>



                    </h2>



                    <p className="text-xs text-teal-200 mt-0.5">



                      Feed pesan otomatis yang dikirim ke WAG Satpam &amp; Security setiap ada validasi dosen (Dospem TA &amp; Pembina HIMA).



                    </p>



                  </div>



                  <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-teal-900/60 border border-teal-700/50 text-teal-200 text-xs font-bold">



                    <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />



                    <span>Gateway Aktif &amp; Terpantau</span>



                  </div>



                </div>







                <div className="space-y-3">



                  {waLogs.length === 0 ? (



                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center text-xs text-slate-500">



                      Belum ada pesan WhatsApp yang dibroadcast.



                    </div>



                  ) : (



                    waLogs.map((log) => (



                      <div key={log.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-2.5 shadow-2xs transition-colors">



                        <div className="flex items-center justify-between text-xs">



                          <span className="font-bold text-teal-900 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 px-2.5 py-1 rounded-md border border-teal-200 dark:border-teal-800">



                            {log.tujuan}



                          </span>



                          <span className="text-slate-400 dark:text-slate-500 text-[11px]">{log.waktu}</span>



                        </div>



                        <div className="text-[11px] text-slate-500 dark:text-slate-400">



                          Pengirim: <strong>{log.pengirim}</strong> - No. Tiket: <strong>{log.noTiket}</strong>



                        </div>



                        <pre className="p-3.5 rounded-xl bg-slate-900 dark:bg-black text-emerald-300 dark:text-emerald-400 border border-slate-800 dark:border-slate-800 font-mono text-[11px] whitespace-pre-wrap leading-relaxed">



                          {log.pesan}



                        </pre>



                      </div>



                    ))



                  )}



                </div>



              </div>



            ) : (



              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl text-center space-y-3 animate-fade-up">



                <div className="size-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 mx-auto flex items-center justify-center">



                  <ShieldCheck className="size-6" />



                </div>



                <h3 className="font-heading font-black text-sm text-slate-800 dark:text-slate-100">



                  Akses Terbatas Khusus Administrator



                </h3>



                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">



                  Log WhatsApp Gateway dan riwayat broadcast WAG Satpam hanya dapat diakses oleh Admin. Seluruh persetujuan izin oleh Dosen otomatis tercatat di panel ini.



                </p>



                <button



                  type="button"



                  onClick={() => setActiveMenu(isDosen ? "verifikasi" : "dashboard")}



                  className="liquid-glass-btn liquid-btn-primary px-4 py-2 rounded-xl text-white text-xs font-bold"



                >



                  Kembali ke {isDosen ? "Panel Verifikasi" : "Dashboard"}



                </button>



              </div>



            )



          )}







          {/* ========================================================================= */}



          {/* ========================================================================= */}



          {/* MENU 6: MONITORING 15 RUANGAN — PEMISAHAN GEDUNG BIRU & GEDUNG OREN */}



          {/* ========================================================================= */}



          {activeMenu === "monitoring" && (



            <div className="space-y-6 animate-fade-up">



              {/* Header Banner & Kontrol Filter Liquid Glass */}



              <div className="liquid-card p-5 sm:p-6 rounded-2xl flex flex-col xl:flex-row xl:items-center justify-between gap-4">



                <div className="space-y-1">



                  <div className="flex items-center gap-2">



                    <span className="size-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />



                    <h2 className="font-heading font-black text-base sm:text-lg text-slate-900 dark:text-white tracking-tight">



                      Master Radar 15 Ruangan &amp; Lab Kampus Madiun



                    </h2>



                  </div>



                  <p className="text-xs text-slate-500 dark:text-slate-400">



                    Data fasilitas nyata tersinkronisasi langsung dengan database resmi Ruangku &amp; Cosco UNS Madiun.



                  </p>



                </div>







                {/* Filter Tanggal, Segmented Gedung, dan Pencarian */}



                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 w-full xl:w-auto">



                  {/* Pemilih Tanggal Radar Okupansi */}



                  <div className="flex items-center justify-between sm:justify-start gap-2 px-3 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-white/10 text-xs font-bold w-full sm:w-auto">



                    <div className="flex items-center gap-2">



                      <Clock className="size-3.5 text-amber-500 shrink-0" />



                      <span className="text-slate-600 dark:text-slate-400">Tanggal:</span>



                    </div>



                    <input



                      type="date"



                      value={radarDate}



                      onChange={(e) => setRadarDate(e.target.value)}



                      className="bg-transparent font-bold text-slate-900 dark:text-white focus:outline-none [color-scheme:light] dark:[color-scheme:dark] cursor-pointer"



                    />



                  </div>







                  <div className="relative w-full sm:w-44">



                    <Search className="size-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />



                    <input



                      type="text"



                      placeholder="Cari ruangan..."



                      value={searchQuery}



                      onChange={(e) => setSearchQuery(e.target.value)}



                      className="liquid-input pl-8 pr-7 py-1.5 rounded-xl text-xs w-full focus:outline-none"



                    />



                    {searchQuery && (



                      <button



                        onClick={() => setSearchQuery("")}



                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs"



                      >



                        <X className="size-3" />



                      </button>



                    )}



                  </div>







                  <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-white/10 w-full sm:w-auto">



                    <button



                      onClick={() => setSelectedGedungFilter("Semua")}



                      className={`liquid-glass-btn px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer text-center ${



                        selectedGedungFilter === "Semua"



                          ? "liquid-btn-primary text-white shadow-xs"



                          : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50"



                      }`}



                    >



                      Semua ({masterRuangList.length})



                    </button>



                    <button



                      onClick={() => setSelectedGedungFilter("GEDUNG BIRU")}



                      className={`liquid-glass-btn px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 ${



                        selectedGedungFilter === "GEDUNG BIRU"



                          ? "bg-blue-900 text-white shadow-xs border border-blue-400/40"



                          : "text-blue-900 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/40"



                      }`}



                    >



                      <span className="size-1.5 sm:size-2 rounded-full bg-blue-500 shrink-0" />



                      <span className="truncate">G. Biru ({masterRuangList.filter(r => r.gedung === "GEDUNG BIRU").length})</span>



                    </button>



                    <button



                      onClick={() => setSelectedGedungFilter("GEDUNG OREN")}



                      className={`liquid-glass-btn px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 ${



                        selectedGedungFilter === "GEDUNG OREN"



                          ? "bg-amber-600 text-white shadow-xs border border-amber-400/40"



                          : "text-amber-800 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40"



                      }`}



                    >



                      <span className="size-1.5 sm:size-2 rounded-full bg-amber-500 shrink-0" />



                      <span className="truncate">G. Oren ({masterRuangList.filter(r => r.gedung === "GEDUNG OREN").length})</span>



                    </button>



                  </div>



                </div>



              </div>







              {/* KLASTER 1: GEDUNG BIRU (8 FASILITAS) */}



              {(selectedGedungFilter === "Semua" || selectedGedungFilter === "GEDUNG BIRU") && (



                <div className="space-y-3">



                  <div className="flex items-center justify-between p-3.5 rounded-xl border border-blue-200/80 dark:border-blue-800/40 bg-gradient-to-r from-blue-900/10 via-blue-900/5 to-transparent dark:from-blue-950/50 dark:via-blue-950/20 backdrop-blur-md">



                    <div className="flex items-center gap-2.5">



                      <div className="size-7 rounded-lg bg-blue-900 text-white flex items-center justify-center font-black text-xs shadow-xs">



                        B



                      </div>



                      <div>



                        <div className="flex items-center gap-2">



                          <h3 className="font-heading font-black text-xs sm:text-sm text-blue-950 dark:text-blue-200 uppercase tracking-wider">



                            GEDUNG BIRU



                          </h3>



                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-900/60 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-700">



                            {masterRuangList.filter(r => r.gedung === "GEDUNG BIRU").length} Fasilitas Terdaftar



                          </span>



                        </div>



                        <p className="text-[11px] text-slate-500 dark:text-slate-400">



                          Pusat Komputasi Cerdas, Riset AI, Mikrokontroller, Multimedia, dan Ruang Pertemuan Aula HIMA



                        </p>



                      </div>



                    </div>



                  </div>







                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">



                    {filteredRuangList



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



                        const bookedItem = permohonanList.find(



                          (p) =>



                            p.tgl === radarDate &&



                            (p.ruang.toLowerCase() === ruang.nama.toLowerCase() || p.ruang.toLowerCase().includes(ruang.nama.toLowerCase())) &&



                            (p.status === "disetujui" || p.status === "checkin" || p.status === "menunggu")



                        );



                        const isBooked = !!bookedItem;



                        const isAcc = isBooked && (bookedItem.status === "disetujui" || bookedItem.status === "checkin" || bookedItem.status === "selesai");



                        const displayedVerifikator = isAcc && bookedItem.dosenPembimbing



                          ? bookedItem.dosenPembimbing



                          : (ruang.kategori === "lab" ? "Dosen Pembimbing Akademik / Matkul" : "Dosen Pembimbing HIMA");







                        return (
                          <React.Fragment key={ruang.id}>
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 3 && ruang.gedung === "GEDUNG BIRU" && (
                              <div className="col-span-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 shadow-xs">
                                <p className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">Denah Lantai 3 Gedung Biru</p>
                                <img
                                  src="/images/ruangan/denah-l3-gedung-biru.jpg"
                                  alt="Denah Lantai 3 Gedung Biru"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 2 && ruang.gedung === "GEDUNG BIRU" && (
                              <div className="col-span-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 shadow-xs">
                                <p className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">Denah Lantai 2 Gedung Biru</p>
                                <img
                                  src="/images/ruangan/denah-l2-gedung-biru.jpg"
                                  alt="Denah Lantai 2 Gedung Biru"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 1 && ruang.gedung === "GEDUNG BIRU" && (
                              <div className="col-span-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 shadow-xs">
                                <p className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">Denah Lantai 1 Gedung Biru</p>
                                <img
                                  src="/images/ruangan/denah-l1-gedung-biru.jpg"
                                  alt="Denah Lantai 1 Gedung Biru"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 3 && ruang.gedung === "GEDUNG OREN" && (
                              <div className="col-span-full rounded-2xl border-2 border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 p-3 shadow-xs">
                                <p className="text-xs font-bold text-amber-800 dark:text-amber-300 mb-2">Denah Lantai 3 Gedung Oren</p>
                                <img
                                  src="/images/ruangan/denah-l3-gedung-oren.jpg"
                                  alt="Denah Lantai 3 Gedung Oren"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 2 && ruang.gedung === "GEDUNG OREN" && (
                              <div className="col-span-full rounded-2xl border-2 border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 p-3 shadow-xs">
                                <p className="text-xs font-bold text-amber-800 dark:text-amber-300 mb-2">Denah Lantai 2 Gedung Oren</p>
                                <img
                                  src="/images/ruangan/denah-l2-gedung-oren.jpg"
                                  alt="Denah Lantai 2 Gedung Oren"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                          <div



                            className={`rounded-2xl p-4 space-y-3 transition-all flex flex-col justify-between group ${isNewFloor ? "sm:col-start-1 " : ""}${



                              isBooked



                                ? "bg-slate-100/90 dark:bg-slate-900/90 border-2 border-slate-300 dark:border-slate-700 opacity-75 grayscale-[25%] shadow-none"



                                : "liquid-card border border-blue-200/60 dark:border-white/10 hover:border-blue-500/50 dark:hover:border-blue-400/50 shadow-xs hover:shadow-md"



                            }`}



                          >



                            <div className="space-y-2.5">



                              <div className="flex items-center justify-between gap-2">



                                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-800/80">



                                  {ruang.gedung}



                                </span>



                                <div className="flex items-center gap-1.5">



                                  <span



                                    className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${



                                      isBooked



                                        ? "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700"



                                        : "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800"



                                    }`}



                                  >



                                    {isBooked ? "SUDAH DIPINJAM" : "TERSEDIA"}



                                  </span>



                                  <span



                                    className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${



                                      ruang.kategori === "lab"



                                        ? "bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800"



                                        : ruang.kategori === "aula"



                                        ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"



                                        : "bg-blue-50 dark:bg-slate-800 text-blue-950 dark:text-blue-200 border border-blue-200 dark:border-slate-700"



                                    }`}



                                  >



                                    {ruang.kategori.toUpperCase()}



                                  </span>



                                  {ruang.cctv?.ada ? (



                                    <span className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-white border border-slate-700">



                                      <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />



                                      <span>CCTV</span>



                                    </span>



                                  ) : (



                                    <span className="inline-flex items-center gap-1 text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700">



                                      <VideoOff className="size-2.5 text-slate-400" />



                                      <span>No CCTV</span>



                                    </span>



                                  )}



                                </div>



                              </div>







                              <div>



                                <h4 title={ruang.nama} className="font-heading font-black text-sm text-slate-900 dark:text-white group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors truncate">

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
                                    <div className="mt-2 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 aspect-video bg-slate-100 dark:bg-slate-800">
                                      <img
                                        src={coverSrc}
                                        alt={ruang.nama}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                  );
                                })()}



                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">



                                  Kapasitas: <strong className="text-slate-800 dark:text-slate-200">{ruang.kursi} Kursi</strong> - {ruang.meja} Meja



                                </p>



                              </div>







                              {/* Jika Terisi: Tampilkan Info Peminjam */}



                              {isBooked && (



                                <div className="p-2.5 rounded-xl bg-slate-200/80 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-[11px] space-y-0.5">



                                  <div className="font-extrabold text-slate-800 dark:text-slate-200 truncate">



                                    Peminjam: {bookedItem.nama}



                                  </div>



                                  <div className="text-[10px] text-slate-600 dark:text-slate-400 font-mono font-medium">



                                    Sesi: {bookedItem.jam}



                                  </div>



                                </div>



                              )}







                              <div className="flex flex-wrap items-center gap-1.5 pt-1">



                                {ruang.proyektor && (



                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">



                                    Proyektor



                                  </span>



                                )}



                                {ruang.tv && (



                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">



                                    Smart TV



                                  </span>



                                )}



                                {ruang.papanTulis && (



                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">



                                    Whiteboard



                                  </span>



                                )}



                              </div>







                              <div className="pt-2 border-t border-slate-100 dark:border-white/10 text-[11px] text-slate-600 dark:text-slate-300">



                                <span className="text-[10px] text-slate-400 dark:text-slate-400 block font-medium">Verifikator:</span>



                                <div className="flex items-center gap-1.5 mt-0.5 min-w-0">



                                  <strong className="text-slate-900 dark:text-slate-200 text-xs truncate" title={displayedVerifikator}>



                                    {displayedVerifikator}



                                  </strong>



                                  {isAcc && (



                                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 shrink-0">



                                      ACC



                                    </span>



                                  )}



                                </div>



                              </div>



                            </div>







                            <div className="space-y-2 pt-2">



                              <button



                                type="button"



                                onClick={() => setSelectedDetailRuang(ruang)}



                                className="liquid-glass-btn w-full py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"



                              >



                                <Eye className="size-3.5 text-blue-600 dark:text-cyan-400" />



                                <span>Cek Detail Fasilitas</span>



                              </button>







                              {isBooked ? (



                                <button



                                  type="button"



                                  disabled



                                  className="w-full py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold text-xs cursor-not-allowed text-center flex items-center justify-center gap-1.5 border border-slate-300 dark:border-slate-700 select-none shadow-none"



                                >



                                  <Lock className="size-3.5 text-slate-400 dark:text-slate-500 shrink-0" />



                                  <span>Ruang Sudah Dibooking</span>



                                </button>



                              ) : !["l2r1 ruang dosen ti", "l1r3 ruang meeting / pertemuan", "l1r4 ruang hima / laktasi", "teras lantai 2", "belakang gedung biru", "l2r1 ruang dosen akuntansi", "l2r4 kantor", "l1r1 mushola", "l1r2 ruang administrasi"].includes(ruang.nama.toLowerCase().trim()) ? (



                                <button



                                  onClick={() => {



                                    setFormRuangId(ruang.id);



                                    setFormTgl(radarDate);



                                    if (ruang.kategori === "lab") {



                                      setJenisIzin("praktikum_ta");



                                    } else {



                                      setJenisIzin("acara_hima");



                                    }



                                    setActiveMenu("ajukan");



                                  }}



                                  className="liquid-glass-btn liquid-btn-primary w-full py-2.5 rounded-xl text-white font-bold text-xs transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer shadow-xs group-hover:shadow-md"



                                >



                                  <span>Pilih Ruang &amp; Ajukan Izin</span>



                                  <ArrowRight className="size-3.5 group-hover:translate-x-0.5 transition-transform" />



                                </button>



                              ) : null}



                            </div>



                          </div>
                          {idx === arr.length - 1 && ruang.gedung === "GEDUNG OREN" && (
                            <div className="col-span-full rounded-2xl border-2 border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 p-3 shadow-xs">
                              <p className="text-xs font-bold text-amber-800 dark:text-amber-300 mb-2">Denah Lantai 1 Gedung Oren</p>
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



              {(selectedGedungFilter === "Semua" || selectedGedungFilter === "GEDUNG OREN") && (



                <div className="space-y-3 pt-2">



                  <div className="flex items-center justify-between p-3.5 rounded-xl border border-amber-200/80 dark:border-amber-800/40 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent dark:from-amber-950/50 dark:via-amber-950/20 backdrop-blur-md">



                    <div className="flex items-center gap-2.5">



                      <div className="size-7 rounded-lg bg-amber-600 text-white flex items-center justify-center font-black text-xs shadow-xs">



                        O



                      </div>



                      <div>



                        <div className="flex items-center gap-2">



                          <h3 className="font-heading font-black text-xs sm:text-sm text-amber-950 dark:text-amber-200 uppercase tracking-wider">



                            GEDUNG OREN



                          </h3>



                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-700">



                            {masterRuangList.filter(r => r.gedung === "GEDUNG OREN").length} Fasilitas Terdaftar



                          </span>



                        </div>



                        <p className="text-[11px] text-slate-500 dark:text-slate-400">



                          Laboratorium THP Terapan, Laboratorium Komputer Terapan, dan Ruang Kelas Teori Perkuliahan



                        </p>



                      </div>



                    </div>



                  </div>







                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">



                    {filteredRuangList



                      .filter((r) => r.gedung === "GEDUNG OREN")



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



                        const bookedItem = permohonanList.find(



                          (p) =>



                            p.tgl === radarDate &&



                            (p.ruang.toLowerCase() === ruang.nama.toLowerCase() || p.ruang.toLowerCase().includes(ruang.nama.toLowerCase())) &&



                            (p.status === "disetujui" || p.status === "checkin" || p.status === "menunggu")



                        );



                        const isBooked = !!bookedItem;



                        const isAcc = isBooked && (bookedItem.status === "disetujui" || bookedItem.status === "checkin" || bookedItem.status === "selesai");



                        const displayedVerifikator = isAcc && bookedItem.dosenPembimbing



                          ? bookedItem.dosenPembimbing



                          : (ruang.kategori === "lab" ? "Dosen Pembimbing Akademik / Matkul" : "Dosen Pembimbing HIMA");







                        return (
                          <React.Fragment key={ruang.id}>
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 3 && ruang.gedung === "GEDUNG BIRU" && (
                              <div className="col-span-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 shadow-xs">
                                <p className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">Denah Lantai 3 Gedung Biru</p>
                                <img
                                  src="/images/ruangan/denah-l3-gedung-biru.jpg"
                                  alt="Denah Lantai 3 Gedung Biru"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 2 && ruang.gedung === "GEDUNG BIRU" && (
                              <div className="col-span-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 shadow-xs">
                                <p className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">Denah Lantai 2 Gedung Biru</p>
                                <img
                                  src="/images/ruangan/denah-l2-gedung-biru.jpg"
                                  alt="Denah Lantai 2 Gedung Biru"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 1 && ruang.gedung === "GEDUNG BIRU" && (
                              <div className="col-span-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 shadow-xs">
                                <p className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">Denah Lantai 1 Gedung Biru</p>
                                <img
                                  src="/images/ruangan/denah-l1-gedung-biru.jpg"
                                  alt="Denah Lantai 1 Gedung Biru"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 3 && ruang.gedung === "GEDUNG OREN" && (
                              <div className="col-span-full rounded-2xl border-2 border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 p-3 shadow-xs">
                                <p className="text-xs font-bold text-amber-800 dark:text-amber-300 mb-2">Denah Lantai 3 Gedung Oren</p>
                                <img
                                  src="/images/ruangan/denah-l3-gedung-oren.jpg"
                                  alt="Denah Lantai 3 Gedung Oren"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                            {isNewFloor && getFloor(arr[idx - 1].nama) === 2 && ruang.gedung === "GEDUNG OREN" && (
                              <div className="col-span-full rounded-2xl border-2 border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 p-3 shadow-xs">
                                <p className="text-xs font-bold text-amber-800 dark:text-amber-300 mb-2">Denah Lantai 2 Gedung Oren</p>
                                <img
                                  src="/images/ruangan/denah-l2-gedung-oren.jpg"
                                  alt="Denah Lantai 2 Gedung Oren"
                                  className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                                />
                              </div>
                            )}
                          <div



                            className={`rounded-2xl p-4 space-y-3 transition-all flex flex-col justify-between group ${isNewFloor ? "sm:col-start-1 " : ""}${



                              isBooked



                                ? "bg-slate-100/90 dark:bg-slate-900/90 border-2 border-slate-300 dark:border-slate-700 opacity-75 grayscale-[25%] shadow-none"



                                : "liquid-card border border-amber-200/60 dark:border-white/10 hover:border-amber-500/50 dark:hover:border-amber-400/50 shadow-xs hover:shadow-md"



                            }`}



                          >



                            <div className="space-y-2.5">



                              <div className="flex items-center justify-between gap-2">



                                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800/80">



                                  {ruang.gedung}



                                </span>



                                <div className="flex items-center gap-1.5">



                                  <span



                                    className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${



                                      isBooked



                                        ? "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700"



                                        : "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800"



                                    }`}



                                  >



                                    {isBooked ? "SUDAH DIPINJAM" : "TERSEDIA"}



                                  </span>



                                  <span



                                    className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${



                                      ruang.kategori === "lab"



                                        ? "bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800"



                                        : "bg-blue-50 dark:bg-slate-800 text-blue-950 dark:text-blue-200 border border-blue-200 dark:border-slate-700"



                                    }`}



                                  >



                                    {ruang.kategori.toUpperCase()}



                                  </span>



                                  {ruang.cctv?.ada ? (



                                    <span className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-white border border-slate-700">



                                      <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />



                                      <span>CCTV</span>



                                    </span>



                                  ) : (



                                    <span className="inline-flex items-center gap-1 text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700">



                                      <VideoOff className="size-2.5 text-slate-400" />



                                      <span>No CCTV</span>



                                    </span>



                                  )}



                                </div>



                              </div>







                              <div>



                                <h4 className="font-heading font-black text-sm text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">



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
                                    <div className="mt-2 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 aspect-video bg-slate-100 dark:bg-slate-800">
                                      <img
                                        src={coverSrc}
                                        alt={ruang.nama}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                  );
                                })()}



                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">



                                  Kapasitas: <strong className="text-slate-800 dark:text-slate-200">{ruang.kursi} Kursi</strong> - {ruang.meja} Meja



                                </p>



                              </div>







                              {/* Jika Terisi: Tampilkan Info Peminjam */}



                              {isBooked && (



                                <div className="p-2.5 rounded-xl bg-slate-200/80 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-[11px] space-y-0.5">



                                  <div className="font-extrabold text-slate-800 dark:text-slate-200 truncate">



                                    Peminjam: {bookedItem.nama}



                                  </div>



                                  <div className="text-[10px] text-slate-600 dark:text-slate-400 font-mono font-medium">



                                    Sesi: {bookedItem.jam}



                                  </div>



                                </div>



                              )}







                              <div className="flex flex-wrap items-center gap-1.5 pt-1">



                                {ruang.proyektor && (



                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">



                                    Proyektor



                                  </span>



                                )}



                                {ruang.tv && (



                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">



                                    Smart TV



                                  </span>



                                )}



                                {ruang.papanTulis && (



                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">



                                    Whiteboard



                                  </span>



                                )}



                              </div>







                              <div className="pt-2 border-t border-slate-100 dark:border-white/10 text-[11px] text-slate-600 dark:text-slate-300">



                                <span className="text-[10px] text-slate-400 dark:text-slate-400 block font-medium">Verifikator:</span>



                                <div className="flex items-center gap-1.5 mt-0.5 min-w-0">



                                  <strong className="text-slate-900 dark:text-slate-200 text-xs truncate" title={displayedVerifikator}>



                                    {displayedVerifikator}



                                  </strong>



                                  {isAcc && (



                                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 shrink-0">



                                      ACC



                                    </span>



                                  )}



                                </div>



                              </div>



                            </div>







                            <div className="space-y-2 pt-2">



                              <button



                                type="button"



                                onClick={() => setSelectedDetailRuang(ruang)}



                                className="liquid-glass-btn w-full py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"



                              >



                                <Eye className="size-3.5 text-amber-600 dark:text-amber-400" />



                                <span>Cek Detail Fasilitas</span>



                              </button>







                              {isBooked ? (



                                <button



                                  type="button"



                                  disabled



                                  className="w-full py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold text-xs cursor-not-allowed text-center flex items-center justify-center gap-1.5 border border-slate-300 dark:border-slate-700 select-none shadow-none"



                                >



                                  <Lock className="size-3.5 text-slate-400 dark:text-slate-500 shrink-0" />



                                  <span>Ruang Sudah Dibooking</span>



                                </button>



                              ) : !["l2r1 ruang dosen ti", "l1r3 ruang meeting / pertemuan", "l1r4 ruang hima / laktasi", "teras lantai 2", "belakang gedung biru", "l2r1 ruang dosen akuntansi", "l2r4 kantor", "l1r1 mushola", "l1r2 ruang administrasi"].includes(ruang.nama.toLowerCase().trim()) ? (



                                <button



                                  onClick={() => {



                                    setFormRuangId(ruang.id);



                                    setFormTgl(radarDate);



                                    if (ruang.kategori === "lab") {



                                      setJenisIzin("praktikum_ta");



                                    } else {



                                      setJenisIzin("acara_hima");



                                    }



                                    setActiveMenu("ajukan");



                                  }}



                                  className="liquid-glass-btn liquid-btn-gold w-full py-2.5 rounded-xl text-slate-950 font-black text-xs transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer shadow-xs group-hover:shadow-md"



                                >



                                  <span>Pilih Ruang &amp; Ajukan Izin</span>



                                  <ArrowRight className="size-3.5 group-hover:translate-x-0.5 transition-transform" />



                                </button>



                              ) : null}



                            </div>



                          </div>
                          {idx === arr.length - 1 && ruang.gedung === "GEDUNG OREN" && (
                            <div className="col-span-full rounded-2xl border-2 border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 p-3 shadow-xs">
                              <p className="text-xs font-bold text-amber-800 dark:text-amber-300 mb-2">Denah Lantai 1 Gedung Oren</p>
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



          )}







          {/* ========================================================================= */}



          {/* MENU 7: MASTER DATA RUANGKU (7 MODUL MASTER) */}



          {/* ========================================================================= */}



          {activeMenu === "master_data" && (



            <SuperAdminMasterData



              darkMode={darkMode}



              masterRuangList={masterRuangList}



              onUpdateMasterRuangList={(newList) => setMasterRuangList(newList)}



              onShowAlertSuccess={(msg) => setAlertSuccess(msg)}



            />



          )}







          {/* ========================================================================= */}



          {/* MENU 8: DATA USERS (SETTING USER CIVITAS) */}



          {/* ========================================================================= */}



          {activeMenu === "data_users" && (



            <SuperAdminUsers



              currentRole={currentRole}



              darkMode={darkMode}



              onShowAlertSuccess={(msg) => setAlertSuccess(msg)}



            />



          )}







          {/* ========================================================================= */}



          {/* MENU 9: DATA ROLES (SETTING ROLE & PERMISSIONS) */}



          {/* ========================================================================= */}



          {activeMenu === "data_roles" && (



            <SuperAdminRoles



              darkMode={darkMode}



              onShowAlertSuccess={(msg) => setAlertSuccess(msg)}



            />



          )}







          {/* ========================================================================= */}



          {/* MENU 10: PENGATURAN SISTEM & WHATSAPP GATEWAY WABLAS */}



          {/* ========================================================================= */}



          {activeMenu === "pengaturan_sistem" && (



            <SuperAdminPengaturan



              darkMode={darkMode}



              onToggleDarkMode={handleToggleDarkMode}



              onShowAlertSuccess={(msg) => setAlertSuccess(msg)}



            />



          )}



        </main>



        {/* 3. FOOTER DASHBOARD MODULAR */}



        <Footer darkMode={darkMode} />



      </div>







      {/* MODAL SIMULASI NOTIFIKASI WA TERKIRIM KE SATPAM */}



      {waModalOpen && (



        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">



          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 transition-colors">



            <div className="bg-emerald-950 text-white p-5 flex items-center justify-between">



              <div className="flex items-center gap-3">



                <div className="size-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 p-2 text-emerald-400 flex items-center justify-center">



                  <Send className="size-5" />



                </div>



                <div>



                  <h3 className="font-heading font-extrabold text-sm text-white">



                    Notifikasi WhatsApp Berhasil Terkirim!



                  </h3>



                  <p className="text-[11px] text-emerald-200">



                    Tujuan: WAG Satpam &amp; Security Kampus UNS Madiun



                  </p>



                </div>



              </div>



              <button



                onClick={() => setWaModalOpen(false)}



                className="size-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"



              >



                <X className="size-4" />



              </button>



            </div>







            <div className="p-6 space-y-4 text-xs">



              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 flex items-center gap-2">



                <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400 shrink-0" />



                <span className="font-semibold">



                  Persetujuan Dosen telah dicatat. Satpam telah menerima broadcast rincian mahasiswa di pos keamanan.



                </span>



              </div>







              <div>



                <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block mb-1">



                  Format Pesan WA yang Masuk ke WAG Satpam:



                </label>



                <pre className="p-3.5 rounded-xl bg-slate-900 dark:bg-black text-emerald-300 dark:text-emerald-400 font-mono text-[11px] whitespace-pre-wrap leading-relaxed max-h-64 overflow-y-auto border border-slate-800">



                  {activeWaMessage}



                </pre>



              </div>







              <button



                onClick={() => setWaModalOpen(false)}



                className="w-full py-2.5 rounded-xl bg-emerald-950 dark:bg-emerald-800 text-white text-xs font-bold hover:bg-emerald-900 dark:hover:bg-emerald-700 transition-colors"



              >



                Tutup Pratinjau



              </button>



            </div>



          </div>



        </div>



      )}







      {/* MODAL SURAT IZIN RESMI KAMPUS (WEB GENERATED DOCUMENT BER-KOP SURAT & TTE) */}



      {qrModalOpen && selectedTicket && (



        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn">



          <div className="liquid-card rounded-3xl max-w-3xl w-full my-auto overflow-hidden shadow-2xl border border-white/80 dark:border-white/10 transition-colors">



            



            {/* Header Kontrol Modal Liquid Glass */}



            <div className="no-print bg-blue-950/90 text-white px-6 py-4 flex items-center justify-between border-b border-blue-400/20 backdrop-blur-md">



              <div className="flex items-center gap-3">



                <div className="size-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black shadow-xs">



                  <FileCheck className="size-5" />



                </div>



                <div>



                  <h3 className="font-heading font-extrabold text-sm text-white flex items-center gap-2">



                    <span>Surat Izin Akses Resmi Digital</span>



                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-600 text-white uppercase tracking-wider">



                      Terverifikasi Dosen



                    </span>



                  </h3>



                  <p className="text-[11px] text-blue-200">



                    No. Register: <span className="font-mono font-bold text-amber-300">{selectedTicket.noTiket}</span> &bull; UNS Kampus Caruban Madiun



                  </p>



                </div>



              </div>



              <div className="flex items-center gap-2">



                <button



                  type="button"



                  onClick={() => window.print()}



                  className="liquid-glass-btn liquid-btn-primary px-3 py-1.5 rounded-xl text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"



                  title="Cetak atau Simpan sebagai PDF"



                >



                  <Printer className="size-3.5 text-amber-300" />



                  <span>Cetak / Unduh PDF</span>



                </button>



                <button



                  type="button"



                  onClick={() => setQrModalOpen(false)}



                  className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"



                >



                  <X className="size-4" />



                </button>



              </div>



            </div>







            {/* Area Progress Stepper Alur Izin (Sesuai Referensi Pengguna) */}



            <div className="no-print bg-slate-50 dark:bg-slate-800/80 px-6 py-4 border-b border-slate-200 dark:border-slate-800">



              <div className="flex items-center justify-between mb-2">



                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">



                  Status Alur Perizinan Akses



                </span>



                <span className="text-xs font-extrabold text-blue-900 dark:text-blue-300">



                  {selectedTicket.status === "selesai" ? "100% Selesai" : selectedTicket.status === "checkin" ? "85% Check-In Ruangan" : "75% ACC & Terbit Surat"}



                </span>



              </div>







              {/* Stepper Progress Bar */}



              <div className="relative flex items-center justify-between">



                <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1 bg-slate-200 dark:bg-slate-700 z-0">



                  <div



                    className="h-full bg-blue-900 dark:bg-blue-500 transition-all duration-500"



                    style={{



                      width: selectedTicket.status === "selesai" ? "100%" : selectedTicket.status === "checkin" ? "85%" : "70%",



                    }}



                  />



                </div>







                {/* Step 1 */}



                <div className="relative z-10 flex flex-col items-center gap-1">



                  <div className="size-8 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold text-xs shadow-xs ring-4 ring-white dark:ring-slate-900">



                    <Check className="size-4 stroke-[3]" />



                  </div>



                  <span className="text-[10px] font-bold text-slate-800 dark:text-slate-200">1. Pengajuan</span>



                </div>







                {/* Step 2 */}



                <div className="relative z-10 flex flex-col items-center gap-1">



                  <div className="size-8 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold text-xs shadow-xs ring-4 ring-white dark:ring-slate-900">



                    <Check className="size-4 stroke-[3]" />



                  </div>



                  <span className="text-[10px] font-bold text-slate-800 dark:text-slate-200">2. ACC Dosen</span>



                </div>







                {/* Step 3 */}



                <div className="relative z-10 flex flex-col items-center gap-1">



                  <div className="size-8 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold text-xs shadow-xs ring-4 ring-white dark:ring-slate-900">



                    <Check className="size-4 stroke-[3]" />



                  </div>



                  <span className="text-[10px] font-bold text-slate-800 dark:text-slate-200">3. WAG &amp; Surat</span>



                </div>







                {/* Step 4 */}



                <div className="relative z-10 flex flex-col items-center gap-1">



                  <div className={`size-8 rounded-full flex items-center justify-center font-bold text-xs shadow-xs ring-4 ring-white dark:ring-slate-900 ${



                    selectedTicket.status === "selesai"



                      ? "bg-emerald-700 text-white"



                      : selectedTicket.status === "checkin"



                      ? "bg-amber-400 text-slate-950 ring-2 ring-amber-400"



                      : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"



                  }`}>



                    {selectedTicket.status === "selesai" ? <Check className="size-4 stroke-[3]" /> : "4"}



                  </div>



                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">4. Pos Satpam</span>



                </div>



              </div>



            </div>







            {/* LEMBARAN SURAT RESMI (A4 FORMAL PAPER CANVAS) */}



            <div className="printable-official-letter p-6 sm:p-8 space-y-6 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 max-h-[72vh] overflow-y-auto">



              



              {/* KOP SURAT RESMI INSTITUSI D3 TEKNIK INFORMATIKA UNS MADIUN */}



              <div className="pb-3 border-b-2 border-slate-900 dark:border-slate-300">



                <div className="bg-white rounded-lg p-1.5 flex items-center justify-center">



                  {/* eslint-disable-next-line @next/next/no-img-element */}



                  <img



                    src="/images/kop_surat_uns_madiun.png"



                    alt="Kop Surat Resmi Program Studi D3 Teknik Informatika K. Kab. Madiun - Sekolah Vokasi UNS"



                    className="w-full max-w-[850px] h-auto max-h-[115px] object-contain select-none"



                  />



                </div>



              </div>







              {/* JUDUL DOKUMEN & NOMOR REGISTER */}



              <div className="text-center space-y-1">



                <h4 className="font-heading font-black text-xs sm:text-sm uppercase tracking-wider underline text-slate-900 dark:text-white">



                  SURAT IZIN AKSES DAN PENGGUNAAN RUANG / LABORATORIUM



                </h4>



                <div className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400">



                  Nomor: 048/UN27.22/SV-TI/IZN/2026 &bull; Ref: {selectedTicket.noTiket}



                </div>



              </div>







              {/* KONSIDERANS */}



              <p className="text-xs leading-relaxed text-justify text-slate-700 dark:text-slate-300">



                Berdasarkan Standar Operasional Prosedur (SOP) Keamanan Kampus Universitas Sebelas Maret (Kampus Caruban Madiun) terkait penggunaan sarana akademik di luar jam perkuliahan reguler (Senin–Jumat pukul 17.15–21.00 WIB dan Akhir Pekan pukul 08.00–20.00 WIB), dengan ini Dosen Pembimbing / Kepala Laboratorium memberikan izin resmi penggunaan fasilitas kepada:



              </p>







              {/* TABEL DATA PEMOHON & ANGGOTA (DEDEDUPLIKASI RESMI) */}



              <div className="overflow-x-auto rounded-xl border border-slate-300 dark:border-slate-700 text-xs">



                <table className="w-full text-left">



                  <thead className="bg-slate-100 dark:bg-slate-800 font-bold border-b border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200">



                    <tr>



                      <th className="p-2.5 w-12 text-center">No</th>



                      <th className="p-2.5">Nama Mahasiswa</th>



                      <th className="p-2.5">NIM</th>



                      <th className="p-2.5">Program Studi</th>



                      <th className="p-2.5">Peran / Status</th>



                    </tr>



                  </thead>



                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">



                    <tr className="bg-blue-50/40 dark:bg-blue-950/30 font-semibold">



                      <td className="p-2.5 text-center font-bold">1</td>



                      <td className="p-2.5">{selectedTicket.nama}</td>



                      <td className="p-2.5 font-mono">{selectedTicket.nim}</td>



                      <td className="p-2.5">{selectedTicket.prodi}</td>



                      <td className="p-2.5 text-blue-900 dark:text-blue-300 font-bold">Penanggung Jawab (Ketua)</td>



                    </tr>



                    {(() => {



                      // Deduplikasi Anggota berdasarkan NIM



                      const uniqueAnggota = (selectedTicket.anggotaLain || []).filter(



                        (m, idx, self) =>



                          m.nim &&



                          m.nim.trim().toUpperCase() !== selectedTicket.nim.trim().toUpperCase() &&



                          self.findIndex((s) => s.nim.trim().toUpperCase() === m.nim.trim().toUpperCase()) === idx



                      );



                      return uniqueAnggota.map((mhs, idx) => (



                        <tr key={idx}>



                          <td className="p-2.5 text-center">{idx + 2}</td>



                          <td className="p-2.5">{mhs.nama}</td>



                          <td className="p-2.5 font-mono">{mhs.nim}</td>



                          <td className="p-2.5">{mhs.prodi}</td>



                          <td className="p-2.5 text-slate-600 dark:text-slate-400">Anggota Peneliti / Praktikan</td>



                        </tr>



                      ));



                    })()}



                  </tbody>



                </table>



              </div>







              {/* RINCIAN RUANG & JADWAL */}



              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">



                <div className="font-bold text-slate-900 dark:text-white mb-1">Rincian Fasilitas &amp; Waktu Penggunaan:</div>



                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700 dark:text-slate-300">



                  <div><strong>Ruang / Fasilitas:</strong> {selectedTicket.ruang} ({selectedTicket.gedung})</div>



                  <div><strong>Kategori:</strong> {selectedTicket.kategori === "lab" ? "Laboratorium Praktikum / TA" : "Ruang / Aula Pertemuan"}</div>



                  <div><strong>Hari / Tanggal:</strong> {selectedTicket.tgl}</div>



                  <div><strong>Jam Akses:</strong> {selectedTicket.jam.replace(/\s*WIB/gi, "")} WIB</div>



                </div>



                <div className="pt-1 text-slate-700 dark:text-slate-300">



                  <strong>Agenda / Keperluan:</strong> {selectedTicket.agenda}



                </div>



              </div>







              {/* KEWAJIBAN PEMEGANG IZIN */}



              <div className="p-3.5 rounded-xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-1 text-xs text-slate-600 dark:text-slate-300">



                <div className="font-bold text-slate-800 dark:text-slate-200">Kewajiban Pemegang Izin:</div>



                <ol className="list-decimal list-inside space-y-0.5 leading-relaxed text-[11px]">



                  <li>Menunjukkan dokumen izin resmi ini kepada Petugas Satpam di gerbang/pos kampus saat pengambilan kunci.</li>



                  <li>Menjaga kebersihan dan ketertiban fasilitas serta peralatan kerja laboratorium/ruangan.</li>



                  <li>Mematikan seluruh lampu, AC, dan mengembalikan kunci ruangan ke pos satpam tepat waktu setelah selesai.</li>



                </ol>



              </div>







              {/* TANDA TANGAN RESMI MAHASISWA & DOSEN (FORMAT PARALEL & SELARAS) */}



              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">



                {/* Kolom Kiri: TTD Mahasiswa Pemohon */}



                <div className="border border-slate-300 dark:border-slate-700 rounded-xl p-4 bg-slate-50/70 dark:bg-slate-800/50 flex flex-col justify-between space-y-3">



                  <div className="space-y-1">



                    <div className="text-[11px] text-slate-500 dark:text-slate-400">



                      Madiun, {selectedTicket.tgl}



                    </div>



                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200">



                      Mahasiswa Pemohon (Penanggung Jawab):



                    </div>



                  </div>







                  {/* Stamp & Verification Mahasiswa SSO */}



                  <div className="flex items-center gap-2 py-1.5 px-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-fit">



                    <div className="size-7 rounded-md bg-blue-900 text-white flex items-center justify-center font-bold text-[10px]">



                      SSO



                    </div>



                    <div>



                      <div className="text-[9px] font-black uppercase tracking-wider text-blue-900 dark:text-blue-300 flex items-center gap-1">



                        <ShieldCheck className="size-3 text-emerald-500" />



                        <span>TERVERIFIKASI SSO UNS</span>



                      </div>



                      <div className="text-[8px] text-slate-500 dark:text-slate-400 font-mono">



                        ID: MHS-{selectedTicket.nim}



                      </div>



                    </div>



                  </div>







                  <div className="pt-1">



                    <div className="font-heading font-extrabold text-xs text-slate-900 dark:text-white underline">



                      {selectedTicket.nama}



                    </div>



                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">



                      NIM: {selectedTicket.nim} &bull; {selectedTicket.prodi}



                    </div>



                  </div>



                </div>







                {/* Kolom Kanan: TTD Dosen Verifikator */}



                <div className="border border-blue-900/40 dark:border-blue-700/60 rounded-xl p-4 bg-blue-50/50 dark:bg-blue-950/40 flex flex-col justify-between space-y-3">



                  <div className="space-y-1">



                    <div className="text-[11px] text-slate-500 dark:text-slate-400">



                      Madiun, {selectedTicket.waktuValidasi || selectedTicket.tgl}



                    </div>



                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200">



                      Menyetujui, {selectedTicket.jenisIzin === "praktikum_ta" ? "Dosen Pembimbing / Kalab" : "Dosen Pembina HIMA"}:



                    </div>



                  </div>







                  {/* Stamp & Verification Dosen TTE */}



                  <div className="flex items-center gap-2 py-1.5 px-3 rounded-lg bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-900/60 w-fit">



                    <div className="size-7 rounded-md bg-emerald-600 text-white flex items-center justify-center font-bold text-[10px]">



                      TTE



                    </div>



                    <div>



                      <div className="text-[9px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1">



                        <ShieldCheck className="size-3 text-emerald-500" />



                        <span>TTE TERVERIFIKASI RESMI</span>



                      </div>



                      <div className="text-[8px] text-slate-500 dark:text-slate-400 font-mono">



                        SHA-256 DIGITAL CIPHER



                      </div>



                    </div>



                  </div>







                  <div className="pt-1">



                    <div className="font-heading font-extrabold text-xs text-blue-950 dark:text-cyan-300 underline">



                      {selectedTicket.dosenPembimbing}



                    </div>



                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">



                      NIP: {selectedTicket.dosenNip || "198506122010121001"}



                    </div>



                  </div>



                </div>



              </div>







              {/* Status Notifikasi Satpam */}



              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">



                <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-bold">



                  <CheckCheck className="size-4" />



                  <span>Data terkirim otomatis ke WhatsApp Group (WAG) Satpam &amp; Pos Keamanan.</span>



                </span>



                <span className="font-mono text-[10px]">Doc-ID: UNS-PASS-{selectedTicket.noTiket}</span>



              </div>



            </div>







            {/* Footer Modal Liquid Glass */}



            <div className="no-print bg-slate-100/90 dark:bg-slate-900/90 backdrop-blur-md px-6 py-3.5 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-end gap-2.5">



              <button



                type="button"



                onClick={() => setQrModalOpen(false)}



                className="liquid-glass-btn px-5 py-2 rounded-xl bg-slate-200/90 dark:bg-slate-800/90 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold text-xs border border-slate-300/50 dark:border-white/10 transition-all cursor-pointer"



              >



                Tutup Dokumen



              </button>



              <button



                type="button"



                onClick={() => window.print()}



                className="liquid-glass-btn liquid-btn-primary px-5 py-2 rounded-xl text-white font-bold text-xs flex items-center gap-1.5 shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"



              >



                <Printer className="size-3.5 text-amber-300" />



                <span>Cetak / Unduh PDF</span>



              </button>



            </div>



          </div>



        </div>



      )}







      {/* MODAL 1: CEK DETAIL FASILITAS RUANGAN */}



      {selectedDetailRuang && (



        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">



          <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">



            {/* Header Modal Detail Ruangan */}



            <div className="px-6 py-4.5 bg-blue-950 text-white flex items-center justify-between border-b border-blue-900">



              <div className="flex items-center gap-3">



                <div className="size-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">



                  <Building2 className="size-5 text-amber-300" />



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



                className="liquid-glass-btn size-8 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"



              >



                <X className="size-4" />



              </button>



            </div>







            {/* Status Okupansi Pada Tanggal Radar */}



            {(() => {



              const occupiedItem = permohonanList.find(



                (p) =>



                  p.tgl === radarDate &&



                  (p.ruang.toLowerCase() === selectedDetailRuang.nama.toLowerCase() ||



                    p.ruang.toLowerCase().includes(selectedDetailRuang.nama.toLowerCase())) &&



                  (p.status === "disetujui" || p.status === "checkin" || p.status === "menunggu")



              );



              return (



                <div className={`px-6 py-3 border-b text-xs flex items-center justify-between ${



                  occupiedItem



                    ? "bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-900/50"



                    : "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border-emerald-200 dark:border-emerald-900/50"



                }`}>



                  <div className="flex items-center gap-2">



                    <Calendar className="size-4 shrink-0" />



                    <span>



                      Status Tanggal <strong className="font-mono">{radarDate}</strong>:



                    </span>



                  </div>



                  {occupiedItem ? (



                    <span className="px-2.5 py-1 rounded-lg bg-amber-200 dark:bg-amber-900/70 font-bold text-amber-900 dark:text-amber-100 text-[11px]">



                      Terisi ({occupiedItem.jam})



                    </span>



                  ) : (



                    <span className="px-2.5 py-1 rounded-lg bg-emerald-200 dark:bg-emerald-900/70 font-bold text-emerald-900 dark:text-emerald-100 text-[11px]">



                      Tersedia untuk Pengajuan



                    </span>



                  )}



                </div>



              );



            })()}







            {/* Content Body Rincian Fasilitas Lengkap */}



            <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto text-slate-800 dark:text-slate-200">



              {/* MONITOR CCTV LIVE STREAM RUANGAN ATAU FOTO RUANGAN */}

              {selectedDetailRuang.cctv?.ada ? (

                <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-lg relative">

                  {/* CCTV Live Screen Viewport (16:9) */}

                  <div className="relative aspect-video w-full overflow-hidden bg-black">

                    <img
                      src={selectedDetailRuang.cctv?.streamUrl || `/api/cctv/stream?cam=${selectedDetailRuang.cctv?.port || selectedDetailRuang.cctv?.ip || "5542"}`}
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
                          {currentTime || "LIVE STREAM"}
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

                /* Ruangan yang Belum Terpasang CCTV: Tampilkan Foto Resmi + Banner Antrean */

                <div className="space-y-3">

                  {selectedDetailRuang.image && (

                    <div className="relative h-44 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xs">

                      <img

                        src={selectedDetailRuang.image}

                        alt={selectedDetailRuang.nama}

                        className="w-full h-full object-cover"

                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-4">

                        <span className="text-xs text-white font-medium">

                          Fasilitas Kampus UNS Madiun

                        </span>

                      </div>

                    </div>

                  )}

                  <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 p-3 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">

                    <div className="flex items-center gap-2">

                      <VideoOff className="size-4 text-slate-400" />

                      <span>Kamera CCTV Ruangan: <strong>Dalam Antrean Sarpras</strong></span>

                    </div>

                    <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">

                      Patroli Fisik Satpam

                    </span>

                  </div>

                </div>

              )}

                  {(() => {
                    const ROOM_PHOTOS: Record<string, string[]> = {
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
                      "L3R1 Kelas Umum": [
                        "/images/ruangan/l3r1-ruang-kelas/1.jpg",
                        "/images/ruangan/l3r1-ruang-kelas/2.jpg",
                        "/images/ruangan/l3r1-ruang-kelas/3.jpg",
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
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                          <span>Dokumentasi Ruangan ({photos.length} Foto)</span>
                        </div>
                        <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-200/80 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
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
                            className="absolute left-2.5 top-1/2 -translate-y-1/2 size-8 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-white shadow-md flex items-center justify-center hover:scale-105 transition-transform cursor-pointer font-bold"
                            aria-label="Foto sebelumnya"
                          >
                            &lsaquo;
                          </button>
                          <button
                            type="button"
                            onClick={() => setDetailPhotoIndex((prev) => (prev + 1) % photos.length)}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 size-8 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-white shadow-md flex items-center justify-center hover:scale-105 transition-transform cursor-pointer font-bold"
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
                                  ? "w-4 bg-blue-700 dark:bg-cyan-400"
                                  : "w-2 bg-slate-300 dark:bg-slate-600"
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



                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">



                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-0.5">



                    Kapasitas Duduk



                  </span>



                  <div className="text-base font-heading font-black text-blue-950 dark:text-blue-200">



                    {selectedDetailRuang.kursi} Kursi Kuliah



                  </div>



                </div>



                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">



                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-0.5">



                    Meja Praktikum / Belajar



                  </span>



                  <div className="text-base font-heading font-black text-blue-950 dark:text-blue-200">



                    {selectedDetailRuang.meja} Unit Meja



                  </div>



                </div>



              </div>







              {/* Rincian Fasilitas Bawaan */}



              <div className="space-y-2.5">



                <h4 className="text-xs font-heading font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-2">



                  <ShieldCheck className="size-4 text-blue-700 dark:text-blue-400" />



                  <span>Kelengkapan Fasilitas Ruangan Standar</span>



                </h4>



                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">



                  <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">



                    <span>Proyektor &amp; Layar Lebar</span>



                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${



                      selectedDetailRuang.proyektor



                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"



                        : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"



                    }`}>



                      {selectedDetailRuang.proyektor ? "Tersedia" : "Tidak Ada"}



                    </span>



                  </div>



                  <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">



                    <span>LCD TV / Smart Display</span>



                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${



                      selectedDetailRuang.tv



                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"



                        : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"



                    }`}>



                      {selectedDetailRuang.tv ? "Tersedia" : "Tidak Ada"}



                    </span>



                  </div>



                  <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">



                    <span>Papan Tulis &amp; Whiteboard</span>



                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${



                      selectedDetailRuang.papanTulis



                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"



                        : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"



                    }`}>



                      {selectedDetailRuang.papanTulis ? "Tersedia" : "Tidak Ada"}



                    </span>



                  </div>



                  <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">



                    <span>AC &amp; Sirkulasi Udara</span>



                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">



                      Tersedia



                    </span>



                  </div>



                  <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">



                    <span>Koneksi Wi-Fi UNS SSO</span>



                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">



                      Aktif Penuh



                    </span>



                  </div>



                  <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">



                    <span>Kelistrikan Stopkontak Meja</span>



                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">



                      Terstandar



                    </span>



                  </div>



                </div>



              </div>







              {/* Dosen Verifikator Ruangan */}



              <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-slate-800/80 border border-blue-100 dark:border-slate-700">



                <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-900 dark:text-blue-300 block mb-1">



                  Verifikator Resmi Ruangan:



                </span>



                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">



                  {selectedDetailRuang.verifikatorDefault}



                </div>



                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">



                  Persetujuan izin penggunaan ruangan ini wajib melalui verifikasi pembimbing terkait sebelum diteruskan ke Satpam.



                </div>



              </div>



            </div>







            {/* Footer Modal Detail Ruangan */}



            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">



              <button



                type="button"



                onClick={() => setSelectedDetailRuang(null)}



                className="liquid-glass-btn px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors cursor-pointer"



              >



                Tutup



              </button>



              <button



                type="button"



                onClick={() => {



                  setFormRuangId(selectedDetailRuang.id);



                  setSelectedDetailRuang(null);



                  setActiveMenu("ajukan");



                }}



                className="liquid-glass-btn liquid-btn-primary px-4 py-2 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md"



              >



                <span>Ajukan Izin Ruang Ini</span>



                <ArrowRight className="size-3.5" />



              </button>



            </div>



          </div>



        </div>



      )}







      {/* MODAL 2: PENGESAHAN BERTAHAP RESMI DOSEN VERIFIKATOR (2-STEP VERIFICATION WIZARD) */}



      {reviewSuratModalOpen && reviewItem && (



        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">



          <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]">



            {/* Header Pengesahan Bertahap */}



            <div className="px-6 py-4 bg-blue-950 text-white border-b border-blue-900 space-y-3">



              <div className="flex items-center justify-between">



                <div className="flex items-center gap-3">



                  <div className="size-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black">



                    {verifikasiStep === 1 ? <FileCheck className="size-5" /> : <PenTool className="size-5" />}



                  </div>



                  <div>



                    <h3 className="font-heading font-black text-sm sm:text-base text-white">



                      {verifikasiStep === 1



                        ? "Tinjauan Lembar Permohonan Izin Akses"



                        : "Pengesahan Tanda Tangan & Konversi Barcode"}



                    </h3>



                    <p className="text-[11px] text-blue-200">



                      No. Tiket: <span className="font-mono font-bold text-amber-300">{reviewItem.noTiket}</span> &bull; UNS PSDKU Caruban Madiun



                    </p>



                  </div>



                </div>



                <button



                  type="button"



                  onClick={() => setReviewSuratModalOpen(false)}



                  className="liquid-glass-btn size-8 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"



                >



                  <X className="size-4" />



                </button>



              </div>







              {/* Stepper Indikator Alur Validasi */}



              <div className="grid grid-cols-2 gap-2 pt-1">



                <div className={`p-2 rounded-xl flex items-center gap-2 transition-all ${



                  verifikasiStep === 1



                    ? "bg-white/20 text-white border border-white/30"



                    : "bg-emerald-950/60 text-emerald-300 border border-emerald-800"



                }`}>



                  <div className={`size-5 rounded-full text-[10px] font-black flex items-center justify-center ${



                    verifikasiStep === 1 ? "bg-amber-400 text-slate-950" : "bg-emerald-500 text-white"



                  }`}>



                    {verifikasiStep === 1 ? "1" : <Check className="size-3 stroke-[3]" />}



                  </div>



                  <div className="text-[11px] font-bold truncate">



                    1. Tinjau Berkas &amp; Dokumen



                  </div>



                </div>







                <div className={`p-2 rounded-xl flex items-center gap-2 transition-all ${



                  verifikasiStep === 2



                    ? "bg-white/20 text-white border border-white/30"



                    : "bg-white/5 text-slate-400 border border-white/10"



                }`}>



                  <div className={`size-5 rounded-full text-[10px] font-black flex items-center justify-center ${



                    verifikasiStep === 2 ? "bg-amber-400 text-slate-950" : "bg-slate-700 text-slate-300"



                  }`}>



                    2



                  </div>



                  <div className="text-[11px] font-bold truncate">



                    2. Bubuhkan TTE &amp; Barcode



                  </div>



                </div>



              </div>



            </div>







            {/* LANGKAH 1: DOKUMEN TINJAUAN SURAT RESMI */}



            {verifikasiStep === 1 && (



              <>



                <div className="p-6 sm:p-8 space-y-5 overflow-y-auto text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900">



                  {/* Kop Dokumen Resmi Institusi D3 Teknik Informatika UNS Madiun */}



                  <div className="pb-3 border-b-2 border-slate-900 dark:border-slate-300">



                    <div className="bg-white rounded-lg p-1.5 flex items-center justify-center">



                      {/* eslint-disable-next-line @next/next/no-img-element */}



                      <img



                        src="/images/kop_surat_uns_madiun.png"



                        alt="Kop Surat Resmi Program Studi D3 Teknik Informatika K. Kab. Madiun - Sekolah Vokasi UNS"



                        className="w-full max-w-[850px] h-auto max-h-[115px] object-contain select-none"



                      />



                    </div>



                  </div>







                  {/* Judul Surat & Nomor Referensi */}



                  <div className="text-center space-y-1">



                    <h4 className="font-heading font-black text-xs sm:text-sm uppercase tracking-wider underline text-slate-900 dark:text-white">



                      SURAT IZIN AKSES DAN PENGGUNAAN RUANG / LABORATORIUM



                    </h4>



                    <div className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400">



                      Nomor: 048/UN27.22/SV-TI/IZN/2026 &bull; Ref: {reviewItem.noTiket}



                    </div>



                  </div>







                  {/* Konsiderans SOP */}



                  <p className="text-xs leading-relaxed text-justify text-slate-700 dark:text-slate-300">



                    Berdasarkan Standar Operasional Prosedur (SOP) Keamanan Kampus Universitas Sebelas Maret (Kampus Caruban Madiun) terkait penggunaan sarana akademik di luar jam perkuliahan reguler (Senin–Jumat pukul 17.15–21.00 WIB dan Akhir Pekan pukul 08.00–20.00 WIB), dengan ini diajukan permohonan izin resmi penggunaan fasilitas kepada:



                  </p>







                  {/* Tabel Data Mahasiswa Pemohon & Anggota (Deduplikasi) */}



                  <div className="overflow-x-auto rounded-xl border border-slate-300 dark:border-slate-700 text-xs">



                    <table className="w-full text-left">



                      <thead className="bg-slate-100 dark:bg-slate-800 font-bold border-b border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200">



                        <tr>



                          <th className="p-2.5 w-12 text-center">No</th>



                          <th className="p-2.5">Nama Mahasiswa</th>



                          <th className="p-2.5">NIM</th>



                          <th className="p-2.5">Program Studi</th>



                          <th className="p-2.5">Peran / Status</th>



                        </tr>



                      </thead>



                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">



                        <tr className="bg-blue-50/40 dark:bg-blue-950/30 font-semibold">



                          <td className="p-2.5 text-center font-bold">1</td>



                          <td className="p-2.5">{reviewItem.nama}</td>



                          <td className="p-2.5 font-mono">{reviewItem.nim}</td>



                          <td className="p-2.5">{reviewItem.prodi}</td>



                          <td className="p-2.5 text-blue-900 dark:text-blue-300 font-bold">Penanggung Jawab (Ketua)</td>



                        </tr>



                        {(() => {



                          const uniqueAnggota = (reviewItem.anggotaLain || []).filter(



                            (m, idx, self) =>



                              m.nim &&



                              m.nim.trim().toUpperCase() !== reviewItem.nim.trim().toUpperCase() &&



                              self.findIndex((s) => s.nim.trim().toUpperCase() === m.nim.trim().toUpperCase()) === idx



                          );



                          return uniqueAnggota.map((mhs, idx) => (



                            <tr key={idx}>



                              <td className="p-2.5 text-center">{idx + 2}</td>



                              <td className="p-2.5">{mhs.nama}</td>



                              <td className="p-2.5 font-mono">{mhs.nim}</td>



                              <td className="p-2.5">{mhs.prodi}</td>



                              <td className="p-2.5 text-slate-600 dark:text-slate-400">Anggota Peneliti / Praktikan</td>



                            </tr>



                          ));



                        })()}



                      </tbody>



                    </table>



                  </div>







                  {/* Rincian Fasilitas & Waktu Akses */}



                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">



                    <div className="font-bold text-slate-900 dark:text-white mb-1">Rincian Fasilitas &amp; Waktu Penggunaan:</div>



                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700 dark:text-slate-300">



                      <div><strong>Ruang / Fasilitas:</strong> {reviewItem.ruang} ({reviewItem.gedung})</div>



                      <div><strong>Kategori:</strong> {reviewItem.kategori === "lab" ? "Laboratorium Praktikum / TA" : "Ruang / Aula Pertemuan"}</div>



                      <div><strong>Hari / Tanggal:</strong> {reviewItem.tgl}</div>



                      <div><strong>Jam Akses:</strong> {reviewItem.jam.replace(/\s*WIB/gi, "")} WIB</div>



                    </div>



                    <div className="pt-1 text-slate-700 dark:text-slate-300">



                      <strong>Agenda / Keperluan:</strong> {reviewItem.agenda}



                    </div>



                  </div>







                  {/* Fasilitas Tambahan jika Ada */}



                  {reviewItem.fasilitasTambahan && reviewItem.fasilitasTambahan.length > 0 && (



                    <div className="p-3.5 rounded-xl bg-amber-50/60 dark:bg-slate-800/60 border border-amber-200/70 dark:border-slate-700 space-y-1.5 text-xs">



                      <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 dark:text-amber-300 block">



                        Permintaan Fasilitas &amp; Peralatan Tambahan



                      </span>



                      <div className="flex flex-wrap gap-1.5">



                        {reviewItem.fasilitasTambahan.map((fas, fIdx) => (



                          <span



                            key={fIdx}



                            className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-amber-300 dark:border-slate-700 text-[11px] font-semibold"



                          >



                            {fas}



                          </span>



                        ))}



                      </div>



                      {reviewItem.catatanFasilitas && (



                        <div className="text-xs text-slate-600 dark:text-slate-300 pt-1">



                          <strong>Catatan Tambahan:</strong> &ldquo;{reviewItem.catatanFasilitas}&rdquo;



                        </div>



                      )}



                    </div>



                  )}







                  {/* Kewajiban Pemegang Izin */}



                  <div className="p-3.5 rounded-xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-1 text-xs text-slate-600 dark:text-slate-300">



                    <div className="font-bold text-slate-800 dark:text-slate-200">Kewajiban Pemegang Izin:</div>



                    <ol className="list-decimal list-inside space-y-0.5 leading-relaxed text-[11px]">



                      <li>Menunjukkan dokumen izin resmi ini kepada Petugas Satpam di gerbang/pos kampus saat pengambilan kunci.</li>



                      <li>Menjaga kebersihan dan ketertiban fasilitas serta peralatan kerja laboratorium/ruangan.</li>



                      <li>Mematikan seluruh lampu, AC, dan mengembalikan kunci ruangan ke pos satpam tepat waktu setelah selesai.</li>



                    </ol>



                  </div>







                  {/* TANDA TANGAN RESMI MAHASISWA & DOSEN (FORMAT PARALEL & SELARAS) */}



                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">



                    {/* Kolom Kiri: TTD Mahasiswa Pemohon */}



                    <div className="border border-slate-300 dark:border-slate-700 rounded-xl p-4 bg-slate-50/70 dark:bg-slate-800/50 flex flex-col justify-between space-y-3">



                      <div className="space-y-1">



                        <div className="text-[11px] text-slate-500 dark:text-slate-400">



                          Madiun, {reviewItem.tgl}



                        </div>



                        <div className="text-xs font-bold text-slate-800 dark:text-slate-200">



                          Mahasiswa Pemohon (Penanggung Jawab):



                        </div>



                      </div>







                      {/* Stamp & Verification Mahasiswa SSO */}



                      <div className="flex items-center gap-2 py-1.5 px-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-fit">



                        <div className="size-7 rounded-md bg-blue-900 text-white flex items-center justify-center font-bold text-[10px]">



                          SSO



                        </div>



                        <div>



                          <div className="text-[9px] font-black uppercase tracking-wider text-blue-900 dark:text-blue-300 flex items-center gap-1">



                            <ShieldCheck className="size-3 text-emerald-500" />



                            <span>TERVERIFIKASI SSO UNS</span>



                          </div>



                          <div className="text-[8px] text-slate-500 dark:text-slate-400 font-mono">



                            ID: MHS-{reviewItem.nim}



                          </div>



                        </div>



                      </div>







                      <div className="pt-1">



                        <div className="font-heading font-extrabold text-xs text-slate-900 dark:text-white underline">



                          {reviewItem.nama}



                        </div>



                        <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">



                          NIM: {reviewItem.nim} &bull; {reviewItem.prodi}



                        </div>



                      </div>



                    </div>







                    {/* Kolom Kanan: TTD Dosen Verifikator */}



                    <div className="border border-blue-900/40 dark:border-blue-700/60 rounded-xl p-4 bg-blue-50/50 dark:bg-blue-950/40 flex flex-col justify-between space-y-3">



                      <div className="space-y-1">



                        <div className="text-[11px] text-slate-500 dark:text-slate-400">



                          Madiun, {reviewItem.waktuValidasi || reviewItem.tgl}



                        </div>



                        <div className="text-xs font-bold text-slate-800 dark:text-slate-200">



                          Menyetujui, {reviewItem.jenisIzin === "praktikum_ta" ? "Dosen Pembimbing / Kalab" : "Dosen Pembina HIMA"}:



                        </div>



                      </div>







                      {/* Stamp & Verification Dosen TTE Status */}



                      <div className="flex items-center gap-2 py-1.5 px-3 rounded-lg bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-900/60 w-fit">



                        <div className="size-7 rounded-md bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-[10px]">



                          TTE



                        </div>



                        <div>



                          <div className="text-[9px] font-black uppercase tracking-wider text-amber-900 dark:text-amber-300 flex items-center gap-1">



                            <Clock className="size-3 text-amber-500" />



                            <span>SIAP DISAHKAN (LANGKAH 2)</span>



                          </div>



                          <div className="text-[8px] text-slate-500 dark:text-slate-400 font-mono">



                            MENUNGGU PEMBUBUHAN TTE



                          </div>



                        </div>



                      </div>







                      <div className="pt-1">



                        <div className="font-heading font-extrabold text-xs text-blue-950 dark:text-cyan-300 underline">



                          {reviewItem.dosenPembimbing}



                        </div>



                        <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">



                          NIP: {reviewItem.dosenNip || "198506122010121001"}



                        </div>



                      </div>



                    </div>



                  </div>



                </div>







                {/* Footer Langkah 1 */}



                <div className="px-6 py-4 bg-slate-100 dark:bg-slate-800/90 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">



                  <button



                    type="button"



                    onClick={() => setReviewSuratModalOpen(false)}



                    className="liquid-glass-btn px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"



                  >



                    Tutup Tinjauan



                  </button>



                  <div className="flex items-center gap-2">



                    <button



                      type="button"



                      onClick={() => {



                        setRejectItemId(reviewItem.id);



                        setRejectReason("");



                        setReviewSuratModalOpen(false);



                        setRejectModalOpen(true);



                      }}



                      className="liquid-glass-btn px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all cursor-pointer shadow-sm"



                    >



                      Tolak Izin (Berikan Catatan)



                    </button>



                    <button



                      type="button"



                      onClick={() => {



                        setVerifikasiStep(2);



                        setManualSignatureDrawn(false);



                      }}



                      className="liquid-glass-btn liquid-btn-primary px-5 py-2 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md"



                    >



                      <span>Setujui &amp; Lanjut Tanda Tangan</span>



                      <ArrowRight className="size-3.5" />



                    </button>



                  </div>



                </div>



              </>



            )}







            {/* LANGKAH 2: TANDA TANGAN DIGITAL & KONVERSI BARCODE GATE PASS */}



            {verifikasiStep === 2 && (



              <>



                <div className="p-6 space-y-4 overflow-y-auto text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900">



                  {/* Ringkasan Berkas yang Disahkan */}



                  <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">



                    <div className="space-y-0.5">



                      <div className="font-extrabold text-blue-950 dark:text-blue-200">



                        {reviewItem.ruang} ({reviewItem.gedung})



                      </div>



                      <div className="text-slate-600 dark:text-slate-400">



                        Pemohon: <strong>{reviewItem.nama}</strong> ({reviewItem.nim}) &bull; {reviewItem.tgl} | {reviewItem.jam}



                      </div>



                    </div>



                    <button



                      type="button"



                      onClick={() => setVerifikasiStep(1)}



                      className="text-[11px] font-bold text-blue-700 dark:text-blue-400 hover:underline flex items-center gap-1 self-start sm:self-auto cursor-pointer"



                    >



                      <FileText className="size-3.5" />



                      <span>Lihat Ulang Berkas</span>



                    </button>



                  </div>







                  {/* Area Pad Tanda Tangan Manual */}



                  <div>



                    <div className="flex items-center justify-between mb-1.5">



                      <label className="text-xs font-heading font-bold text-slate-800 dark:text-slate-200">



                        Bubuhkan Tanda Tangan Manual Dosen:



                      </label>



                      <div className="flex items-center gap-2">



                        <button



                          type="button"



                          onClick={autoGenerateDosenSignature}



                          className="text-[11px] text-blue-700 dark:text-blue-400 font-bold hover:underline cursor-pointer"



                        >



                          Bantu Gambar TTE Otomatis



                        </button>



                        <span className="text-slate-300">|</span>



                        <button



                          type="button"



                          onClick={clearSignature}



                          className="text-[11px] text-rose-600 dark:text-rose-400 font-bold hover:underline flex items-center gap-0.5 cursor-pointer"



                        >



                          <Undo2 className="size-3" />



                          <span>Hapus</span>



                        </button>



                      </div>



                    </div>







                    {/* Canvas Box */}



                    <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50/50 dark:bg-slate-950 p-1 relative flex items-center justify-center">



                      <canvas



                        ref={sigCanvasRef}



                        width={600}



                        height={140}



                        onMouseDown={startDrawing}



                        onMouseMove={drawSignature}



                        onMouseUp={stopDrawing}



                        onMouseLeave={stopDrawing}



                        onTouchStart={startDrawing}



                        onTouchMove={drawSignature}



                        onTouchEnd={stopDrawing}



                        className="w-full h-[140px] bg-white dark:bg-slate-900 rounded-lg cursor-crosshair touch-none select-none block"



                      />



                      {!manualSignatureDrawn && (



                        <div className="absolute pointer-events-none text-center text-xs text-slate-400">



                          Goreskan tanda tangan Anda di sini menggunakan mouse atau stylus/layar sentuh



                        </div>



                      )}



                    </div>



                  </div>







                  {/* Konversi Barcode Gate Pass Satpam (Real-Time Preview) */}



                  <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2">



                    <div className="flex items-center justify-between">



                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">



                        <Barcode className="size-4 text-blue-700 dark:text-blue-400" />



                        <span>Konversi Barcode &amp; Gate Pass Kriptografis Resmi</span>



                      </span>



                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">



                        TTE SHA-256 Sah



                      </span>



                    </div>







                    {/* Visualisasi Barcode */}



                    <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center gap-1">



                      <div className="font-mono text-xs tracking-widest font-black text-slate-800 dark:text-slate-200">



                        UNS-GATEPASS-VALID-{reviewItem.noTiket.replace(/\//g, "-")}



                      </div>



                      <div className="flex items-center gap-[2px] h-9 py-1 px-4">



                        {[4, 2, 6, 1, 3, 5, 2, 4, 1, 6, 3, 2, 5, 1, 4, 2, 6, 3, 1, 5, 2, 4, 6, 2, 3].map((h, bIdx) => (



                          <div



                            key={bIdx}



                            className="bg-slate-900 dark:bg-slate-100"



                            style={{



                              width: `${(bIdx % 3) + 1.5}px`,



                              height: "100%",



                            }}



                          />



                        ))}



                      </div>



                      <div className="text-[9px] text-slate-500 dark:text-slate-400 font-mono">



                        VALIDATED BY {reviewItem.dosenPembimbing.toUpperCase()} &bull; SCAN GATEWAY POS SATPAM



                      </div>



                    </div>



                  </div>



                </div>







                {/* Footer Langkah 2 */}



                <div className="px-6 py-4 bg-slate-100 dark:bg-slate-800/90 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">



                  <button



                    type="button"



                    onClick={() => setVerifikasiStep(1)}



                    className="liquid-glass-btn px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer flex items-center gap-1.5"



                  >



                    <ArrowLeft className="size-3.5" />



                    <span>Kembali ke Berkas</span>



                  </button>



                  <button



                    type="button"



                    disabled={!!actionLoadingId}



                    onClick={async () => {



                      await handleApprove(reviewItem.id, "DIGITAL_CANVAS_SIGNATURE");



                      setReviewSuratModalOpen(false);



                    }}



                    className="liquid-glass-btn liquid-btn-primary px-5 py-2 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md disabled:opacity-50 disabled:cursor-not-allowed"



                  >



                    {actionLoadingId === "approve_" + reviewItem.id ? (



                      <Loader2 className="size-4 animate-spin text-white" />



                    ) : (



                      <Check className="size-4 text-emerald-300 stroke-[3]" />



                    )}



                    <span>



                      {actionLoadingId === "approve_" + reviewItem.id



                        ? "Memproses & Menerbitkan..."



                        : "Sahkan & Terbitkan Barcode Izin"}



                    </span>



                  </button>



                </div>



              </>



            )}



          </div>



        </div>



      )}







      {/* MODAL 4: ALASAN PENOLAKAN IZIN OLEH DOSEN */}



      {rejectModalOpen && rejectItemId && (



        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">



          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">



            {/* Header Modal Penolakan */}



            <div className="px-6 py-4 bg-rose-950 text-white flex items-center justify-between border-b border-rose-900">



              <div className="flex items-center gap-3">



                <div className="size-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-black">



                  <AlertTriangle className="size-5" />



                </div>



                <div>



                  <h3 className="font-heading font-black text-sm sm:text-base text-white">



                    Berikan Catatan Penolakan Izin



                  </h3>



                  <p className="text-[11px] text-rose-200">



                    Catatan akan otomatis dikirimkan ke WhatsApp mahasiswa pemohon



                  </p>



                </div>



              </div>



              <button



                type="button"



                onClick={() => setRejectModalOpen(false)}



                className="liquid-glass-btn size-8 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"



              >



                <X className="size-4" />



              </button>



            </div>







            {/* Body Form Penolakan */}



            <div className="p-6 space-y-4 text-slate-800 dark:text-slate-200">



              <div>



                <label className="text-xs font-heading font-bold text-slate-700 dark:text-slate-300 block mb-1.5">



                  Pilih Alasan Cepat Penolakan:



                </label>



                <div className="flex flex-wrap gap-1.5">



                  {[



                    "Jadwal bentrok dengan perkuliahan reguler / praktikum terjadwal.",



                    "Waktu permohonan melebihi batas toleransi jam malam SOP (20.00 WIB).",



                    "Rincian agenda atau proposal kegiatan belum lengkap.",



                    "Kapasitas ruangan tidak sesuai dengan jumlah peserta.",



                  ].map((preset, pIdx) => (



                    <button



                      key={pIdx}



                      type="button"



                      onClick={() => setRejectReason(preset)}



                      className="px-2.5 py-1 text-left text-[11px] rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"



                    >



                      {preset}



                    </button>



                  ))}



                </div>



              </div>







              <div>



                <label className="text-xs font-heading font-bold text-slate-700 dark:text-slate-300 block mb-1">



                  Catatan Penolakan Lengkap (Wajib):



                </label>



                <textarea



                  rows={4}



                  value={rejectReason}



                  onChange={(e) => setRejectReason(e.target.value)}



                  placeholder="Tuliskan catatan perbaikan atau alasan tidak menyetujui permohonan izin ini..."



                  className="w-full text-xs p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-rose-500 focus:outline-none"



                />



              </div>



            </div>







            {/* Footer Modal Penolakan */}



            <div className="px-6 py-4 bg-slate-100 dark:bg-slate-800/90 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2.5">



              <button



                type="button"



                onClick={() => setRejectModalOpen(false)}



                className="liquid-glass-btn px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"



              >



                Batal



              </button>



              <button



                type="button"



                disabled={!!actionLoadingId}



                onClick={async () => {



                  await handleReject(rejectItemId, rejectReason);



                  setRejectModalOpen(false);



                }}



                className="liquid-glass-btn px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md disabled:opacity-50 disabled:cursor-not-allowed"



              >



                {actionLoadingId === "reject_" + rejectItemId ? (



                  <Loader2 className="size-3.5 animate-spin text-white" />



                ) : (



                  <Send className="size-3.5" />



                )}



                <span>



                  {actionLoadingId === "reject_" + rejectItemId



                    ? "Mengirim Penolakan..."



                    : "Kirim Penolakan & Notif WA"}



                </span>



              </button>



            </div>



          </div>



        </div>



      )}







      {/* MODAL SETUP AWAL & PERBARUI PROFIL MAHASISWA UNS */}



      {profileModalOpen && (



        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">



          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-150 max-h-[92vh] flex flex-col">



            {/* Header Modal Setup Profil */}



            <div className="p-4 sm:p-5 bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 text-white flex items-center justify-between border-b border-blue-800 shrink-0">



              <div className="flex items-center gap-3">



                <div className="size-9 sm:size-10 rounded-xl sm:rounded-2xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center shrink-0">



                  <GraduationCap className="size-4.5 sm:size-5 text-amber-300" />



                </div>



                <div>



                  <h3 className="font-heading font-black text-xs sm:text-sm text-white">



                    Setup Data Profil Mahasiswa



                  </h3>



                  <p className="text-[10px] sm:text-[11px] text-blue-200">



                    Sinkronisasi data akun profil mahasiswa



                  </p>



                </div>



              </div>



              <button



                type="button"



                onClick={() => {



                  setProfileModalOpen(false);



                  if (typeof window !== "undefined") {



                    localStorage.setItem(`setup_dismissed_${emailParam}`, "true");



                  }



                }}



                className="size-7 sm:size-8 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"



              >



                <X className="size-4" />



              </button>



            </div>







            {/* Form Setup Profil */}



            <form onSubmit={handleSaveStudentProfile} className="p-4 sm:p-6 space-y-3.5 sm:space-y-4 overflow-y-auto flex-1">



              {/* Field 1: Email Google Student Resmi (Disabled / Readonly) */}



              <div>



                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">



                  Email Akun Google Student (@student.uns.ac.id):



                </label>



                <div className="relative">



                  <Mail className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />



                  <input



                    type="email"



                    disabled



                    value={studentProfile.email || emailParam}



                    className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 font-mono cursor-not-allowed"



                  />



                  <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">



                    Google SSO Aktif



                  </span>



                </div>



                <p className="text-[10px] text-slate-400 mt-1">



                  *Email resmi akun Google Student Anda otomatis terikat permanen.



                </p>



              </div>







              {/* Field 2 & 3: Nama Lengkap & NIM Mahasiswa */}



              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">



                <div>



                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">



                    Nama Lengkap Mahasiswa:



                  </label>



                  <input



                    type="text"



                    required



                    value={studentProfile.nama}



                    onChange={(e) => setStudentProfile({ ...studentProfile, nama: e.target.value })}



                    placeholder="Contoh: Ilham Eka Pratama"



                    className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-900 focus:outline-none"



                  />



                </div>



                <div>



                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">



                    Nomor Induk Mahasiswa (NIM):



                  </label>



                  <input



                    type="text"



                    required



                    value={studentProfile.nim}



                    onChange={(e) => setStudentProfile({ ...studentProfile, nim: e.target.value.toUpperCase() })}



                    placeholder="Contoh: V3423460"



                    className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono uppercase focus:ring-2 focus:ring-blue-900 focus:outline-none"



                  />



                </div>



              </div>







              {/* Field 4: Program Studi */}



              <div>



                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">



                  Program Studi (Prodi) di Kampus Madiun:



                </label>



                <select



                  value={studentProfile.prodi || "D3 Teknik Informatika"}



                  onChange={(e) => setStudentProfile({ ...studentProfile, prodi: e.target.value })}



                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-900 focus:outline-none"



                >



                  {prodiList.map((p) => (



                    <option key={p} value={p}>



                      {p}



                    </option>



                  ))}



                </select>



              </div>







              {/* Field 5: Nomor WhatsApp Aktif */}



              <div>



                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">



                  Nomor WhatsApp Aktif (Untuk Notifikasi ACC &amp; Gate Pass):



                </label>



                <div className="relative">



                  <Phone className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />



                  <input



                    type="tel"



                    required



                    value={studentProfile.no_wa}



                    onChange={(e) => setStudentProfile({ ...studentProfile, no_wa: e.target.value })}



                    placeholder="Contoh: 081234567890"



                    className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-900 focus:outline-none font-mono"



                  />



                </div>



                <p className="text-[10px] text-slate-400 mt-1">



                  *Nomor ini akan otomatis tersimpan sehingga Anda tidak perlu mengetik ulang saat pengajuan izin lab.



                </p>



              </div>







              {/* Tombol Aksi */}



              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2.5">



                <button



                  type="button"



                  onClick={() => {



                    setProfileModalOpen(false);



                    if (typeof window !== "undefined") {



                      localStorage.setItem(`setup_dismissed_${emailParam}`, "true");



                    }



                  }}



                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"



                >



                  Nanti Saja (Lewati)



                </button>



                <button



                  type="submit"



                  disabled={isSavingProfile}



                  className="liquid-glass-btn liquid-btn-primary px-5 py-2.5 rounded-xl text-white text-xs font-bold flex items-center gap-2 shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer disabled:opacity-50"



                >



                  {isSavingProfile ? (



                    <>



                      <Loader2 className="size-3.5 animate-spin text-amber-300" />



                      <span>Menyimpan ke sistem...</span>



                    </>



                  ) : (



                    <>



                      <Check className="size-3.5 text-amber-300" />



                      <span>Simpan &amp; Sinkronkan Profil</span>



                    </>



                  )}



                </button>



              </div>



            </form>



          </div>



        </div>



      )}







      {/* 4. BANNER PERSETUJUAN COOKIE & KEAMANAN SESI SSO */}



      <CookieBanner darkMode={darkMode} />



    </div>



  );



}







export default function DashboardPage() {



  return (



    <Suspense fallback={<div className="p-8 text-center text-xs font-bold text-slate-500">Memuat Dashboard Izin Akses...</div>}>



      <RuangkuDashboardContent />



    </Suspense>



  );



}



