"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Globe,
  CheckCircle2,
  MessageSquare,
  Sliders,
  Save,
  Send,
  Upload,
  RefreshCw,
  Check,
  Smartphone,
  ShieldCheck,
  FileText,
  AlertCircle,
  Copy,
  Loader2,
  Building2,
  Users,
  Edit2,
  Terminal,
  Info,
  ChevronRight,
  Phone,
  CheckCheck,
  Shield,
  Layers,
  Cpu,
  X,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Bell,
  Calendar,
  MapPin,
  ExternalLink,
  RotateCcw,
} from "lucide-react";
import { PengaturanPortal, WaTemplateItem, FooterPortalItem } from "./types";

interface SuperAdminPengaturanProps {
  darkMode: boolean;
  onToggleDarkMode?: () => void;
  onShowAlertSuccess: (msg: string) => void;
}

const SAPAAN_PRESETS = [
  "Petugas Keamanan & Satpam Kampus Madiun",
  "Satpam & Tim Jaga Malam",
  "Keamanan & Sarpras Kampus Madiun",
  "Petugas Keamanan & Pengawasan Fasilitas",
  "BMN, Teknisi Sarpras, dan Pramu Bakti",
  "Tim Pengelola Sarpras & Fasilitas Ruang",
  "Koordinator Kampus & Tim BMN Madiun",
];

const DYNAMIC_VARS = [
  { key: "{no_tiket}", desc: "Nomor Registrasi Tiket Izin" },
  { key: "{nama_mahasiswa}", desc: "Nama Lengkap Mahasiswa PIC" },
  { key: "{nim}", desc: "Nomor Induk Mahasiswa" },
  { key: "{prodi}", desc: "Program Studi Mahasiswa" },
  { key: "{nama_ruang}", desc: "Nama Fasilitas / Ruang / Lab" },
  { key: "{gedung}", desc: "Nama Gedung (Gedung Biru / Oranye)" },
  { key: "{tgl_kegiatan}", desc: "Tanggal Pelaksanaan" },
  { key: "{jam_kegiatan}", desc: "Sesi Waktu Kegiatan" },
  { key: "{agenda}", desc: "Keperluan / Agenda Riset" },
  { key: "{nama_dosen}", desc: "Dosen Pembimbing / Kalab" },
  { key: "{link_sistem}", desc: "Tautan Surat Resmi / Verifikasi TTE" },
  { key: "{sapaan_satpam}", desc: "Sapaan Resmi Grup Satpam" },
];

const DEFAULT_PENGATURAN: PengaturanPortal = {
  nama_portal: "MahaLab PASS UNS Kampus Caruban Madiun",
  hero_title: "Izin Riset, Lab & Fasilitas Mandiri Mahasiswa",
  sub_title: "Sistem Terpadu Izin Akses Laboratorium, Ruang Kuliah & Fasilitas Kampus",
  kampus_title: "Universitas Sebelas Maret (UNS) Kampus Caruban Madiun",
  subjudul_portal: "Universitas Sebelas Maret (UNS) Kampus Caruban Madiun",
  deskripsi_sistem: "Sistem Terpadu Izin Akses Laboratorium, Ruang Kuliah & Fasilitas Kampus",
  hero_tagline: "MahaLab UNS • Sistem Perizinan Akses Lab & Ruangan",
  hero_description:
    "Portal resmi mahasiswa Kampus Caruban Madiun untuk perizinan penggunaan laboratorium praktikum, riset TA, dan kegiatan HIMA di luar jam kuliah dengan verifikasi dosen dan notifikasi otomatis ke WAG Satpam.",
  logo_url: "/images/mahalab_logo.png",
  logo_institusi_url: "/images/logo_uns_transparent.png",
  hero_banner_image: "/images/hero_slide3.jpg",
  banner_public_url: "/hero/caruban_faculty.jpg",
  banner_login_url: "/hero/caruban_gate.jpg",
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
  wablas_domain: "https://smg.wablas.com",
  wablas_token: "MBJ6HeYdeuKbVwqJe2aAweZm3WVdTpjhh3xu6fnKN0qnYB3M0wA9URU",
  wablas_secret_key: "9ScrDrmZ",
  wablas_device_id: "MLNHYR",
  wablas_sender_phone: "628971194648",
  wablas_status: "connected",
  wa_group_satpam_id: "120363401334355735@g.us",
  wa_group_satpam_name: "SECURITY VOKASI MADIUN",
  wa_group_satpam_sapaan: "Petugas Keamanan & Satpam Kampus Madiun",
  wa_group_satpam_wajib_kirim: true,
  wa_emergency_phones: "081234567890, 082245891102",
  wa_templates: [
    {
      id: "tpl-1",
      kode: "submit_pinjam_ruang",
      judul: "Tahap 1: Notifikasi Permohonan Baru ke Dosen Pembimbing",
      target: "Dosen Pembimbing / Kalab / Pembina",
      trigger: "Otomatis terkirim ke WhatsApp Dosen Pembimbing saat mahasiswa mengajukan izin baru.",
      deskripsi: "Otomatis terkirim ke WhatsApp Dosen Pembimbing saat mahasiswa mengajukan izin baru.",
      pesan: `*[MahaLab UNS] PERMOHONAN IZIN AKSES LAB BARU*

Yth. Bapak/Ibu {nama_dosen},
Mahasiswa: {nama_mahasiswa} ({nim})
Ruangan: {nama_ruang} ({gedung})
Tanggal: {tgl_kegiatan} ({jam_kegiatan})
Agenda: {agenda}

Silakan tinjau dan verifikasi permohonan melalui portal:
{link_sistem}`,
      aktif: true,
    },
    {
      id: "tpl-2",
      kode: "approve_pinjam_ruang",
      judul: "Tahap 2: Notifikasi Persetujuan (ACC Dosen) ke Mahasiswa",
      target: "Mahasiswa Pemohon",
      trigger: "Otomatis terkirim ke WhatsApp Mahasiswa Pemohon saat Dosen Pembimbing mengesahkan izin.",
      deskripsi: "Otomatis terkirim ke WhatsApp Mahasiswa Pemohon saat Dosen Pembimbing mengesahkan izin.",
      pesan: `*[MahaLab UNS] IZIN AKSES DISETUJUI*

Yth. {nama_mahasiswa},
Permohonan izin akses ruangan Anda telah DISETUJUI oleh {nama_dosen}.

No. Tiket: {no_tiket}
Ruangan: {nama_ruang}
Jadwal: {tgl_kegiatan} | {jam_kegiatan}

Tunjukkan e-Gate Pass resmi ini kepada Petugas Satpam di pos gerbang kampus untuk check-in:
{link_sistem}`,
      aktif: true,
    },
    {
      id: "tpl-3",
      kode: "broadcast_satpam_pass",
      judul: "Tahap 3: Broadcast Gate Pass Resmi ke WAG Satpam",
      target: "Petugas Keamanan Satpam",
      trigger: "Otomatis terkirim ke grup SECURITY VOKASI MADIUN (120363401334355735@g.us) saat izin di-ACC.",
      deskripsi: "Otomatis terkirim ke grup SECURITY VOKASI MADIUN (120363401334355735@g.us) saat izin di-ACC.",
      pesan: `*[GATE PASS SATPAM UNS MADIUN] NOTIFIKASI IZIN AKSES VALID*

Kepada {sapaan_satpam},
Izin Akses Resmi Telah Disetujui:
Tiket: {no_tiket}
Penanggung Jawab: {nama_mahasiswa} ({nim})
Ruang: {nama_ruang} ({gedung})
Jam Akses: {jam_kegiatan}
Verifikator: {nama_dosen}

Mohon lakukan verifikasi check-in saat mahasiswa tiba di lokasi.
Akses Verifikasi: {link_sistem}`,
      aktif: true,
    },
    {
      id: "tpl-4",
      kode: "tolak_pinjam_ruang",
      judul: "Tahap 4: Pemberitahuan Penolakan Izin ke Mahasiswa",
      target: "Mahasiswa Pemohon",
      trigger: "Otomatis terkirim ke WhatsApp Mahasiswa apabila permohonan ditolak oleh Dosen Pembimbing.",
      deskripsi: "Otomatis terkirim ke WhatsApp Mahasiswa apabila permohonan ditolak oleh Dosen Pembimbing.",
      pesan: `*[MahaLab UNS] PEMBERITAHUAN PENOLAKAN IZIN AKSES*

Yth. {nama_mahasiswa},
Permohonan izin akses ruangan No. {no_tiket} di {nama_ruang} BELUM DAPAT DISETUJUI.
Alasan: {agenda}

Silakan sesuaikan jadwal atau koordinasikan kembali dengan dosen pembimbing.`,
      aktif: true,
    },
    {
      id: "tpl-5",
      kode: "finish_pinjam_ruang",
      judul: "Tahap 5: Laporan Selesai Akses & Kunci ke WAG Satpam & Mahasiswa",
      target: "Mahasiswa & WAG Satpam",
      trigger: "Otomatis terkirim saat petugas Satpam menyelesaikan check-out dan kunci disimpan di pos jaga.",
      deskripsi: "Otomatis terkirim saat petugas Satpam menyelesaikan check-out dan kunci disimpan di pos jaga.",
      pesan: `*[MahaLab UNS] PENGINGAT SELESAI AKSES RUANGAN*

Yth. {nama_mahasiswa} & {sapaan_satpam},
Penggunaan fasilitas {nama_ruang} telah selesai dan kunci telah diserahterimakan di Pos Satpam. Status ruangan kembali TERSEDIA pada sistem.`,
      aktif: true,
    },
  ],
};

export default function SuperAdminPengaturan({
  darkMode,
  onToggleDarkMode,
  onShowAlertSuccess,
}: SuperAdminPengaturanProps) {
  const [activeTab, setActiveTab] = useState<"whatsapp" | "general" | "preferensi">("whatsapp");
  const [config, setConfig] = useState<PengaturanPortal>(DEFAULT_PENGATURAN);
  const [soundAlerts, setSoundAlerts] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [testingWa, setTestingWa] = useState(false);
  const [sendingReminder, setSendingReminder] = useState(false);
  const [isSavingGeneral, setIsSavingGeneral] = useState(false);
  const [isSavingWa, setIsSavingWa] = useState(false);
  const [templateFilter, setTemplateFilter] = useState<string>("all");

  // Show / Hide Password Toggles
  const [showToken, setShowToken] = useState(false);
  const [showSecretKey, setShowSecretKey] = useState(false);

  // Modal Edit Group Satpam
  const [isEditingGroupName, setIsEditingGroupName] = useState(false);
  const [tempGroupName, setTempGroupName] = useState("");
  const [tempGroupId, setTempGroupId] = useState("");

  // Modal Testing WhatsApp
  const [isTestingModalOpen, setIsTestingModalOpen] = useState(false);
  const [testTargetType, setTestTargetType] = useState<"dosen" | "mahasiswa" | "satpam" | "custom">("dosen");
  const [testTargetPhone, setTestTargetPhone] = useState("085648918953");
  const [testTargetName, setTestTargetName] = useState("Darmawan Lahru Riatma, S.Kom., M.MT.");
  const [testCustomMessage, setTestCustomMessage] = useState(
    "*[UJI COBA WABLAS GATEWAY - UNS MADIUN]*\nHalo Bapak/Ibu Verifikator,\nIni adalah pesan konfirmasi pengujian WhatsApp Gateway sistem izin lab MahaLab PASS UNS Kampus Madiun.\n\nStatus: SISTEM ONLINE & SIAP DIGUNAKAN."
  );
  const [testResult, setTestResult] = useState<{ success?: boolean; message?: string; detail?: any } | null>(null);

  // Modal Reminder Selesai Sesi
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);
  const [reminderType, setReminderType] = useState<"h-1" | "jam_selesai">("h-1");
  const [reminderSpecificTicket, setReminderSpecificTicket] = useState("");
  const [reminderResult, setReminderResult] = useState<{ success?: boolean; message?: string; total?: number; details?: any } | null>(null);

  // Modal Tambah Multi-Group WhatsApp
  const [isAddingGroupModalOpen, setIsAddingGroupModalOpen] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [newGroupId, setNewGroupId] = useState("");
  const [newGroupSapaan, setNewGroupSapaan] = useState("Tim Koordinasi Kampus");

  // Modal Tambah Template WA (CRUD)
  const [isAddingTemplate, setIsAddingTemplate] = useState(false);
  const [newTplJudul, setNewTplJudul] = useState("");
  const [newTplKode, setNewTplKode] = useState("");
  const [newTplTarget, setNewTplTarget] = useState("");
  const [newTplTrigger, setNewTplTrigger] = useState("");
  const [newTplPesan, setNewTplPesan] = useState("");

  const fetchPengaturanFromDb = () => {
    fetch("/api/pengaturan")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          const s = data.settings;
          setConfig((prev) => ({
            ...prev,
            nama_portal: s.namaPortal || prev.nama_portal,
            subjudul_portal: s.subjudulPortal || prev.subjudul_portal,
            deskripsi_sistem: s.deskripsiSistem || prev.deskripsi_sistem,
            hero_tagline: s.heroTagline || prev.hero_tagline,
            hero_title: s.heroTitle || prev.hero_title,
            hero_description: s.heroDescription || prev.hero_description,
            logo_url: s.logoUrl || prev.logo_url,
            logo_institusi_url: s.logoInstitusiUrl || prev.logo_institusi_url,
            hero_banner_image: s.heroBannerImage || prev.hero_banner_image,
            stat_lab_count: s.statLabCount || prev.stat_lab_count,
            stat_lab_sub: s.statLabSub || prev.stat_lab_sub,
            stat_clash_text: s.statClashText || prev.stat_clash_text,
            stat_clash_sub: s.statClashSub || prev.stat_clash_sub,
            stat_satpam_text: s.statSatpamText || prev.stat_satpam_text,
            stat_satpam_sub: s.statSatpamSub || prev.stat_satpam_sub,
            footer_alamat: s.footerAlamat || prev.footer_alamat,
            footer_jam_ops: s.footerJamOps || prev.footer_jam_ops,
            footer_email: s.footerEmail || prev.footer_email,
            footer_phone: s.footerPhone || prev.footer_phone,
            maps_url: s.mapsUrl || prev.maps_url,
            copyright_text: s.copyrightText || prev.copyright_text,
            footer_portals: s.footerPortals || data.footerPortals || prev.footer_portals,
            wablas_domain: s.waGatewayServer || prev.wablas_domain,
            wablas_token: s.waGatewayToken || prev.wablas_token,
            wablas_secret_key: s.waApiSecretKey || prev.wablas_secret_key,
            wablas_device_id: s.waDeviceId || prev.wablas_device_id,
            wablas_sender_phone: s.waSenderNumber || prev.wablas_sender_phone,
            wa_group_satpam_id: s.waGroupSatpamId || "120363401334355735@g.us",
            wa_group_satpam_name: s.waGroupSatpamName || "SECURITY VOKASI MADIUN",
            wa_group_satpam_sapaan: s.waGroupSatpamSapaan || "Petugas Keamanan & Satpam Kampus Madiun",
            wa_group_satpam_wajib_kirim: typeof s.waGroupSatpamWajibKirim === "boolean" ? s.waGroupSatpamWajibKirim : true,
            wa_emergency_phones: s.waEmergencyPhones || "081234567890, 082245891102",
            wa_groups: Array.isArray(s.waGroups) && s.waGroups.length > 0 ? s.waGroups : prev.wa_groups,
            wa_templates: data.templates && data.templates.length > 0 ? data.templates : prev.wa_templates,
          }));
        }
      })
      .catch((err) => console.error("Gagal load pengaturan:", err));
  };

  useEffect(() => {
    fetchPengaturanFromDb();
  }, []);

  // Handler CRUD Tautan Portal Footer
  const handleAddFooterPortal = () => {
    const newPortal: FooterPortalItem = {
      id: "portal-" + Date.now(),
      nama: "Portal Baru",
      url: "https://",
      deskripsi: "Tautan Portal Kampus",
      icon: "building",
      aktif: true,
    };
    setConfig((prev) => ({
      ...prev,
      footer_portals: [...(prev.footer_portals || []), newPortal],
    }));
  };

  const handleRemoveFooterPortal = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      footer_portals: (prev.footer_portals || []).filter((p) => p.id !== id),
    }));
  };

  const handleUpdateFooterPortal = (id: string, updates: Partial<FooterPortalItem>) => {
    setConfig((prev) => ({
      ...prev,
      footer_portals: (prev.footer_portals || []).map((p) =>
        p.id === id ? { ...p, ...updates } : p
      ),
    }));
  };

  // Simpan Pengaturan Landing Page & Identitas
  const handleSaveLandingPage = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingGeneral(true);
    try {
      const res = await fetch("/api/pengaturan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          namaPortal: config.nama_portal,
          subjudulPortal: config.subjudul_portal,
          deskripsiSistem: config.deskripsi_sistem,
          heroTagline: config.hero_tagline,
          heroTitle: config.hero_title,
          heroDescription: config.hero_description,
          logoUrl: config.logo_url,
          logoInstitusiUrl: config.logo_institusi_url,
          heroBannerImage: config.hero_banner_image,
          statLabCount: config.stat_lab_count,
          statLabSub: config.stat_lab_sub,
          statClashText: config.stat_clash_text,
          statClashSub: config.stat_clash_sub,
          statSatpamText: config.stat_satpam_text,
          statSatpamSub: config.stat_satpam_sub,
          footerAlamat: config.footer_alamat,
          footerJamOps: config.footer_jam_ops,
          footerEmail: config.footer_email,
          footerPhone: config.footer_phone,
          mapsUrl: config.maps_url,
          copyrightText: config.copyright_text,
          footerPortals: config.footer_portals,
        }),
      });
      const data = await res.json();
      if (data.success) {
        onShowAlertSuccess("Seluruh parameter Landing Page, identitas portal, dan tautan footer berhasil diperbarui di database MySQL!");
        fetchPengaturanFromDb();
      } else {
        onShowAlertSuccess("Gagal: " + (data.message || "Terjadi kesalahan."));
      }
    } catch {
      onShowAlertSuccess("Gagal menyimpan parameter Landing Page.");
    } finally {
      setIsSavingGeneral(false);
    }
  };

  // Simpan Pengaturan WhatsApp, Multi-Group, & Template
  const handleSaveWa = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSavingWa(true);
    try {
      const res = await fetch("/api/pengaturan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          waGatewayServer: config.wablas_domain,
          waGatewayToken: config.wablas_token,
          waApiSecretKey: config.wablas_secret_key,
          waDeviceId: config.wablas_device_id,
          waSenderNumber: config.wablas_sender_phone,
          waGroupSatpamId: config.wa_group_satpam_id,
          waGroupSatpamName: config.wa_group_satpam_name,
          waGroupSatpamSapaan: config.wa_group_satpam_sapaan,
          waGroupSatpamWajibKirim: config.wa_group_satpam_wajib_kirim,
          waEmergencyPhones: config.wa_emergency_phones,
          waGroups: config.wa_groups || [],
          templates: config.wa_templates,
        }),
      });
      const data = await res.json();
      if (data.success) {
        onShowAlertSuccess("Konfigurasi Wablas API, WAG Satpam, Grup Tambahan, dan seluruh Template WhatsApp berhasil disimpan ke MySQL!");
        fetchPengaturanFromDb();
      } else {
        onShowAlertSuccess("Gagal: " + (data.message || "Terjadi kesalahan."));
      }
    } catch {
      onShowAlertSuccess("Gagal menyimpan pengaturan WhatsApp.");
    } finally {
      setIsSavingWa(false);
    }
  };

  // Buka Modal Pengingat
  const handleSendReminder = () => {
    setReminderResult(null);
    setIsReminderModalOpen(true);
  };

  // Eksekusi Pengingat via API /api/wa-reminder
  const executeSendReminderReal = async () => {
    setSendingReminder(true);
    setReminderResult(null);
    try {
      const res = await fetch("/api/wa-reminder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: reminderType,
          specificId: reminderSpecificTicket.trim() || undefined,
        }),
      });
      const data = await res.json();
      setReminderResult(data);
      if (data.success) {
        onShowAlertSuccess(data.message || "Pengingat berhasil dikirimkan via WhatsApp!");
      } else {
        onShowAlertSuccess("Kendala: " + (data.message || "Gagal memproses pengingat."));
      }
    } catch (err: any) {
      onShowAlertSuccess("Terjadi kendala saat mengeksekusi pengingat: " + err.message);
    } finally {
      setSendingReminder(false);
    }
  };

  // Buka Modal Testing WhatsApp
  const handleTestBroadcast = () => {
    setTestResult(null);
    setIsTestingModalOpen(true);
  };

  // Eksekusi Kirim Uji Coba WA via API /api/wa-test
  const executeSendTest = async () => {
    setTestingWa(true);
    setTestResult(null);
    try {
      const res = await fetch("/api/wa-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: testTargetPhone,
          targetName: testTargetName,
          targetType: testTargetType,
          message: testCustomMessage,
        }),
      });
      const data = await res.json();
      setTestResult(data);
      if (data.success) {
        onShowAlertSuccess(`Uji coba pesan WhatsApp BERHASIL terkirim ke ${testTargetName} (${testTargetPhone})!`);
      } else {
        onShowAlertSuccess(`Respon Gateway: ${data.gatewayResponse || data.message || "Perangkat belum terhubung."}`);
      }
    } catch (err: any) {
      onShowAlertSuccess("Gagal menghubungi server gateway: " + err.message);
    } finally {
      setTestingWa(false);
    }
  };

  // CRUD Multi-Group WhatsApp
  const handleAddCustomGroup = () => {
    if (!newGroupName.trim() || !newGroupId.trim()) {
      alert("Mohon isi Nama Grup dan Group ID (@g.us)");
      return;
    }
    const cleanId = newGroupId.trim().endsWith("@g.us") ? newGroupId.trim() : `${newGroupId.trim()}@g.us`;
    const newGrp = {
      id: "grp-" + Date.now().toString().slice(-4),
      name: newGroupName.trim(),
      groupId: cleanId,
      sapaan: newGroupSapaan.trim() || `Tim ${newGroupName.trim()}`,
      aktif: true,
    };
    const currentGroups = config.wa_groups || [];
    setConfig({
      ...config,
      wa_groups: [...currentGroups, newGrp],
    });
    setNewGroupName("");
    setNewGroupId("");
    setNewGroupSapaan("Tim Koordinasi Kampus");
    setIsAddingGroupModalOpen(false);
    onShowAlertSuccess(`Grup "${newGrp.name}" berhasil ditambahkan! Klik Simpan Pengaturan WhatsApp untuk menerapkan.`);
  };

  const handleRemoveCustomGroup = (groupId: string) => {
    if (!confirm("Hapus grup koordinasi ini dari daftar broadcast?")) return;
    const currentGroups = config.wa_groups || [];
    setConfig({
      ...config,
      wa_groups: currentGroups.filter((g) => g.id !== groupId),
    });
    onShowAlertSuccess("Grup telah dihapus dari daftar broadcast.");
  };

  const handleToggleGroupActive = (groupId: string) => {
    const currentGroups = config.wa_groups || [];
    setConfig({
      ...config,
      wa_groups: currentGroups.map((g) => (g.id === groupId ? { ...g, aktif: !g.aktif } : g)),
    });
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    onShowAlertSuccess(`Teks "${id}" berhasil disalin ke clipboard!`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyScannerScript = () => {
    const script = `(function(){const g=window.Store?.Chat?.models?.filter(c=>c.isGroup);if(!g||!g.length){alert("Buka grup WhatsApp Web terlebih dahulu!");return;}const active=window.Store?.Chat?.active();const id=active?.id?._serialized||g[0]?.id?._serialized;prompt("ID Grup Ditemukan! Tekan Ctrl+C lalu Enter:", id);})();`;
    navigator.clipboard.writeText(script);
    onShowAlertSuccess("Script Scanner Console WhatsApp Web berhasil disalin! Buka Console browser (F12) lalu tempelkan.");
  };

  const openEditGroupModal = () => {
    setTempGroupName(config.wa_group_satpam_name || "SECURITY VOKASI MADIUN");
    setTempGroupId(config.wa_group_satpam_id || "120363401334355735@g.us");
    setIsEditingGroupName(true);
  };

  const saveEditGroupModal = () => {
    if (!tempGroupName.trim() || !tempGroupId.trim()) return;
    setConfig({
      ...config,
      wa_group_satpam_name: tempGroupName.trim(),
      wa_group_satpam_id: tempGroupId.trim(),
    });
    setIsEditingGroupName(false);
    onShowAlertSuccess(`Identitas grup diperbarui: ${tempGroupName.trim()}`);
  };

  // CRUD Template WA: Tambah
  const handleCreateTemplate = () => {
    if (!newTplJudul.trim() || !newTplPesan.trim()) {
      alert("Mohon lengkapi Judul dan Isi Pesan Template.");
      return;
    }
    const newId = `tpl-${Date.now().toString().slice(-4)}`;
    const newTemplateItem: WaTemplateItem = {
      id: newId,
      kode: newTplKode.trim() || `custom_${Date.now().toString().slice(-4)}`,
      judul: newTplJudul.trim(),
      target: newTplTarget.trim() || "Penerima Kustom",
      trigger: newTplTrigger.trim() || "Pemicu Manual / Otomatis",
      deskripsi: newTplTrigger.trim() || "Template pesan kustom",
      pesan: newTplPesan.trim(),
      aktif: true,
    };

    setConfig({
      ...config,
      wa_templates: [...config.wa_templates, newTemplateItem],
    });
    setIsAddingTemplate(false);
    setNewTplJudul("");
    setNewTplKode("");
    setNewTplTarget("");
    setNewTplTrigger("");
    setNewTplPesan("");
    onShowAlertSuccess(`Template baru "${newTemplateItem.judul}" berhasil ditambahkan! Jangan lupa klik Simpan Pengaturan WhatsApp.`);
  };

  // CRUD Template WA: Hapus
  const handleDeleteTemplate = (id: string) => {
    if (config.wa_templates.length <= 1) {
      alert("Minimal harus ada 1 template di dalam sistem.");
      return;
    }
    if (!confirm("Apakah Anda yakin ingin menghapus template ini dari daftar?")) return;

    const updated = config.wa_templates.filter((t) => t.id !== id);
    setConfig({ ...config, wa_templates: updated });
    onShowAlertSuccess("Template berhasil dihapus. Klik Simpan Pengaturan WhatsApp untuk menerapkan ke database.");
  };

  // CRUD Template WA: Toggle Aktif
  const handleToggleTemplateActive = (id: string) => {
    const updated = config.wa_templates.map((t) =>
      t.id === id ? { ...t, aktif: !t.aktif } : t
    );
    setConfig({ ...config, wa_templates: updated });
    const current = updated.find((t) => t.id === id);
    onShowAlertSuccess(`Status template diubah: ${current?.aktif ? "AKTIF" : "NONAKTIF"}`);
  };

  // CRUD Template WA: Duplikasi
  const handleDuplicateTemplate = (id: string) => {
    const source = config.wa_templates.find((t) => t.id === id);
    if (!source) return;
    const newId = `tpl-${Date.now().toString().slice(-4)}`;
    const cloned: WaTemplateItem = {
      ...source,
      id: newId,
      kode: `${source.kode}_salinan`,
      judul: `${source.judul} (Salinan)`,
    };
    setConfig({ ...config, wa_templates: [...config.wa_templates, cloned] });
    onShowAlertSuccess(`Template "${source.judul}" berhasil diduplikasi!`);
  };

  // CRUD Template WA: Reset ke Format Bawaan
  const handleResetTemplate = (id: string) => {
    const defaultItem = DEFAULT_PENGATURAN.wa_templates.find((t) => t.id === id);
    if (!defaultItem) {
      alert("Template ini adalah template kustom dan tidak memiliki format bawaan.");
      return;
    }
    if (!confirm(`Kembalikan isi pesan "${defaultItem.judul}" ke format resmi bawaan UNS?`)) return;
    const updated = config.wa_templates.map((t) =>
      t.id === id ? { ...defaultItem } : t
    );
    setConfig({ ...config, wa_templates: updated });
    onShowAlertSuccess(`Template "${defaultItem.judul}" berhasil di-reset ke format bawaan.`);
  };

  // CRUD Template WA: Update Field Metadata
  const handleUpdateTemplateField = (
    id: string,
    field: keyof WaTemplateItem,
    value: any
  ) => {
    const updated = config.wa_templates.map((t) =>
      t.id === id ? { ...t, [field]: value } : t
    );
    setConfig({ ...config, wa_templates: updated });
  };

  const filteredTemplates = config.wa_templates.filter((t) => {
    if (templateFilter === "all") return true;
    return t.id === templateFilter;
  });


  // State & Handler Upload Foto (Logo & Banner)
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: keyof PengaturanPortal
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingField(fieldName as string);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.success && data.url) {
        setConfig((prev) => ({
          ...prev,
          [fieldName]: data.url,
        }));
        onShowAlertSuccess(`Gambar berhasil diunggah! URL baru telah disetel ke ${fieldName}.`);
      } else {
        alert(data.message || "Gagal mengunggah foto.");
      }
    } catch (err: any) {
      alert("Terjadi kesalahan jaringan saat mengunggah foto.");
    } finally {
      setUploadingField(null);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-6 animate-fade-up">
      {/* 3 SUMMARY STAT CARDS (Sesuai Referensi Ruangku) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1: Logo Institusi */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Logo Institusi
            </span>
            <span className="text-lg font-extrabold text-slate-900 dark:text-white font-heading">
              Terpasang
            </span>
            <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold block mt-0.5">
              Vector Crest Aktif
            </span>
          </div>
          <div className="size-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
            <CheckCircle2 className="size-5" />
          </div>
        </div>

        {/* Card 2: WhatsApp Gateway */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              WhatsApp Gateway
            </span>
            <span className="text-lg font-extrabold text-emerald-900 dark:text-emerald-300 font-heading">
              Wablas Active
            </span>
            <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium block mt-0.5">
              Gateway &amp; Broadcast Aktif
            </span>
          </div>
          <div className="size-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
            <MessageSquare className="size-5" />
          </div>
        </div>

        {/* Card 3: Template WhatsApp */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Template WhatsApp
            </span>
            <span className="text-lg font-extrabold text-slate-900 dark:text-white font-heading">
              {config.wa_templates.length} Template
            </span>
            <span className="text-[11px] text-blue-700 dark:text-cyan-300 font-semibold block mt-0.5">
              Alur Perizinan Kampus
            </span>
          </div>
          <div className="size-11 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-800 dark:text-cyan-300 flex items-center justify-center">
            <Sliders className="size-5" />
          </div>
        </div>
      </div>

      {/* TAB SELECTOR */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => setActiveTab("whatsapp")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all shadow-2xs border cursor-pointer ${
            activeTab === "whatsapp"
              ? "bg-emerald-700 dark:bg-emerald-600 text-white border-emerald-700 ring-2 ring-emerald-400/40"
              : "bg-white dark:bg-slate-900 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800"
          }`}
        >
          <MessageSquare className="size-4 text-emerald-300" />
          <span>Konfigurasi WhatsApp Gateway (Wablas API)</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full font-black bg-emerald-900/60 text-emerald-200 border border-emerald-400/40">
            {config.wa_templates.length} AKTIF
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("general")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-2xs border cursor-pointer ${
            activeTab === "general"
              ? "bg-blue-950 dark:bg-blue-900 text-white border-blue-950 dark:border-blue-700 ring-2 ring-cyan-400/30"
              : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-800"
          }`}
        >
          <Globe className="size-4 text-amber-400" />
          <span>Identitas Portal &amp; Landing Page CRUD</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("preferensi")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-2xs border cursor-pointer ${
            activeTab === "preferensi"
              ? "bg-slate-900 dark:bg-slate-800 text-white border-slate-900 dark:border-slate-700 ring-2 ring-slate-400/30"
              : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-800"
          }`}
        >
          <Sliders className="size-4 text-slate-400" />
          <span>Preferensi Tampilan &amp; Keamanan</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: WHATSAPP GATEWAY (WABLAS API & GROUP SATPAM & TEMPLATES) */}
      {/* ========================================================================= */}
      {activeTab === "whatsapp" && (
        <div className="space-y-6">
          {/* 1. KOTAK PARAMETER WABLAS (Persis Screenshot User) */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xs transition-colors">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white font-heading">
                    Konfigurasi WhatsApp Gateway (Wablas API)
                  </h2>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[11px] font-extrabold border border-emerald-300 dark:border-emerald-800">
                    <span className="size-2 rounded-full bg-emerald-500 animate-ping"></span>
                    <span>Gateway Terhubung</span>
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Parameter endpoint dan API Secret Token untuk pengiriman notifikasi otomatis peminjaman ruang &amp; reminder
                </p>
              </div>

              {/* DUA TOMBOL AKSI ATAS (Persis Screenshot) */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleSendReminder}
                  disabled={sendingReminder}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer disabled:opacity-50"
                >
                  {sendingReminder ? (
                    <Loader2 className="size-3.5 animate-spin text-white" />
                  ) : (
                    <Bell className="size-3.5" />
                  )}
                  <span>Kirim Pengingat H-1 &amp; Hari H</span>
                </button>

                <button
                  type="button"
                  onClick={handleTestBroadcast}
                  disabled={testingWa}
                  className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer disabled:opacity-50"
                >
                  {testingWa ? (
                    <Loader2 className="size-3.5 animate-spin text-white" />
                  ) : (
                    <Send className="size-3.5" />
                  )}
                  <span>Kirim Tes Pesan WA</span>
                </button>
              </div>
            </div>

            {/* FORM INPUT SESUAI SCREENSHOT RUANGKU */}
            <div className="space-y-4 text-xs">
              {/* BARIS 1: DOMAIN, API KEY, API SECRET KEY */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                {/* Domain / Base URL Gateway */}
                <div className="md:col-span-4">
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                    Domain / Base URL Gateway
                  </label>
                  <input
                    type="text"
                    value={config.wablas_domain}
                    onChange={(e) => setConfig({ ...config, wablas_domain: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none focus:border-emerald-500"
                    placeholder="https://smg.wablas.com"
                  />
                </div>

                {/* API Key / Token Wablas */}
                <div className="md:col-span-4">
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-200 font-heading">
                      API Key / Token Wablas
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowToken(!showToken)}
                      className="text-[11px] font-bold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      {showToken ? <EyeOff className="size-3" /> : <Eye className="size-3" />}
                      <span>{showToken ? "Sembunyikan" : "Tampilkan"}</span>
                    </button>
                  </div>
                  <input
                    type={showToken ? "text" : "password"}
                    value={config.wablas_token}
                    onChange={(e) => setConfig({ ...config, wablas_token: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-mono font-semibold focus:outline-none focus:border-emerald-500"
                    placeholder="MBJ6HeYdeuKbVwqJe2aAweZm3WVdTpjhh3xu6fnKN0qnYB3M0wA9URU"
                  />
                </div>

                {/* API Secret Key Wablas */}
                <div className="md:col-span-4">
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-200 font-heading">
                      API Secret Key Wablas
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowSecretKey(!showSecretKey)}
                      className="text-[11px] font-bold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      {showSecretKey ? <EyeOff className="size-3" /> : <Eye className="size-3" />}
                      <span>{showSecretKey ? "Sembunyikan" : "Tampilkan"}</span>
                    </button>
                  </div>
                  <input
                    type={showSecretKey ? "text" : "password"}
                    value={config.wablas_secret_key || "9ScrDrmZ"}
                    onChange={(e) => setConfig({ ...config, wablas_secret_key: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-mono font-semibold focus:outline-none focus:border-emerald-500"
                    placeholder="9ScrDrmZ"
                  />
                </div>
              </div>

              {/* BARIS 2: DEVICE ID & NOMOR PENGIRIM */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                    Device ID Wablas
                  </label>
                  <input
                    type="text"
                    value={config.wablas_device_id || "MLNHYR"}
                    onChange={(e) => setConfig({ ...config, wablas_device_id: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-mono font-bold focus:outline-none focus:border-emerald-500"
                    placeholder="MLNHYR"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                    Nomor WhatsApp Pengirim (Sender Number)
                  </label>
                  <input
                    type="text"
                    value={config.wablas_sender_phone}
                    onChange={(e) => setConfig({ ...config, wablas_sender_phone: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none focus:border-emerald-500"
                    placeholder="628971194648"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 2. NOTIFIKASI MASUK WHATSAPP GROUP (WA GRUP) */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xs transition-colors space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white font-heading flex items-center gap-2">
                  <Users className="size-5 text-blue-900 dark:text-cyan-400" />
                  <span>Notifikasi Masuk WhatsApp Group (WA Grup)</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Broadcast permohonan reservasi ruang otomatis ke grup WhatsApp koordinasi kampus.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  Wablas Group Broadcast Siap
                </span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-cyan-300 border border-blue-300 dark:border-blue-800">
                  1 Grup Terdaftar
                </span>
              </div>
            </div>

            {/* KARTU GRUP SATPAM: SECURITY VOKASI MADIUN */}
            <div className="rounded-2xl border-2 border-blue-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-850 p-5 space-y-4 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={config.wa_group_satpam_wajib_kirim ?? true}
                    onChange={(e) => setConfig({ ...config, wa_group_satpam_wajib_kirim: e.target.checked })}
                    className="size-5 rounded text-blue-900 focus:ring-blue-800 mt-0.5 cursor-pointer"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-heading font-black text-sm text-slate-900 dark:text-white uppercase tracking-tight">
                        {config.wa_group_satpam_name || "SECURITY VOKASI MADIUN"}
                      </span>
                      <button
                        type="button"
                        onClick={openEditGroupModal}
                        className="px-2.5 py-0.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[11px] font-bold flex items-center gap-1 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                      >
                        <Edit2 className="size-3 text-slate-500" />
                        <span>Edit Nama</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-cyan-300 border border-blue-200 dark:border-blue-800">
                        Keamanan &amp; Sarpras
                      </span>
                      <span className="font-mono text-xs text-slate-600 dark:text-slate-300 font-bold">
                        ID: {config.wa_group_satpam_id || "120363401334355735@g.us"}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold border border-emerald-300 dark:border-emerald-800">
                  <Check className="size-3.5" />
                  <span>Wajib Kirim</span>
                </span>
              </div>

              {/* SAPAAN KHUSUS WAG */}
              <div className="space-y-2 text-xs">
                <label className="block font-bold text-slate-700 dark:text-slate-300">
                  Sapaan Khusus untuk Grup Ini:
                  <span className="font-normal text-slate-500 block text-[11px]">
                    Menggantikan sapaan <code className="text-blue-600 dark:text-cyan-400 font-mono">&#123;sapaan_satpam&#125;</code>
                  </span>
                </label>
                <input
                  type="text"
                  value={config.wa_group_satpam_sapaan || "Petugas Keamanan & Satpam Kampus Madiun"}
                  onChange={(e) => setConfig({ ...config, wa_group_satpam_sapaan: e.target.value })}
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-800"
                />

                {/* PILIHAN SAPAAN RESMI KAMPUS (7 PILLS) */}
                <div className="pt-2">
                  <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-400 block mb-1.5 uppercase tracking-wider">
                    Pilihan Sapaan Resmi Kampus:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {SAPAAN_PRESETS.map((sapaan) => {
                      const isSelected = config.wa_group_satpam_sapaan === sapaan;
                      return (
                        <button
                          key={sapaan}
                          type="button"
                          onClick={() => setConfig({ ...config, wa_group_satpam_sapaan: sapaan })}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                            isSelected
                              ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs"
                              : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400"
                          }`}
                        >
                          {isSelected ? "• " : ""}{sapaan}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* PRATINJAU SAPAAN DI WAG */}
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-xs">
                <span className="font-bold block mb-1 uppercase tracking-wider text-[10px]">
                  Pratinjau Sapaan di Grup Satpam:
                </span>
                <p className="font-mono text-[11px] leading-relaxed">
                  *GATE PASS SATPAM UNS MADIUN*<br />
                  Kepada *{config.wa_group_satpam_sapaan || "Petugas Keamanan & Satpam Kampus Madiun"}*,<br />
                  Telah disetujui izin akses resmi di *Laboratorium Software Engineering* oleh Dosen Pembimbing...
                </p>
              </div>
            </div>

            {/* DAFTAR GRUP KOORDINASI TAMBAHAN (MULTI-GROUP) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider font-heading flex items-center gap-1.5">
                    <Layers className="size-3.5 text-blue-800 dark:text-cyan-400" />
                    <span>Grup Koordinasi WhatsApp Tambahan (Multi-Group)</span>
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Notifikasi persetujuan (ACC) dan reminder otomatis juga dibroadcast ke grup berikut.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddingGroupModalOpen(true)}
                  className="px-3 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <Plus className="size-3.5" />
                  <span>Tambah Grup WhatsApp</span>
                </button>
              </div>

              {config.wa_groups && config.wa_groups.filter(g => g.groupId !== config.wa_group_satpam_id).length > 0 ? (
                <div className="space-y-3">
                  {config.wa_groups
                    .filter(g => g.groupId !== config.wa_group_satpam_id)
                    .map((grp) => (
                      <div
                        key={grp.id}
                        className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 p-4 space-y-2.5 transition-all"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              checked={grp.aktif}
                              onChange={() => handleToggleGroupActive(grp.id)}
                              className="size-4 rounded text-blue-900 focus:ring-blue-800 mt-0.5 cursor-pointer"
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-heading font-black text-xs text-slate-900 dark:text-white uppercase">
                                  {grp.name}
                                </span>
                                <span
                                  className={`text-[10px] font-extrabold px-2 py-0.2 rounded-md ${
                                    grp.aktif
                                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                                      : "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-400"
                                  }`}
                                >
                                  {grp.aktif ? "Aktif Kirim" : "Dinonaktifkan"}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                  ID: {grp.groupId}
                                </span>
                                <span className="text-[10px] text-slate-400">•</span>
                                <span className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                                  Sapaan: {grp.sapaan || "Tim Koordinasi"}
                                </span>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleRemoveCustomGroup(grp.id)}
                            className="text-rose-600 hover:text-rose-800 dark:text-rose-400 p-1 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
                            title="Hapus grup ini"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/30 text-center text-xs text-slate-500 dark:text-slate-400">
                  Belum ada grup koordinasi tambahan. Klik tombol <b>Tambah Grup WhatsApp</b> jika ingin mengirim broadcast ke WAG Tim Kerjasama, Ormawa, atau Sarpras.
                </div>
              )}
            </div>

            {/* PANDUAN PRAKTIS GROUP ID */}
            <div className="p-5 rounded-2xl bg-blue-50/60 dark:bg-slate-850 border border-blue-200 dark:border-slate-700 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-blue-200/60 dark:border-slate-700 pb-2">
                <div>
                  <h4 className="font-heading font-extrabold text-xs sm:text-sm text-blue-950 dark:text-cyan-300 flex items-center gap-2">
                    <Terminal className="size-4 text-blue-800 dark:text-cyan-400" />
                    <span>Panduan Praktis Mendapatkan WhatsApp Group ID (Format @g.us)</span>
                  </h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Gunakan Group ID unik berakhiran @g.us agar broadcast notifikasi terkirim tepat sasaran.
                  </p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-200 dark:bg-blue-900 text-blue-900 dark:text-cyan-200 shrink-0">
                  2 Metode Resmi
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Metode 1 */}
                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-blue-950 dark:text-cyan-300">
                      Metode 1: Cepat via Browser Console
                    </span>
                    <span className="text-[10px] font-extrabold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
                      Paling Mudah
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Cukup salin script ini, tempel di Console WhatsApp Web, dan Group ID langsung disalin otomatis.
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyScannerScript}
                    className="w-full py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <Copy className="size-3.5" />
                    <span>Salin Script Scanner Console</span>
                  </button>
                  <ol className="text-[10px] text-slate-500 dark:text-slate-400 space-y-1 list-decimal pl-4 pt-1">
                    <li>Buka WhatsApp Web di browser PC dan klik grup {config.wa_group_satpam_name}.</li>
                    <li>Tekan tombol F12 pada keyboard, lalu klik tab <b>Console</b>.</li>
                    <li>Jika ada peringatan keamanan, ketik: <code className="font-mono text-amber-600">allow pasting</code> lalu Enter.</li>
                    <li>Tempelkan (Ctrl + V) script scanner, lalu tekan Enter.</li>
                    <li>Pop-up akan muncul menampilkan ID: <code className="font-mono text-blue-600">{config.wa_group_satpam_id}</code>.</li>
                  </ol>
                </div>

                {/* Metode 2 */}
                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-blue-950 dark:text-cyan-300">
                      Metode 2: Alternatif via Wablas Phonebook
                    </span>
                    <span className="text-[10px] font-extrabold text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                      Akses Dashboard Bot
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Bagi administrator yang memiliki akses langsung ke server pengirim Wablas API.
                  </p>
                  <ol className="text-[11px] text-slate-600 dark:text-slate-400 space-y-1.5 list-decimal pl-4 pt-1">
                    <li>Masuk ke dashboard server Wablas (<code className="text-blue-600 font-mono">{config.wablas_domain}</code>).</li>
                    <li>Buka menu: <b>Phonebook &rarr; WA Group</b>.</li>
                    <li>Cari grup <b>{config.wa_group_satpam_name}</b>.</li>
                    <li>Salin kode 18 digit lalu tambahkan akhiran <code className="font-mono text-blue-600 font-bold">@g.us</code>.</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* NOMOR DARURAT TAMBAHAN */}
            <div>
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                Kontak WhatsApp Darurat Tambahan (Opsional):
              </label>
              <input
                type="text"
                value={config.wa_emergency_phones || ""}
                onChange={(e) => setConfig({ ...config, wa_emergency_phones: e.target.value })}
                placeholder="081234567890, 082245891102"
                className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* 3. MANAJEMEN CRUD TEMPLATE WHATSAPP */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xs transition-colors space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-heading flex items-center gap-2">
                  <FileText className="size-5 text-emerald-600" />
                  <span>Manajemen CRUD Template Notifikasi WhatsApp (Wablas Gateway)</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Kelola narasi pesan dinamis untuk notifikasi verifikasi dosen, notifikasi ACC mahasiswa, dan broadcast pos satpam.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  {config.wa_templates.length} TEMPLATE AKTIF
                </span>
                <button
                  type="button"
                  onClick={() => setIsAddingTemplate(true)}
                  className="px-3.5 py-1.5 rounded-xl bg-blue-950 hover:bg-blue-900 text-amber-400 font-extrabold text-xs flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                >
                  <Plus className="size-3.5" />
                  <span>Tambah Template WA</span>
                </button>
              </div>
            </div>

            {/* VARIABEL DINAMIS TAGS */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 space-y-2">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Layers className="size-3.5 text-blue-900 dark:text-cyan-400" />
                <span>Variabel Dinamis yang Tersedia (Klik tag untuk menyalin):</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {DYNAMIC_VARS.map((v) => (
                  <button
                    key={v.key}
                    type="button"
                    onClick={() => handleCopy(v.key, v.key)}
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 hover:border-blue-800 font-mono text-[11px] font-bold text-blue-950 dark:text-cyan-300 flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                    title={v.desc}
                  >
                    <span>{v.key}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* FILTER TAHAPAN TEMPLATE */}
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
              <button
                type="button"
                onClick={() => setTemplateFilter("all")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  templateFilter === "all"
                    ? "bg-blue-950 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
                }`}
              >
                Semua Tahapan ({config.wa_templates.length})
              </button>
              {config.wa_templates.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTemplateFilter(t.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    templateFilter === t.id
                      ? "bg-emerald-700 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
                  }`}
                >
                  Tahap {idx + 1}
                </button>
              ))}
            </div>

            {/* DAFTAR TEMPLATE (CRUD CARDS) */}
            <div className="space-y-4">
              {filteredTemplates.map((tpl) => {
                const originalIndex = config.wa_templates.findIndex((item) => item.id === tpl.id);
                const isDefaultTpl = DEFAULT_PENGATURAN.wa_templates.some((d) => d.id === tpl.id);
                return (
                  <div
                    key={tpl.id}
                    className={`p-5 rounded-2xl border-2 transition-all space-y-4 shadow-2xs ${
                      tpl.aktif
                        ? "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                        : "border-slate-200/60 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 opacity-80"
                    }`}
                  >
                    {/* Header Card: Nomor, Judul Input, Aktif Toggle & Aksi */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                      <div className="flex items-center gap-2.5 flex-1">
                        <span className="size-7 rounded-xl bg-blue-950 text-amber-400 text-xs font-black flex items-center justify-center font-heading shrink-0">
                          {originalIndex + 1}
                        </span>
                        <div className="flex-1">
                          <input
                            type="text"
                            value={tpl.judul}
                            onChange={(e) => handleUpdateTemplateField(tpl.id, "judul", e.target.value)}
                            className="w-full font-heading font-black text-sm text-slate-900 dark:text-white bg-transparent border-b border-transparent hover:border-slate-300 dark:hover:border-slate-600 focus:border-emerald-500 focus:bg-slate-50 dark:focus:bg-slate-800 px-1 py-0.5 rounded transition-all focus:outline-none"
                            placeholder="Judul Template"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {/* Status Aktif Toggle Button */}
                        <button
                          type="button"
                          onClick={() => handleToggleTemplateActive(tpl.id)}
                          className={`text-[11px] font-extrabold px-3 py-1 rounded-lg border transition-colors cursor-pointer flex items-center gap-1.5 ${
                            tpl.aktif
                              ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800"
                              : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700"
                          }`}
                          title="Klik untuk ubah status aktif/nonaktif"
                        >
                          <span className={`size-2 rounded-full ${tpl.aktif ? "bg-emerald-500" : "bg-slate-400"}`} />
                          <span>{tpl.aktif ? "Aktif" : "Nonaktif"}</span>
                        </button>

                        {/* Duplikasi Template */}
                        <button
                          type="button"
                          onClick={() => handleDuplicateTemplate(tpl.id)}
                          className="size-8 rounded-lg border border-blue-200 dark:border-blue-900 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/60 flex items-center justify-center transition-colors cursor-pointer"
                          title="Duplikasi / Salin Template"
                        >
                          <Copy className="size-3.5" />
                        </button>

                        {/* Reset Template jika bawaan */}
                        {isDefaultTpl && (
                          <button
                            type="button"
                            onClick={() => handleResetTemplate(tpl.id)}
                            className="size-8 rounded-lg border border-amber-200 dark:border-amber-900 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/60 flex items-center justify-center transition-colors cursor-pointer"
                            title="Reset Pesan ke Format Bawaan Sistem"
                          >
                            <RotateCcw className="size-3.5" />
                          </button>
                        )}

                        {/* Hapus Template */}
                        <button
                          type="button"
                          onClick={() => handleDeleteTemplate(tpl.id)}
                          className="size-8 rounded-lg border border-rose-200 dark:border-rose-900 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/60 flex items-center justify-center transition-colors cursor-pointer"
                          title="Hapus Template"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Baris Parameter Metadata (Kode, Target, Pemicu) */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-850/70 border border-slate-200/80 dark:border-slate-800 text-xs">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                          Kode Pemicu (Key):
                        </label>
                        <input
                          type="text"
                          value={tpl.kode}
                          onChange={(e) => handleUpdateTemplateField(tpl.id, "kode", e.target.value)}
                          className="w-full h-8 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono text-xs font-bold focus:outline-none focus:border-emerald-500"
                          placeholder="kode_unik"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                          Target Penerima:
                        </label>
                        <input
                          type="text"
                          value={tpl.target || ""}
                          onChange={(e) => handleUpdateTemplateField(tpl.id, "target", e.target.value)}
                          className="w-full h-8 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none focus:border-emerald-500"
                          placeholder="Mahasiswa / Dosen / WAG Satpam"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                          Pemicu / Kapan Terkirim:
                        </label>
                        <input
                          type="text"
                          value={tpl.trigger || tpl.deskripsi || ""}
                          onChange={(e) => {
                            handleUpdateTemplateField(tpl.id, "trigger", e.target.value);
                            handleUpdateTemplateField(tpl.id, "deskripsi", e.target.value);
                          }}
                          className="w-full h-8 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none focus:border-emerald-500"
                          placeholder="Otomatis saat..."
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
                      {/* Editor Textarea */}
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            Editor Teks Pesan Template:
                          </label>
                          <span className="text-[10px] font-mono text-slate-400">
                            {tpl.pesan.length} Karakter
                          </span>
                        </div>
                        <textarea
                          rows={11}
                          value={tpl.pesan}
                          onChange={(e) => {
                            const newTpls = [...config.wa_templates];
                            newTpls[originalIndex].pesan = e.target.value;
                            setConfig({ ...config, wa_templates: newTpls });
                          }}
                          className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-emerald-300 font-mono text-xs whitespace-pre-wrap leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>

                      {/* Live Chat Bubble Preview */}
                      <div>
                        <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center justify-between">
                          <span>Pratinjau Gelembung Chat WhatsApp:</span>
                          <span className="text-[10px] text-slate-400">Pesan Keluar</span>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex justify-end">
                          <div className="max-w-[95%] p-3.5 rounded-2xl rounded-tr-xs bg-emerald-100/90 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-800/80 shadow-xs space-y-2">
                            <div className="text-[11px] text-slate-800 dark:text-emerald-200 whitespace-pre-wrap font-sans leading-relaxed">
                              {tpl.pesan
                                .replace(/{no_tiket}/g, "IZN/20260921/737")
                                .replace(/{nama_mahasiswa}/g, "Ilham Eka Saputra")
                                .replace(/{nim}/g, "V3924005")
                                .replace(/{prodi}/g, "D3 Teknik Informatika")
                                .replace(/{nama_ruang}/g, "Laboratorium Software Engineering")
                                .replace(/{gedung}/g, "GEDUNG BIRU")
                                .replace(/{tgl_kegiatan}/g, "2026-09-21")
                                .replace(/{jam_kegiatan}/g, "17.15 - 20.00 WIB")
                                .replace(/{agenda}/g, "Pengerjaan Tugas Akhir IoT & Riset ESP32")
                                .replace(/{nama_dosen}/g, "Darmawan Lahru Riatma, S.Kom., M.MT.")
                                .replace(/{nama_verifikator}/g, "Darmawan Lahru Riatma, S.Kom., M.MT.")
                                .replace(/{tanggal}/g, "2026-09-21")
                                .replace(/{jam}/g, "17.15 - 20.00 WIB")
                                .replace(/{alasan_penolakan}/g, "Jadwal bertabrakan dengan agenda pemeliharaan lab rutin.")
                                .replace(/{link_sistem}/g, "https://ruangku.unsmadiun.id/surat/IZN/20260921/737")
                                .replace(/{link_verifikasi}/g, "https://ruangku.unsmadiun.id/verifikasi/IZN/20260921/737")
                                .replace(/{sapaan_satpam}/g, config.wa_group_satpam_sapaan || "Petugas Keamanan & Satpam Kampus Madiun")
                                .replace(/{no_wa}/g, "0812-3456-7890")}
                            </div>
                            <div className="text-[10px] text-slate-500 dark:text-emerald-400/70 flex items-center justify-end gap-1 font-mono">
                              <span>17:15 WIB</span>
                              <CheckCheck className="size-3.5 text-blue-600" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>


            {/* TOMBOL SIMPAN PENGATURAN WA */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Total {config.wa_templates.length} template tersimpan di sistem dan database MySQL.
              </span>

              <button
                type="button"
                disabled={isSavingWa}
                onClick={() => handleSaveWa()}
                className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs flex items-center gap-2 shadow-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSavingWa ? (
                  <Loader2 className="size-4 animate-spin text-emerald-200" />
                ) : (
                  <Save className="size-4 text-emerald-200" />
                )}
                <span>
                  {isSavingWa ? "Menyimpan ke Database..." : "Simpan Pengaturan WhatsApp"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: IDENTITAS PORTAL & LANDING PAGE CRUD */}
      {/* ========================================================================= */}
      {activeTab === "general" && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xs transition-colors space-y-6">
          <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white font-heading flex items-center gap-2">
                <Globe className="size-5 text-amber-500" />
                <span>Konfigurasi Media, Parameter &amp; Landing Page CRUD</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Kelola seluruh elemen teks, logo institusi, aset hero banner PNG, kounter statistik, dan informasi footer halaman publik
              </p>
            </div>

            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <span>Buka Landing Page</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>

          <form onSubmit={handleSaveLandingPage} className="space-y-6 text-xs">
            {/* SEKSI 1: IDENTITAS UTAMA & BRANDING */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 space-y-4">
              <span className="font-heading font-extrabold text-xs text-blue-950 dark:text-cyan-400 uppercase tracking-wider block">
                1. Identitas Utama &amp; Logo Institusi
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                    Judul Utama Portal / Aplikasi:
                  </label>
                  <input
                    type="text"
                    value={config.nama_portal || ""}
                    onChange={(e) => setConfig({ ...config, nama_portal: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-bold focus:outline-none focus:border-cyan-400 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                    Subjudul Kampus / Institusi:
                  </label>
                  <input
                    type="text"
                    value={config.subjudul_portal || config.kampus_title || ""}
                    onChange={(e) =>
                      setConfig({ ...config, subjudul_portal: e.target.value, kampus_title: e.target.value })
                    }
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none focus:border-cyan-400 transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                  Deskripsi Singkat Sistem:
                </label>
                <textarea
                  rows={2}
                  value={config.deskripsi_sistem || config.sub_title || ""}
                  onChange={(e) =>
                    setConfig({ ...config, deskripsi_sistem: e.target.value, sub_title: e.target.value })
                  }
                  className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-medium focus:outline-none focus:border-cyan-400 transition-colors"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                {/* 1. LOGO PORTAL MAHALAB */}
                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 font-heading">
                      Logo Portal (MahaLab PNG):
                    </label>
                    <span className="text-[10px] text-slate-400 font-mono">logo_url</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="size-12 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center p-1 shrink-0 overflow-hidden">
                      <img
                        src={config.logo_url || "/images/mahalab_logo.png"}
                        alt="Preview Logo MahaLab"
                        className="max-h-full max-w-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLElement).setAttribute("src", "/images/mahalab_logo.png");
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900 text-blue-900 dark:text-cyan-300 border border-blue-200 dark:border-blue-800 text-xs font-bold cursor-pointer transition-colors shadow-2xs">
                        {uploadingField === "logo_url" ? (
                          <>
                            <Loader2 className="size-3.5 animate-spin text-blue-600" />
                            <span>Mengunggah...</span>
                          </>
                        ) : (
                          <>
                            <Upload className="size-3.5" />
                            <span>Upload Foto Logo</span>
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          disabled={uploadingField === "logo_url"}
                          onChange={(e) => handleFileUpload(e, "logo_url")}
                        />
                      </label>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                        Format disarankan: PNG transparan (1:1)
                      </p>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={config.logo_url}
                    onChange={(e) => setConfig({ ...config, logo_url: e.target.value })}
                    placeholder="/images/mahalab_logo.png"
                    className="w-full h-9 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 text-xs font-mono"
                  />
                </div>

                {/* 2. LOGO INSTITUSI UNS TRANSPARAN */}
                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 font-heading">
                      Logo Institusi UNS (Transparan):
                    </label>
                    <span className="text-[10px] text-slate-400 font-mono">logo_institusi_url</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="size-12 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center p-1 shrink-0 overflow-hidden">
                      <img
                        src={config.logo_institusi_url || "/images/logo_uns_transparent.png"}
                        alt="Preview Logo UNS"
                        className="max-h-full max-w-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLElement).setAttribute("src", "/images/logo_uns_transparent.png");
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-900 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold cursor-pointer transition-colors shadow-2xs">
                        {uploadingField === "logo_institusi_url" ? (
                          <>
                            <Loader2 className="size-3.5 animate-spin text-emerald-600" />
                            <span>Mengunggah...</span>
                          </>
                        ) : (
                          <>
                            <Upload className="size-3.5" />
                            <span>Upload Lambang UNS</span>
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          disabled={uploadingField === "logo_institusi_url"}
                          onChange={(e) => handleFileUpload(e, "logo_institusi_url")}
                        />
                      </label>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                        Format disarankan: PNG crest resmi UNS
                      </p>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={config.logo_institusi_url || "/images/logo_uns_transparent.png"}
                    onChange={(e) => setConfig({ ...config, logo_institusi_url: e.target.value })}
                    placeholder="/images/logo_uns_transparent.png"
                    className="w-full h-9 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 text-xs font-mono"
                  />
                </div>
              </div>
            </div>

            {/* SEKSI 2: HERO SECTION & BANNER IMAGE */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 space-y-4">
              <span className="font-heading font-extrabold text-xs text-blue-950 dark:text-cyan-400 uppercase tracking-wider block">
                2. Hero Section &amp; Gambar Banner Landing Page
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                    Hero Tagline / Badge Pill:
                  </label>
                  <input
                    type="text"
                    value={config.hero_tagline || "MahaLab UNS • Sistem Perizinan Akses Lab & Ruangan"}
                    onChange={(e) => setConfig({ ...config, hero_tagline: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                    Hero Heading Utama (H1):
                  </label>
                  <input
                    type="text"
                    value={config.hero_title}
                    onChange={(e) => setConfig({ ...config, hero_title: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                  Hero Paragraf Penjelasan (Lead Description):
                </label>
                <textarea
                  rows={3}
                  value={config.hero_description || ""}
                  onChange={(e) => setConfig({ ...config, hero_description: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-medium"
                />
              </div>

              {/* 3. HERO BANNER IMAGE DENGAN FILE UPLOAD */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 font-heading">
                    Gambar Banner Hero Landing Page (Slide 3):
                  </label>
                  <span className="text-[10px] text-slate-400 font-mono">hero_banner_image</span>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="w-full sm:w-44 h-24 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0 overflow-hidden relative shadow-inner">
                    <img
                      src={config.hero_banner_image || "/images/hero_slide3.jpg"}
                      alt="Preview Banner Hero"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLElement).setAttribute("src", "/images/hero_slide3.jpg");
                      }}
                    />
                  </div>
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-950 hover:bg-blue-900 text-amber-300 font-extrabold text-xs cursor-pointer transition-colors shadow-xs">
                      {uploadingField === "hero_banner_image" ? (
                        <>
                          <Loader2 className="size-3.5 animate-spin text-amber-300" />
                          <span>Mengunggah Foto Banner...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="size-3.5" />
                          <span>Upload Foto Banner Hero</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={uploadingField === "hero_banner_image"}
                        onChange={(e) => handleFileUpload(e, "hero_banner_image")}
                      />
                    </label>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Rekomendasi resolusi: 1920x1080 (16:9) foto landscape laboratorium komputer atau kegiatan kampus.
                    </p>
                  </div>
                </div>

                <input
                  type="text"
                  value={config.hero_banner_image || "/images/hero_slide3.jpg"}
                  onChange={(e) => setConfig({ ...config, hero_banner_image: e.target.value })}
                  placeholder="/images/hero_slide3.jpg"
                  className="w-full h-9 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 text-xs font-mono"
                />
              </div>
            </div>

            {/* SEKSI 3: COUNTER STATISTIK (3 PILAR ANGKA) */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 space-y-4">
              <span className="font-heading font-extrabold text-xs text-blue-950 dark:text-cyan-400 uppercase tracking-wider block">
                3. Tiga Counter Statistik Utama (Claims Bar)
              </span>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Counter 1 */}
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
                  <span className="font-bold text-xs text-slate-600 dark:text-slate-400 block">
                    Stat 1: Laboratorium &amp; Riset
                  </span>
                  <input
                    type="text"
                    value={config.stat_lab_count || "15 Lab & Riset"}
                    onChange={(e) => setConfig({ ...config, stat_lab_count: e.target.value })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
                    placeholder="15 Lab & Riset"
                  />
                  <input
                    type="text"
                    value={config.stat_lab_sub || "Gedung Biru & Oranye"}
                    onChange={(e) => setConfig({ ...config, stat_lab_sub: e.target.value })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300"
                    placeholder="Gedung Biru & Oranye"
                  />
                </div>

                {/* Counter 2 */}
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
                  <span className="font-bold text-xs text-slate-600 dark:text-slate-400 block">
                    Stat 2: Bebas Bentrok Jadwal
                  </span>
                  <input
                    type="text"
                    value={config.stat_clash_text || "Zero Clash"}
                    onChange={(e) => setConfig({ ...config, stat_clash_text: e.target.value })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold text-amber-600"
                    placeholder="Zero Clash"
                  />
                  <input
                    type="text"
                    value={config.stat_clash_sub || "100% Bebas Bentrok"}
                    onChange={(e) => setConfig({ ...config, stat_clash_sub: e.target.value })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300"
                    placeholder="100% Bebas Bentrok"
                  />
                </div>

                {/* Counter 3 */}
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
                  <span className="font-bold text-xs text-slate-600 dark:text-slate-400 block">
                    Stat 3: WhatsApp Group Satpam
                  </span>
                  <input
                    type="text"
                    value={config.stat_satpam_text || "WAG Satpam"}
                    onChange={(e) => setConfig({ ...config, stat_satpam_text: e.target.value })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold text-emerald-600"
                    placeholder="WAG Satpam"
                  />
                  <input
                    type="text"
                    value={config.stat_satpam_sub || "Auto Notif Disetujui"}
                    onChange={(e) => setConfig({ ...config, stat_satpam_sub: e.target.value })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300"
                    placeholder="Auto Notif Disetujui"
                  />
                </div>
              </div>
            </div>

            {/* SEKSI 4: FOOTER, KONTAK & LINK MAPS UNS MADIUN */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 space-y-4">
              <span className="font-heading font-extrabold text-xs text-blue-950 dark:text-cyan-400 uppercase tracking-wider block">
                4. Footer Resmi, Informasi Kontak &amp; Tautan Maps UNS Madiun
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                    Alamat Lengkap Kampus (Footer):
                  </label>
                  <textarea
                    rows={2}
                    value={config.footer_alamat || ""}
                    onChange={(e) => setConfig({ ...config, footer_alamat: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                    Jam Operasional Kampus:
                  </label>
                  <input
                    type="text"
                    value={config.footer_jam_ops || "Senin – Jumat (07.30 – 16.30 WIB)"}
                    onChange={(e) => setConfig({ ...config, footer_jam_ops: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                    Email Resmi Kampus:
                  </label>
                  <input
                    type="email"
                    value={config.footer_email || "kampusmadiun@unit.uns.ac.id"}
                    onChange={(e) => setConfig({ ...config, footer_email: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                    Nomor Telepon / WhatsApp:
                  </label>
                  <input
                    type="text"
                    value={config.footer_phone || "+62 897-1194-648"}
                    onChange={(e) => setConfig({ ...config, footer_phone: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                    Tautan Google Maps UNS Kampus Caruban:
                  </label>
                  <input
                    type="text"
                    value={config.maps_url || "https://maps.google.com/?q=UNS+Kampus+Caruban+Madiun"}
                    onChange={(e) => setConfig({ ...config, maps_url: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-mono font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 font-heading">
                  Teks Hak Cipta / Copyright Footer:
                </label>
                <input
                  type="text"
                  value={config.copyright_text || "© 2026 Universitas Sebelas Maret (UNS) Kampus Madiun. Hak Cipta Dilindungi."}
                  onChange={(e) => setConfig({ ...config, copyright_text: e.target.value })}
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-semibold"
                />
              </div>
            </div>

            {/* SEKSI 5: KELOLA TAUTAN PORTAL TERKAIT FOOTER (CRUD URL PORTAL KAMPUS) */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-heading font-extrabold text-xs text-blue-950 dark:text-cyan-400 uppercase tracking-wider block">
                    5. Tautan Portal Terkait Footer (URL Ekosistem Kampus)
                  </span>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Kelola tautan portal yang tampil di kolom footer landing page (Portal UNS, RuangKu, SIAKAD, dsb).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddFooterPortal}
                  className="px-3.5 py-1.5 rounded-xl bg-blue-950 hover:bg-blue-900 text-amber-300 dark:bg-cyan-500/20 dark:text-cyan-300 dark:border dark:border-cyan-500/40 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                >
                  <Plus className="size-3.5" />
                  <span>Tambah Tautan Footer</span>
                </button>
              </div>

              <div className="space-y-3 pt-1">
                {(config.footer_portals && config.footer_portals.length > 0) ? (
                  config.footer_portals.map((portal, idx) => (
                    <div
                      key={portal.id || idx}
                      className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 transition-all hover:border-slate-300 dark:hover:border-slate-700 shadow-2xs"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                        {/* Nama Portal */}
                        <div className="md:col-span-4">
                          <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                            Nama Portal / Sistem:
                          </label>
                          <input
                            type="text"
                            value={portal.nama || ""}
                            onChange={(e) => handleUpdateFooterPortal(portal.id, { nama: e.target.value })}
                            placeholder="Contoh: Portal UNS Madiun"
                            className="w-full h-9 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-semibold"
                            required
                          />
                        </div>

                        {/* URL Tautan */}
                        <div className="md:col-span-4">
                          <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                            URL Tujuan (Link):
                          </label>
                          <input
                            type="text"
                            value={portal.url || ""}
                            onChange={(e) => handleUpdateFooterPortal(portal.id, { url: e.target.value })}
                            placeholder="https://..."
                            className="w-full h-9 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-mono"
                            required
                          />
                        </div>

                        {/* Pilihan Icon */}
                        <div className="md:col-span-2">
                          <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                            Ikon:
                          </label>
                          <select
                            value={portal.icon || "building"}
                            onChange={(e) => handleUpdateFooterPortal(portal.id, { icon: e.target.value })}
                            className="w-full h-9 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-semibold"
                          >
                            <option value="building">Gedung (Building)</option>
                            <option value="layers">Lapisan (Layers)</option>
                            <option value="globe">Web (Globe)</option>
                            <option value="graduation">Akademik</option>
                            <option value="link">Tautan (Link)</option>
                          </select>
                        </div>

                        {/* Status Aktif & Hapus */}
                        <div className="md:col-span-2 flex items-center justify-end gap-2 pt-4 md:pt-0">
                          <button
                            type="button"
                            onClick={() => handleUpdateFooterPortal(portal.id, { aktif: !portal.aktif })}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                              portal.aktif
                                ? "bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800"
                                : "bg-slate-100 text-slate-500 border-slate-300 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"
                            }`}
                            title="Klik untuk mengubah status tampil di footer"
                          >
                            {portal.aktif ? "Aktif" : "Non-Aktif"}
                          </button>

                          {portal.url && portal.url.startsWith("http") && (
                            <a
                              href={portal.url}
                              target="_blank"
                              rel="noreferrer"
                              className="p-2 rounded-lg text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                              title="Buka tautan ini di tab baru"
                            >
                              <ExternalLink className="size-4" />
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => handleRemoveFooterPortal(portal.id)}
                            className="p-2 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                            title="Hapus tautan footer ini"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </div>

                      {/* Baris 2: Keterangan / Deskripsi Subtitle */}
                      <div>
                        <input
                          type="text"
                          value={portal.deskripsi || ""}
                          onChange={(e) => handleUpdateFooterPortal(portal.id, { deskripsi: e.target.value })}
                          placeholder="Keterangan singkat / subjudul (opsional), contoh: Sistem Peminjaman Ruang & Lab"
                          className="w-full h-8 px-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 text-[11px]"
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-slate-500 text-xs">
                    Belum ada tautan footer yang terdaftar. Klik <strong>Tambah Tautan Footer</strong> untuk menambahkan.
                  </div>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                type="submit"
                disabled={isSavingGeneral}
                className="px-6 py-2.5 rounded-xl bg-blue-950 dark:bg-blue-800 text-white font-extrabold text-xs hover:bg-blue-900 dark:hover:bg-blue-700 flex items-center gap-2 shadow-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSavingGeneral ? (
                  <Loader2 className="size-4 animate-spin text-amber-400" />
                ) : (
                  <Save className="size-4 text-amber-400" />
                )}
                <span>
                  {isSavingGeneral ? "Menyimpan ke Database..." : "Simpan Perubahan Landing Page"}
                </span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: PREFERENSI TAMPILAN & KEAMANAN */}
      {/* ========================================================================= */}
      {activeTab === "preferensi" && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xs transition-colors space-y-6">
          <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-base font-bold text-slate-900 dark:text-white font-heading">
              Preferensi Tampilan, Audio Alert &amp; Keamanan Akun
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Kelola pengaturan lokal sistem, tema antarmuka pengguna, dan notifikasi audio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 flex items-center justify-between">
              <div>
                <span className="font-bold text-xs text-slate-800 dark:text-white block font-heading">
                  Tema Tampilan Antarmuka
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Saat ini: {darkMode ? "Mode Gelap (Dark Mode)" : "Mode Terang (Light Canvas)"}
                </span>
              </div>
              <button
                type="button"
                onClick={onToggleDarkMode}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                  darkMode
                    ? "bg-slate-800 text-amber-300 border-slate-700"
                    : "bg-white text-slate-800 border-slate-300 shadow-xs"
                }`}
              >
                {darkMode ? "Ubah ke Terang" : "Ubah ke Gelap"}
              </button>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 flex items-center justify-between">
              <div>
                <span className="font-bold text-xs text-slate-800 dark:text-white block font-heading">
                  Audio Alert Notifikasi WAG
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Bunyikan nada saat permohonan baru atau ACC masuk
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSoundAlerts(!soundAlerts);
                  onShowAlertSuccess(
                    soundAlerts ? "Suara notifikasi dinonaktifkan." : "Suara notifikasi diaktifkan!"
                  );
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  soundAlerts
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300"
                    : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                }`}
              >
                {soundAlerts ? "Aktif" : "Mati"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1: EDIT IDENTITAS WAG SATPAM */}
      {/* ========================================================================= */}
      {isEditingGroupName && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-heading font-extrabold text-sm text-slate-900 dark:text-white">
                Edit Identitas WhatsApp Group Satpam
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingGroupName(false)}
                className="size-7 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center justify-center"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nama Tampilan Grup:
                </label>
                <input
                  type="text"
                  value={tempGroupName}
                  onChange={(e) => setTempGroupName(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  WhatsApp Group ID (Format @g.us):
                </label>
                <input
                  type="text"
                  value={tempGroupId}
                  onChange={(e) => setTempGroupId(e.target.value)}
                  placeholder="120363401334355735@g.us"
                  className="w-full h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-bold text-xs"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsEditingGroupName(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={saveEditGroupModal}
                className="px-4 py-2 rounded-xl bg-blue-950 dark:bg-blue-800 hover:bg-blue-900 text-white text-xs font-bold cursor-pointer"
              >
                Terapkan Perubahan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: TAMBAH TEMPLATE WHATSAPP (CRUD) */}
      {/* ========================================================================= */}
      {isAddingTemplate && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-heading font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Plus className="size-4 text-emerald-600" />
                <span>Tambah Template Notifikasi WhatsApp Baru</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAddingTemplate(false)}
                className="size-7 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center justify-center"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Judul Template:
                </label>
                <input
                  type="text"
                  value={newTplJudul}
                  onChange={(e) => setNewTplJudul(e.target.value)}
                  placeholder="Contoh: Tahap 6: Pengingat Serah Terima Kunci Malam"
                  className="w-full h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Kode Trigger Kunci:
                  </label>
                  <input
                    type="text"
                    value={newTplKode}
                    onChange={(e) => setNewTplKode(e.target.value)}
                    placeholder="reminder_kunci_malam"
                    className="w-full h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Target Penerima:
                  </label>
                  <input
                    type="text"
                    value={newTplTarget}
                    onChange={(e) => setNewTplTarget(e.target.value)}
                    placeholder="Mahasiswa & Pos Satpam"
                    className="w-full h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Pemicu / Kapan Dikirim (Trigger):
                </label>
                <input
                  type="text"
                  value={newTplTrigger}
                  onChange={(e) => setNewTplTrigger(e.target.value)}
                  placeholder="Otomatis 30 menit sebelum batas jam malam kampus"
                  className="w-full h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Format Isi Pesan Template:
                </label>
                <textarea
                  rows={8}
                  value={newTplPesan}
                  onChange={(e) => setNewTplPesan(e.target.value)}
                  placeholder="*[MahaLab UNS] PESAN NOTIFIKASI*&#10;Yth. {nama_mahasiswa},&#10;Ruangan {nama_ruang} mohon dikembalikan..."
                  className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-xs whitespace-pre-wrap leading-relaxed"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsAddingTemplate(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleCreateTemplate}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer"
              >
                Tambahkan Template
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: UJI COBA KIRIM PESAN WHATSAPP (WABLAS API TESTING) */}
      {/* ========================================================================= */}
      {isTestingModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Send className="size-5 text-emerald-600" />
                <div>
                  <h3 className="font-heading font-extrabold text-sm text-slate-900 dark:text-white">
                    Uji Coba Kirim Pesan WhatsApp (Wablas API)
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Kirim pesan nyata via gateway Wablas untuk memverifikasi nomor HP atau WAG.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsTestingModalOpen(false)}
                className="size-7 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center justify-center"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* PILIH TARGET PENGUJIAN */}
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5 font-heading">
                  Pilih Target Uji Coba Cepat:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTestTargetType("dosen");
                      setTestTargetPhone("085648918953");
                      setTestTargetName("Darmawan Lahru Riatma, S.Kom., M.MT.");
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      testTargetType === "dosen"
                        ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-200 font-bold"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span className="block font-bold text-[11px]">Dosen Pembimbing</span>
                    <span className="block text-[10px] text-slate-500 font-mono">085648918953</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTestTargetType("mahasiswa");
                      setTestTargetPhone("087716131650");
                      setTestTargetName("ILHAM EKA SAPUTRA (Mahasiswa)");
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      testTargetType === "mahasiswa"
                        ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-200 font-bold"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span className="block font-bold text-[11px]">Mahasiswa Pemohon</span>
                    <span className="block text-[10px] text-slate-500 font-mono">087716131650</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTestTargetType("satpam");
                      setTestTargetPhone(config.wa_group_satpam_id || "120363401334355735@g.us");
                      setTestTargetName(config.wa_group_satpam_name || "SECURITY VOKASI MADIUN");
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      testTargetType === "satpam"
                        ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-200 font-bold"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span className="block font-bold text-[11px]">WAG Satpam Utama</span>
                    <span className="block text-[10px] text-slate-500 font-mono truncate">120363401334355735@g.us</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTestTargetType("custom");
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      testTargetType === "custom"
                        ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-200 font-bold"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span className="block font-bold text-[11px]">Nomor / Grup Kustom</span>
                    <span className="block text-[10px] text-slate-500">Ketik nomor bebas</span>
                  </button>
                </div>
              </div>

              {/* INPUT NOMOR & NAMA PENERIMA */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nomor WhatsApp / Group ID:
                  </label>
                  <input
                    type="text"
                    value={testTargetPhone}
                    onChange={(e) => setTestTargetPhone(e.target.value)}
                    placeholder="081234567890 atau @g.us"
                    className="w-full h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-bold text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nama Penerima:
                  </label>
                  <input
                    type="text"
                    value={testTargetName}
                    onChange={(e) => setTestTargetName(e.target.value)}
                    placeholder="Nama Kontak"
                    className="w-full h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs"
                  />
                </div>
              </div>

              {/* ISI PESAN UJI COBA */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Isi Pesan Uji Coba:
                </label>
                <textarea
                  rows={4}
                  value={testCustomMessage}
                  onChange={(e) => setTestCustomMessage(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-xs whitespace-pre-wrap leading-relaxed"
                />
              </div>

              {/* HASIL RESPON DARI GATEWAY */}
              {testResult && (
                <div
                  className={`p-3 rounded-xl border text-xs leading-relaxed ${
                    testResult.success
                      ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 text-emerald-950 dark:text-emerald-200"
                      : "bg-amber-50 dark:bg-amber-950/40 border-amber-300 text-amber-950 dark:text-amber-200"
                  }`}
                >
                  <div className="font-bold mb-1 flex items-center gap-1.5">
                    {testResult.success ? <Check className="size-4 text-emerald-600" /> : <AlertCircle className="size-4 text-amber-600" />}
                    <span>{testResult.success ? "Pengiriman Berhasil!" : "Status Respon Gateway Wablas:"}</span>
                  </div>
                  <p className="font-mono text-[11px]">{testResult.message || JSON.stringify(testResult)}</p>
                  {!testResult.success && String(testResult.message || "").toLowerCase().includes("disconnected") && (
                    <div className="mt-2 p-2 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-[11px] text-amber-900 dark:text-amber-200 font-sans">
                      Perangkat di server Wablas sedang terputus (disconnected). Silakan login ke dashboard Wablas (<a href={config.wablas_domain} target="_blank" rel="noreferrer" className="underline font-bold">{config.wablas_domain}</a>) dan scan ulang QR WhatsApp agar pesan langsung masuk ke nomor penerima.
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsTestingModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={executeSendTest}
                disabled={testingWa}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {testingWa ? <Loader2 className="size-3.5 animate-spin" /> : <Send className="size-3.5" />}
                <span>Kirim Sekarang</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 4: KIRIM PENGINGAT H-1 & JAM SELESAI */}
      {/* ========================================================================= */}
      {isReminderModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Bell className="size-5 text-amber-600" />
                <div>
                  <h3 className="font-heading font-extrabold text-sm text-slate-900 dark:text-white">
                    Picu Pengingat Akses Ruangan (WhatsApp Reminder)
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Sesuai SOP kampus: Notifikasi H-1 jam & batas waktu berakhir kepada Dosen, Mahasiswa, Satpam, dan Tim.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsReminderModalOpen(false)}
                className="size-7 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center justify-center"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              {/* PILIHAN TIPE PENGINGAT */}
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5 font-heading">
                  Pilih Jenis Pengingat:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setReminderType("h-1")}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      reminderType === "h-1"
                        ? "border-amber-600 bg-amber-50 dark:bg-amber-950/50 text-amber-950 dark:text-amber-200 font-bold"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span className="block font-bold text-xs">H-1 Jam Sebelum Selesai</span>
                    <span className="block text-[10px] text-slate-500 mt-1">
                      &quot;Halo kak 1 jam lagi izin akses segera selesai...&quot;
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReminderType("jam_selesai")}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      reminderType === "jam_selesai"
                        ? "border-amber-600 bg-amber-50 dark:bg-amber-950/50 text-amber-950 dark:text-amber-200 font-bold"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span className="block font-bold text-xs">Jam Selesai (20.00 / Batas Waktu)</span>
                    <span className="block text-[10px] text-slate-500 mt-1">
                      Pengingat segera tinggalkan ruangan & serahkan kunci ke Pos Satpam.
                    </span>
                  </button>
                </div>
              </div>

              {/* TARGET TIKET SPESIFIK */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nomor Tiket Izin Tertentu (Opsional):
                </label>
                <input
                  type="text"
                  value={reminderSpecificTicket}
                  onChange={(e) => setReminderSpecificTicket(e.target.value)}
                  placeholder="Kosongkan untuk memproses seluruh izin aktif hari ini (Contoh: IZN/20260919/356)"
                  className="w-full h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-xs"
                />
              </div>

              {/* HASIL RESPON PENGINGAT */}
              {reminderResult && (
                <div
                  className={`p-3 rounded-xl border text-xs leading-relaxed ${
                    reminderResult.success
                      ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 text-emerald-950 dark:text-emerald-200"
                      : "bg-rose-50 dark:bg-rose-950/40 border-rose-300 text-rose-950 dark:text-rose-200"
                  }`}
                >
                  <span className="font-bold block mb-1">Hasil Eksekusi:</span>
                  <p>{reminderResult.message}</p>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsReminderModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={executeSendReminderReal}
                disabled={sendingReminder}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {sendingReminder ? <Loader2 className="size-3.5 animate-spin" /> : <Bell className="size-3.5" />}
                <span>Eksekusi Pengingat Sekarang</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 5: TAMBAH GRUP WHATSAPP TAMBAHAN (MULTI-GROUP) */}
      {/* ========================================================================= */}
      {isAddingGroupModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-heading font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Plus className="size-4 text-blue-800 dark:text-cyan-400" />
                <span>Tambah Grup WhatsApp Koordinasi Baru</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAddingGroupModalOpen(false)}
                className="size-7 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center justify-center"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nama Grup WhatsApp:
                </label>
                <input
                  type="text"
                  value={newGroupName}
                  onChange={(e) => setNewGroupName(e.target.value)}
                  placeholder="Contoh: WAG TIM KERJASAMA / ORMAWA HIMA"
                  className="w-full h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  WhatsApp Group ID (Format @g.us):
                </label>
                <input
                  type="text"
                  value={newGroupId}
                  onChange={(e) => setNewGroupId(e.target.value)}
                  placeholder="120363xxxxxxxxx@g.us"
                  className="w-full h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-bold text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Sapaan Khusus untuk Grup Ini:
                </label>
                <input
                  type="text"
                  value={newGroupSapaan}
                  onChange={(e) => setNewGroupSapaan(e.target.value)}
                  placeholder="Contoh: Tim Kerja Sama & Kemahasiswaan"
                  className="w-full h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium text-xs"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsAddingGroupModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleAddCustomGroup}
                className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold cursor-pointer"
              >
                Simpan Grup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
