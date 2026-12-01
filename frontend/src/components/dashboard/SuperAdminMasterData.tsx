"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  Building2,
  Clock,
  UserCheck,
  Search,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  X,
  Filter,
  Shield,
  Phone,
  Layers,
  Database,
  Loader2,
} from "lucide-react";
import {
  MasterRuang,
  MasterSesi,
  MasterVerifikator,
} from "./types";
import CustomDropdown, { DropdownOption } from "../ui/CustomDropdown";

const GEDUNG_FILTER_OPTIONS: DropdownOption[] = [
  { value: "SEMUA", label: "Semua Gedung", badge: "15 Fasilitas", badgeColor: "slate" },
  { value: "GEDUNG BIRU", label: "GEDUNG BIRU", sublabel: "Laboratorium Terpadu & Riset", badge: "Lab Terpadu", badgeColor: "blue" },
  { value: "GEDUNG OREN", label: "GEDUNG OREN", sublabel: "Ruang Pertemuan & Ormawa", badge: "Ormawa", badgeColor: "amber" },
];

const GEDUNG_OPTIONS: DropdownOption[] = [
  {
    value: "GEDUNG BIRU",
    label: "GEDUNG BIRU",
    sublabel: "Laboratorium Terpadu & Pusat Riset Komputasi",
    badge: "Lab Terpadu",
    badgeColor: "blue",
    icon: <Building2 className="size-4 text-blue-800 dark:text-cyan-400" />,
  },
  {
    value: "GEDUNG OREN",
    label: "GEDUNG OREN",
    sublabel: "Ruang Pertemuan, Kelas Kuliah & Ormawa HIMA",
    badge: "Ruang Ormawa",
    badgeColor: "amber",
    icon: <Building2 className="size-4 text-amber-600 dark:text-amber-400" />,
  },
];

const KATEGORI_OPTIONS: DropdownOption[] = [
  {
    value: "lab",
    label: "Laboratorium Praktikum",
    sublabel: "Fasilitas riset, coding & komputasi",
    badge: "Lab",
    badgeColor: "emerald",
    icon: <Layers className="size-4 text-emerald-600 dark:text-emerald-400" />,
  },
  {
    value: "ruang",
    label: "Ruang Diskusi / Kelas",
    sublabel: "Perkuliahan teori & ruang rapat bersama",
    badge: "Ruang",
    badgeColor: "slate",
    icon: <Building2 className="size-4 text-slate-600 dark:text-slate-400" />,
  },
  {
    value: "aula",
    label: "Aula Besar / Hall",
    sublabel: "Kegiatan skala besar ormawa & seminar",
    badge: "Aula",
    badgeColor: "blue",
    icon: <Building2 className="size-4 text-blue-900 dark:text-cyan-300" />,
  },
];

const SESI_KATEGORI_OPTIONS: DropdownOption[] = [
  {
    value: "malam",
    label: "Wajib Izin Akses Malam",
    sublabel: "17.15 / 17.20 s.d. 20.00 / 21.00 WIB",
    badge: "Wajib Izin",
    badgeColor: "amber",
    icon: <Clock className="size-4 text-amber-500" />,
  },
  {
    value: "reguler",
    label: "Reguler Jam Perkuliahan",
    sublabel: "Jam perkuliahan & operasional harian",
    badge: "Reguler",
    badgeColor: "blue",
    icon: <Clock className="size-4 text-blue-500" />,
  },
];

interface SuperAdminMasterDataProps {
  darkMode: boolean;
  masterRuangList: MasterRuang[];
  onUpdateMasterRuangList: (newList: MasterRuang[]) => void;
  onShowAlertSuccess: (msg: string) => void;
}

const INITIAL_SESI: MasterSesi[] = [
  { id: 1, nama_sesi: "Sesi Wajib Izin: Hari Kerja (Senin - Jumat)", jam_mulai: "17.20", jam_selesai: "20.00", kategori: "malam" },
  { id: 2, nama_sesi: "Sesi Wajib Izin: Akhir Pekan (Sabtu - Minggu)", jam_mulai: "08.00", jam_selesai: "17.00", kategori: "reguler" },
  { id: 3, nama_sesi: "Toleransi Maksimal Akses Malam (SOP BMN)", jam_mulai: "17.15", jam_selesai: "21.00", kategori: "malam" },
  { id: 4, nama_sesi: "Sesi Reguler 1 (Pagi Perkuliahan)", jam_mulai: "07.30", jam_selesai: "11.00", kategori: "reguler" },
  { id: 5, nama_sesi: "Sesi Reguler 2 (Siang Perkuliahan)", jam_mulai: "11.10", jam_selesai: "15.10", kategori: "reguler" },
  { id: 6, nama_sesi: "Sesi Reguler 3 (Sore Perkuliahan)", jam_mulai: "15.30", jam_selesai: "17.10", kategori: "reguler" },
];

const INITIAL_VERIFIKATOR: MasterVerifikator[] = [
  {
    id: 1,
    nip: "1991091420200801",
    nama: "Darmawan Lahru Riatma, S.Kom., M.MT.",
    jabatan: "Kepala Laboratorium (Kalab) / Dosen Pembimbing TA",
    role_verifikasi: "Kalab / Dosen Pembimbing TA",
    no_wa: "0812-3456-7890",
    status: "aktif",
  },
  {
    id: 2,
    nip: "199008222019032005",
    nama: "Rifa Khoirunisa, M.Kom",
    jabatan: "Dosen Pembina HIMA D3 Teknik Informatika",
    role_verifikasi: "Dosen Pembina HIMA",
    no_wa: "0895-3780-3382",
    status: "aktif",
  },
  {
    id: 3,
    nip: "198804152014041002",
    nama: "Ahmad Faisal Sani, M.Kom",
    jabatan: "Dosen Pembimbing Praktikum & Riset Hardware",
    role_verifikasi: "Kalab / Dosen Pembimbing TA",
    no_wa: "0857-2989-4321",
    status: "aktif",
  },
  {
    id: 4,
    nip: "197903202008121003",
    nama: "Eko Harry Pratisto, S.T., M.Info.Tech., Ph.D.",
    jabatan: "Dosen Pembimbing Skripsi & Riset AI",
    role_verifikasi: "Dosen Riset",
    no_wa: "0813-9876-5432",
    status: "aktif",
  },
  {
    id: 5,
    nip: "198411052012122001",
    nama: "Yenny Febriana Ramadhan Abdi, S.Si., M.Si.",
    jabatan: "Dosen Pembimbing Riset Terapan",
    role_verifikasi: "Dosen Riset",
    no_wa: "0821-3456-9901",
    status: "aktif",
  },
];

export default function SuperAdminMasterData({
  darkMode,
  masterRuangList,
  onUpdateMasterRuangList,
  onShowAlertSuccess,
}: SuperAdminMasterDataProps) {
  const [activeSubTab, setActiveSubTab] = useState<"ruangs" | "sesis" | "verifikators">("ruangs");
  const [searchQuery, setSearchQuery] = useState("");
  const [gedungFilter, setGedungFilter] = useState<"SEMUA" | "GEDUNG BIRU" | "GEDUNG OREN">("SEMUA");
  const [sesiList, setSesiList] = useState<MasterSesi[]>(INITIAL_SESI);
  const [verifikatorList, setVerifikatorList] = useState<MasterVerifikator[]>(INITIAL_VERIFIKATOR);

  const fetchMasterData = () => {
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
              verifikatorDefault: r.verifikator_default || "Darmawan Lahru Riatma, S.Kom., M.MT.",
            }));
            onUpdateMasterRuangList(formatted);
          }
          if (data.regulasi && Array.isArray(data.regulasi)) {
            setSesiList(data.regulasi.map((s: any) => ({
              id: s.id,
              nama_sesi: `${s.nama_sesi} (${s.hari_jenis})`,
              jam_mulai: s.jam_mulai ? s.jam_mulai.slice(0, 5) : "17:15",
              jam_selesai: s.jam_selesai ? s.jam_selesai.slice(0, 5) : "21:00",
              kategori: s.hari_jenis === "Hari Kerja" ? "malam" : "reguler",
            })));
          }
          if (data.verifikators && Array.isArray(data.verifikators)) {
            setVerifikatorList(data.verifikators.map((v: any) => ({
              id: v.id,
              nip: v.nip,
              nama: v.nama,
              jabatan: v.jabatan,
              role_verifikasi: v.jabatan,
              no_wa: v.no_wa,
              status: v.status,
            })));
          }
        }
      })
      .catch((err) => console.error("Gagal load master data:", err));
  };

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchMasterData();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsModalRuangOpen(false);
        setIsModalSesiOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Modal State Tambah / Edit Ruang
  const [isModalRuangOpen, setIsModalRuangOpen] = useState(false);
  const [isSavingRuang, setIsSavingRuang] = useState(false);
  const [editingRuangId, setEditingRuangId] = useState<number | null>(null);
  const [newRuangNama, setNewRuangNama] = useState("");
  const [newRuangGedung, setNewRuangGedung] = useState<"GEDUNG BIRU" | "GEDUNG OREN">("GEDUNG BIRU");
  const [newRuangKategori, setNewRuangKategori] = useState<"lab" | "ruang" | "aula">("lab");
  const [newRuangKursi, setNewRuangKursi] = useState(30);
  const [newRuangMeja, setNewRuangMeja] = useState(30);
  const [newRuangPapan, setNewRuangPapan] = useState(true);
  const [newRuangProyektor, setNewRuangProyektor] = useState(true);
  const [newRuangTv, setNewRuangTv] = useState(false);
  const [newRuangVerifikator, setNewRuangVerifikator] = useState("Dosen Pembimbing Akademik / Matkul");

  // Modal State Tambah Sesi
  const [isModalSesiOpen, setIsModalSesiOpen] = useState(false);
  const [newSesiNama, setNewSesiNama] = useState("");
  const [newSesiMulai, setNewSesiMulai] = useState("17.20");
  const [newSesiSelesai, setNewSesiSelesai] = useState("20.00");
  const [newSesiKategori, setNewSesiKategori] = useState<"reguler" | "malam">("malam");

  // Filtered Ruang
  const filteredRuang = masterRuangList.filter((r) => {
    const matchSearch =
      r.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.gedung.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.verifikatorDefault.toLowerCase().includes(searchQuery.toLowerCase());
    const matchGedung = gedungFilter === "SEMUA" || r.gedung === gedungFilter;
    return matchSearch && matchGedung;
  });

  const handleOpenAddRuang = () => {
    setEditingRuangId(null);
    setNewRuangNama("");
    setNewRuangGedung("GEDUNG BIRU");
    setNewRuangKategori("lab");
    setNewRuangKursi(30);
    setNewRuangMeja(30);
    setNewRuangPapan(true);
    setNewRuangProyektor(true);
    setNewRuangTv(false);
    setNewRuangVerifikator("Dosen Pembimbing");
    setIsModalRuangOpen(true);
  };

  const handleOpenEditRuang = (r: MasterRuang) => {
    setEditingRuangId(r.id);
    setNewRuangNama(r.nama);
    setNewRuangGedung(r.gedung);
    setNewRuangKategori(r.kategori);
    setNewRuangKursi(r.kursi);
    setNewRuangMeja(r.meja);
    setNewRuangPapan(r.papanTulis);
    setNewRuangProyektor(r.proyektor);
    setNewRuangTv(r.tv);
    const normalizedVerif =
      r.verifikatorDefault === "Dosen Pembimbing HIMA"
        ? "Dosen Pembimbing HIMA"
        : r.kategori === "lab"
        ? "Dosen Pembimbing"
        : "Dosen Pembimbing HIMA";
    setNewRuangVerifikator(normalizedVerif);
    setIsModalRuangOpen(true);
  };

  const handleDeleteRuang = async (r: MasterRuang) => {
    if (confirm(`Yakin ingin menghapus fasilitas ${r.nama} (${r.gedung}) dari database?`)) {
      try {
        const res = await fetch(`/api/master-data?id=${r.id}`, { method: "DELETE" });
        const json = await res.json();
        if (!res.ok || !json.success) {
          throw new Error(json.message || "Gagal menghapus ruangan");
        }
        await fetchMasterData();
        onShowAlertSuccess(json.message || `Ruangan ${r.nama} berhasil dihapus dari sistem.`);
      } catch (err: any) {
        onShowAlertSuccess(err.message || "Koneksi gagal saat menghapus ruangan.");
      }
    }
  };

  const handleSaveRuang = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuangNama.trim()) return;

    const fasList: string[] = [];
    if (newRuangProyektor) fasList.push("Proyektor");
    if (newRuangPapan) fasList.push("Papan Tulis");
    if (newRuangTv) fasList.push("TV LED");

    setIsSavingRuang(true);
    try {
      let res: Response;
      if (editingRuangId !== null) {
        res = await fetch("/api/master-data", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: editingRuangId,
            nama: newRuangNama,
            gedung: newRuangGedung,
            kategori: newRuangKategori,
            kursi: Number(newRuangKursi),
            meja: Number(newRuangMeja),
            fasilitas: fasList,
            verifikator_default: newRuangVerifikator,
          }),
        });
      } else {
        res = await fetch("/api/master-data", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nama: newRuangNama,
            gedung: newRuangGedung,
            kategori: newRuangKategori,
            kursi: Number(newRuangKursi),
            meja: Number(newRuangMeja),
            fasilitas: fasList,
            verifikator_default: newRuangVerifikator,
          }),
        });
      }

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Gagal menyimpan ruangan ke server.");
      }

      await fetchMasterData();
      onShowAlertSuccess(json.message || "Perubahan fasilitas berhasil disimpan ke database MySQL!");
      setIsModalRuangOpen(false);
    } catch (err: any) {
      onShowAlertSuccess(err.message || "Koneksi gagal saat menyimpan ruangan.");
    } finally {
      setIsSavingRuang(false);
    }
  };

  const handleSaveSesi = (e: React.FormEvent) => {
    e.preventDefault();
    setIsModalSesiOpen(false);
    onShowAlertSuccess(`Sesi jam ${newSesiNama} berhasil disimpan!`);
    setNewSesiNama("");
  };

  const verifikatorDropdownOptions: DropdownOption[] = [
    {
      value: "Dosen Pembimbing HIMA",
      label: "Dosen Pembimbing HIMA",
      sublabel: "Untuk Ruang Kelas & Aula (Kegiatan Ormawa / Mahasiswa)",
      badge: "Ormawa",
      badgeColor: "amber",
      icon: <Shield className="size-4 text-amber-500" />,
    },
    {
      value: "Dosen Pembimbing",
      label: "Dosen Pembimbing",
      sublabel: "Untuk Laboratorium (Tugas Akhir / Skripsi / Riset)",
      badge: "TA & Riset",
      badgeColor: "blue",
      icon: <UserCheck className="size-4 text-blue-500" />,
    },
  ];

  return (
    <div className="space-y-6 animate-fade-up">
      {/* HEADER PENJELASAN */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 text-white p-5 rounded-2xl border border-blue-900 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-heading font-black text-base text-white flex items-center gap-2">
            <Building2 className="size-5 text-amber-400" />
            <span>Master Data Esensial Izin Akses UNS Kampus Madiun</span>
          </h2>
          <p className="text-xs text-blue-200 mt-0.5">
            Daftar fasilitas nyata 15 ruang/lab, regulasi jam wajib izin (Hari Kerja &amp; Akhir Pekan), serta daftar verifikator resmi (Kalab &amp; Pembina HIMA).
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-bold px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            SOP Terverifikasi BMN
          </span>
        </div>
      </div>

      {/* 3 CORE NAVIGATION SUB-TABS */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto no-scrollbar flex-nowrap">
        <button
          type="button"
          onClick={() => setActiveSubTab("ruangs")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 border ${
            activeSubTab === "ruangs"
              ? "bg-blue-950 dark:bg-blue-900 text-white border-blue-950 shadow-xs ring-2 ring-blue-500/20"
              : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
          }`}
        >
          <Building2 className="size-4 text-amber-400" />
          <span>Data Ruang &amp; Lab ({masterRuangList.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab("sesis")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 border ${
            activeSubTab === "sesis"
              ? "bg-blue-950 dark:bg-blue-900 text-white border-blue-950 shadow-xs ring-2 ring-blue-500/20"
              : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
          }`}
        >
          <Clock className="size-4 text-emerald-400" />
          <span>Regulasi Jam &amp; Sesi Akses ({sesiList.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab("verifikators")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 border ${
            activeSubTab === "verifikators"
              ? "bg-blue-950 dark:bg-blue-900 text-white border-blue-950 shadow-xs ring-2 ring-blue-500/20"
              : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
          }`}
        >
          <UserCheck className="size-4 text-cyan-400" />
          <span>Dosen Verifikator Resmi ({verifikatorList.length})</span>
        </button>
      </div>

      {/* SUB-TAB 1: DATA RUANG (15 RUANGAN) */}
      {activeSubTab === "ruangs" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs">
            <div className="flex flex-wrap items-center gap-2 flex-1 max-w-lg">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="size-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari ruang, lab, atau verifikator..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
              </div>

              <CustomDropdown
                value={gedungFilter}
                onChange={(val) => setGedungFilter(val as any)}
                options={GEDUNG_FILTER_OPTIONS}
                icon={<Building2 className="size-3.5 text-slate-400" />}
                className="w-48 shrink-0"
                buttonClassName="py-2 text-xs"
                ariaLabel="Filter Berdasarkan Gedung"
              />
            </div>

            <button
              onClick={handleOpenAddRuang}
              className="px-3.5 py-2 rounded-xl bg-blue-950 dark:bg-blue-800 hover:bg-blue-900 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors shrink-0"
            >
              <Plus className="size-4" />
              <span>Tambah Ruangan</span>
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="px-4 py-3">No</th>
                    <th className="px-4 py-3">Nama Ruangan / Lab</th>
                    <th className="px-4 py-3">Gedung</th>
                    <th className="px-4 py-3">Kategori</th>
                    <th className="px-4 py-3">Kapasitas</th>
                    <th className="px-4 py-3">Fasilitas</th>
                    <th className="px-4 py-3">Verifikator Default</th>
                    <th className="px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredRuang.map((r, idx) => (
                    <tr key={r.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-4 py-3 text-slate-400 font-mono text-[11px]">{idx + 1}</td>
                      <td className="px-4 py-3 font-extrabold text-slate-900 dark:text-white font-heading">
                        {r.nama}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-black tracking-wide ${
                            r.gedung === "GEDUNG BIRU"
                              ? "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-cyan-300 border border-blue-200 dark:border-blue-800"
                              : "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800"
                          }`}
                        >
                          {r.gedung}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="capitalize px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {r.kategori}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                        {r.kursi} Kursi &bull; {r.meja} Meja
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {r.proyektor && (
                            <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded">
                              Proyektor
                            </span>
                          )}
                          {r.tv && (
                            <span className="px-1.5 py-0.5 text-[9px] font-bold bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-cyan-300 rounded">
                              TV LED
                            </span>
                          )}
                          {r.papanTulis && (
                            <span className="px-1.5 py-0.5 text-[9px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded">
                              Papan Tulis
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                        {r.verifikatorDefault}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenEditRuang(r)}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            title="Edit Ruangan"
                          >
                            <Edit2 className="size-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteRuang(r)}
                            className="p-1.5 rounded-lg border border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                            title="Hapus Ruangan"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: DATA SESI & REGULASI JAM WAJIB */}
      {activeSubTab === "sesis" && (
        <div className="space-y-4">
          {/* Card Info Regulasi Sesuai Chat Pak Darmawan */}
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <span className="font-extrabold text-amber-900 dark:text-amber-300 uppercase tracking-wide font-heading block">
                Regulasi Jam Wajib Izin Akses (SOP Kampus Madiun):
              </span>
              <p className="text-amber-800 dark:text-amber-200">
                &bull; <strong>Hari Kerja (Senin - Jumat):</strong> Jam penggunaan di atas jam <strong>17.15 / 17.20 s.d. 20.00 / 21.00 WIB</strong>.<br />
                &bull; <strong>Akhir Pekan (Sabtu - Minggu):</strong> Jam penggunaan <strong>08.00 s.d. 17.00 / 20.00 WIB</strong>.
              </p>
            </div>
            <button
              onClick={() => setIsModalSesiOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors shrink-0"
            >
              <Plus className="size-4" />
              <span>Tambah Sesi Waktu</span>
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="px-4 py-3">ID Sesi</th>
                    <th className="px-4 py-3">Nama Sesi &amp; Kategori</th>
                    <th className="px-4 py-3">Jam Mulai</th>
                    <th className="px-4 py-3">Jam Selesai</th>
                    <th className="px-4 py-3">Status Kepatuhan</th>
                    <th className="px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {sesiList.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-4 py-3 text-slate-400 font-mono text-[11px]">SESI-{s.id}</td>
                      <td className="px-4 py-3 font-extrabold text-slate-900 dark:text-white font-heading">
                        {s.nama_sesi}
                      </td>
                      <td className="px-4 py-3 font-mono font-bold text-blue-950 dark:text-blue-300">
                        {s.jam_mulai} WIB
                      </td>
                      <td className="px-4 py-3 font-mono font-bold text-blue-950 dark:text-blue-300">
                        {s.jam_selesai} WIB
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold ${
                            s.kategori === "malam"
                              ? "bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800"
                              : "bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                          }`}
                        >
                          {s.kategori === "malam" ? "Wajib Izin Malam" : "Reguler Siang"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onShowAlertSuccess(`Edit konfigurasi ${s.nama_sesi}`)}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          <Edit2 className="size-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: DATA VERIFIKATOR RESMI */}
      {activeSubTab === "verifikators" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs">
            <div>
              <h3 className="font-heading font-black text-sm text-slate-900 dark:text-white">
                Daftar Dosen Verifikator Resmi Kampus Caruban Madiun
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pihak berwenang penentu ACC permohonan bimbingan TA &amp; izin acara ormawa HIMA.
              </p>
            </div>
            <button
              onClick={() => onShowAlertSuccess("Form tambah verifikator baru telah dibuka")}
              className="px-3.5 py-2 rounded-xl bg-blue-950 dark:bg-blue-800 hover:bg-blue-900 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors shrink-0"
            >
              <Plus className="size-4" />
              <span>Tambah Verifikator</span>
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="px-4 py-3">NIP</th>
                    <th className="px-4 py-3">Nama Lengkap &amp; Gelar</th>
                    <th className="px-4 py-3">Jabatan Akademik / BMN</th>
                    <th className="px-4 py-3">Kategori Wewenang</th>
                    <th className="px-4 py-3">No. WhatsApp Notif</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {verifikatorList.map((v) => (
                    <tr key={v.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-4 py-3 font-mono font-bold text-slate-700 dark:text-slate-300">
                        {v.nip}
                      </td>
                      <td className="px-4 py-3 font-extrabold text-slate-900 dark:text-white font-heading">
                        {v.nama}
                      </td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                        {v.jabatan}
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                          {v.role_verifikasi}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                        {v.no_wa}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="size-3" />
                          Aktif
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onShowAlertSuccess(`Edit verifikator ${v.nama}`)}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          <Edit2 className="size-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODAL TAMBAH / EDIT RUANG */}
      {mounted && isModalRuangOpen && createPortal(
        <div 
          className="fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalRuangOpen(false);
          }}
        >
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-xl w-full p-6 space-y-4 my-auto relative z-10 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white font-heading">
                {editingRuangId !== null ? "Edit Fasilitas Ruangan / Lab" : "Tambah Fasilitas Ruangan / Lab"}
              </h3>
              <button
                onClick={() => setIsModalRuangOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSaveRuang} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Nama Ruangan / Lab
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Lab Robotika & AI"
                  value={newRuangNama}
                  onChange={(e) => setNewRuangNama(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Gedung Kampus
                  </label>
                  <CustomDropdown
                    value={newRuangGedung}
                    onChange={(val) => setNewRuangGedung(val as any)}
                    options={GEDUNG_OPTIONS}
                    ariaLabel="Pilih Gedung Kampus"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Kategori Ruang
                  </label>
                  <CustomDropdown
                    value={newRuangKategori}
                    onChange={(val) => {
                      setNewRuangKategori(val as any);
                      if (val === "lab") {
                        setNewRuangVerifikator("Dosen Pembimbing");
                      } else {
                        setNewRuangVerifikator("Dosen Pembimbing HIMA");
                      }
                    }}
                    options={KATEGORI_OPTIONS}
                    ariaLabel="Pilih Kategori Ruang"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Kapasitas Kursi
                  </label>
                  <input
                    type="number"
                    value={newRuangKursi}
                    onChange={(e) => setNewRuangKursi(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Jumlah Meja
                  </label>
                  <input
                    type="number"
                    value={newRuangMeja}
                    onChange={(e) => setNewRuangMeja(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                  Fasilitas Bawaan Ruangan
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <label className="flex items-center gap-2 p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newRuangProyektor}
                      onChange={(e) => setNewRuangProyektor(e.target.checked)}
                      className="rounded text-blue-900"
                    />
                    <span className="font-medium text-[11px]">Proyektor</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newRuangTv}
                      onChange={(e) => setNewRuangTv(e.target.checked)}
                      className="rounded text-blue-900"
                    />
                    <span className="font-medium text-[11px]">Smart TV</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newRuangPapan}
                      onChange={(e) => setNewRuangPapan(e.target.checked)}
                      className="rounded text-blue-900"
                    />
                    <span className="font-medium text-[11px]">Papan Tulis</span>
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300 block text-xs">
                  Dosen Verifikator Default
                </label>
                <CustomDropdown
                  value={newRuangVerifikator}
                  onChange={(val) => setNewRuangVerifikator(val)}
                  options={verifikatorDropdownOptions}
                  searchable={true}
                  searchPlaceholder="Cari nama dosen / NIP / jabatan..."
                  ariaLabel="Pilih Dosen Verifikator Default"
                />
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  Tentukan apakah verifikasi izin ditujukan ke Pembina HIMA, Dosen Pembimbing TA, atau Dosen/Kalab spesifik.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalRuangOpen(false)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSavingRuang}
                  className="px-4 py-2 rounded-xl bg-blue-950 dark:bg-blue-800 hover:bg-blue-900 text-white font-bold shadow-xs cursor-pointer flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSavingRuang && <Loader2 className="size-3.5 animate-spin text-white" />}
                  <span>
                    {isSavingRuang
                      ? "Menyimpan ke Database..."
                      : editingRuangId !== null
                      ? "Simpan Perubahan"
                      : "Tambah Ruangan"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* MODAL TAMBAH SESI */}
      {mounted && isModalSesiOpen && createPortal(
        <div 
          className="fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalSesiOpen(false);
          }}
        >
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full p-6 space-y-4 my-auto relative z-10 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white font-heading">
                Tambah Sesi Waktu / Jam Akses
              </h3>
              <button
                onClick={() => setIsModalSesiOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSaveSesi} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Nama Sesi
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Sesi Lembur TA Malam Hari"
                  value={newSesiNama}
                  onChange={(e) => setNewSesiNama(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Jam Mulai
                  </label>
                  <input
                    type="text"
                    required
                    value={newSesiMulai}
                    onChange={(e) => setNewSesiMulai(e.target.value)}
                    placeholder="17.20"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Jam Selesai
                  </label>
                  <input
                    type="text"
                    required
                    value={newSesiSelesai}
                    onChange={(e) => setNewSesiSelesai(e.target.value)}
                    placeholder="20.00"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Tipe Sesi
                </label>
                <CustomDropdown
                  value={newSesiKategori}
                  onChange={(val) => setNewSesiKategori(val as any)}
                  options={SESI_KATEGORI_OPTIONS}
                  ariaLabel="Pilih Tipe Sesi"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalSesiOpen(false)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-950 dark:bg-blue-800 hover:bg-blue-900 text-white font-bold shadow-xs cursor-pointer"
                >
                  Simpan Sesi
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
