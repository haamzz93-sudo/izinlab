"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  Shield,
  ShieldCheck,
  Users,
  Wrench,
  Search,
  Plus,
  Edit2,
  Trash2,
  Lock,
  CheckCircle2,
  X,
  Loader2,
} from "lucide-react";
import { RoleItem } from "./types";

interface SuperAdminRolesProps {
  darkMode: boolean;
  onShowAlertSuccess: (msg: string) => void;
}

const INITIAL_ROLES: RoleItem[] = [
  {
    id: 1,
    role: "super_admin",
    nama_role: "Super Administrator Sistem",
    keterangan: "Hak akses tertinggi pengelola master data, user, role, dan WhatsApp Gateway Ruangku.",
    total_users: 2,
    kategori: "eksekutif",
    permissions: [
      "kelola_master_data",
      "kelola_user",
      "kelola_role",
      "kelola_wa_gateway",
      "override_izin_akses",
      "ekspor_laporan",
    ],
  },
  {
    id: 2,
    role: "dosen_pembimbing",
    nama_role: "Dosen Pembimbing TA / Kalab",
    keterangan: "Verifikator utama izin riset TA, tugas akhir, dan praktikum laboratorium.",
    total_users: 8,
    kategori: "akademik",
    permissions: [
      "validasi_izin_praktikum_ta",
      "lihat_daftar_bimbingan",
      "kirim_notif_wa_satpam",
      "monitoring_ruang",
    ],
  },
  {
    id: 3,
    role: "pembina_hima",
    nama_role: "Dosen Pembina HIMA / Ormawa",
    keterangan: "Verifikator izin peminjaman aula, ruang pertemuan, dan kegiatan ormawa mahasiswa.",
    total_users: 3,
    kategori: "akademik",
    permissions: [
      "validasi_izin_acara_hima",
      "lihat_surat_ormawa",
      "kirim_notif_wa_satpam",
      "monitoring_ruang",
    ],
  },
  {
    id: 4,
    role: "satpam",
    nama_role: "Petugas Keamanan (Satpam)",
    keterangan: "Penerima broadcast WAG resmi, petugas verifikasi check-in dan kunci ruangan di pos jaga.",
    total_users: 6,
    kategori: "teknis",
    permissions: [
      "terima_broadcast_wag",
      "verifikasi_checkin_masuk",
      "checkout_kunci_ruangan",
      "cek_status_izin_hari_ini",
    ],
  },
  {
    id: 5,
    role: "mahasiswa",
    nama_role: "Mahasiswa Pemohon (TA / Praktikum)",
    keterangan: "Mahasiswa aktif yang mengajukan izin akses luar jam reguler untuk riset.",
    total_users: 120,
    kategori: "umum",
    permissions: [
      "ajukan_izin_praktikum",
      "input_anggota_mahasiswa",
      "unduh_gate_pass_qr",
      "lihat_riwayat_izin",
    ],
  },
  {
    id: 6,
    role: "kahim",
    nama_role: "Ketua Himpunan Mahasiswa (Kahim)",
    keterangan: "Ketua organisasi mahasiswa pengaju pinjam ruang pertemuan dan aula kampus.",
    total_users: 4,
    kategori: "umum",
    permissions: [
      "ajukan_pinjam_aula_hima",
      "unggah_agenda_organisasi",
      "unduh_gate_pass_resmi",
    ],
  },
  {
    id: 7,
    role: "verifikator_bmn",
    nama_role: "Verifikator Sarpras & BMN",
    keterangan: "Pengawas pemanfaatan aset dan sarana prasarana UNS Kampus Caruban Madiun.",
    total_users: 2,
    kategori: "eksekutif",
    permissions: [
      "audit_ruang_fasilitas",
      "rekap_peminjaman_bulanan",
      "kelola_inventaris_alat",
    ],
  },
];

const ALL_AVAILABLE_PERMISSIONS = [
  { id: "kelola_master_data", label: "Kelola Master Data (Ruang, Sesi, Prodi)" },
  { id: "kelola_user", label: "Kelola Pengguna & Akun Civitas" },
  { id: "kelola_role", label: "Kelola Role & Matriks Permissions" },
  { id: "kelola_wa_gateway", label: "Konfigurasi WhatsApp Gateway Wablas" },
  { id: "validasi_izin_praktikum_ta", label: "Validasi Izin Praktikum & Tugas Akhir" },
  { id: "validasi_izin_acara_hima", label: "Validasi Izin Ruang Pertemuan HIMA" },
  { id: "verifikasi_checkin_masuk", label: "Verifikasi Check-In Kunci Pos Satpam" },
  { id: "checkout_kunci_ruangan", label: "Pemeriksaan Selesai & Tutup Kunci" },
  { id: "monitoring_ruang", label: "Akses Radar 15 Ruangan & Fasilitas" },
  { id: "ekspor_laporan", label: "Cetak & Ekspor Rekap Izin Akses" },
];

export default function SuperAdminRoles({
  darkMode,
  onShowAlertSuccess,
}: SuperAdminRolesProps) {
  const [roles, setRoles] = useState<RoleItem[]>(INITIAL_ROLES);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<RoleItem | null>(null);

  const fetchRoles = () => {
    fetch("/api/roles")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.roles) {
          setRoles(
            data.roles.map((r: any) => ({
              id: r.id,
              role: r.role_key,
              nama_role: r.nama_role,
              keterangan: r.deskripsi,
              total_users: r.jumlah_pengguna,
              kategori: r.kategori,
              permissions: Array.isArray(r.permissions) ? r.permissions : [],
            }))
          );
        }
      })
      .catch((err) => console.error("Gagal load roles:", err));
  };

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchRoles();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Form State
  const [isSavingRole, setIsSavingRole] = useState(false);
  const [formNamaRole, setFormNamaRole] = useState("");
  const [formRoleKey, setFormRoleKey] = useState("");
  const [formKeterangan, setFormKeterangan] = useState("");
  const [formKategori, setFormKategori] = useState<RoleItem["kategori"]>("akademik");
  const [formPermissions, setFormPermissions] = useState<string[]>([]);

  const filteredRoles = roles.filter((r) => {
    if (
      searchQuery.trim() &&
      !r.nama_role.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !r.keterangan.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const openTambahModal = () => {
    setEditingRole(null);
    setFormNamaRole("");
    setFormRoleKey("");
    setFormKeterangan("");
    setFormKategori("akademik");
    setFormPermissions(["monitoring_ruang"]);
    setModalOpen(true);
  };

  const openEditModal = (role: RoleItem) => {
    setEditingRole(role);
    setFormNamaRole(role.nama_role);
    setFormRoleKey(role.role);
    setFormKeterangan(role.keterangan);
    setFormKategori(role.kategori);
    setFormPermissions(role.permissions);
    setModalOpen(true);
  };

  const togglePermission = (permId: string) => {
    if (formPermissions.includes(permId)) {
      setFormPermissions(formPermissions.filter((p) => p !== permId));
    } else {
      setFormPermissions([...formPermissions, permId]);
    }
  };

  const handleSaveRole = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingRole(true);
    try {
      const targetRoleKey = editingRole ? editingRole.role : formRoleKey.toLowerCase().replace(/\s+/g, "_");
      await fetch("/api/roles", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role_key: targetRoleKey,
          nama_role: formNamaRole,
          deskripsi: formKeterangan,
          permissions: formPermissions,
        }),
      });
      fetchRoles();
      onShowAlertSuccess(`Role ${formNamaRole} berhasil disimpan ke database MySQL!`);
      setModalOpen(false);
    } catch {
      onShowAlertSuccess("Gagal menyimpan ke database.");
    } finally {
      setIsSavingRole(false);
    }
  };

  const handleDeleteRole = (id: number, nama: string) => {
    if (confirm(`Hapus role ${nama}?`)) {
      setRoles(roles.filter((r) => r.id !== id));
      onShowAlertSuccess(`Role ${nama} telah dihapus.`);
    }
  };

  return (
    <div className="space-y-6 animate-fade-up">
      {/* 4 SUMMARY STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Total Role Terdaftar
            </span>
            <span className="text-2xl font-extrabold text-blue-950 dark:text-blue-200 font-heading">
              {roles.length} Role
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5 font-medium">
              Termasuk Super Admin
            </span>
          </div>
          <div className="size-11 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-800 dark:text-cyan-300 flex items-center justify-center">
            <Shield className="size-5" />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Role Eksekutif &amp; BMN
            </span>
            <span className="text-2xl font-extrabold text-blue-950 dark:text-blue-200 font-heading">
              Verifikator
            </span>
            <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold block mt-0.5">
              Persetujuan izin &amp; fasilitas
            </span>
          </div>
          <div className="size-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
            <ShieldCheck className="size-5" />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Role Akademik
            </span>
            <span className="text-2xl font-extrabold text-blue-950 dark:text-blue-200 font-heading">
              Dosen &amp; Prodi
            </span>
            <span className="text-[11px] text-indigo-700 dark:text-indigo-300 font-semibold block mt-0.5">
              Pengampu bimbingan TA
            </span>
          </div>
          <div className="size-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 flex items-center justify-center">
            <Users className="size-5" />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Role Teknis / Sarpras
            </span>
            <span className="text-2xl font-extrabold text-blue-950 dark:text-blue-200 font-heading">
              Satpam &amp; Pos Jaga
            </span>
            <span className="text-[11px] text-amber-700 dark:text-amber-300 font-semibold block mt-0.5">
              Pemberian &amp; cek kunci
            </span>
          </div>
          <div className="size-11 rounded-xl bg-amber-50 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 flex items-center justify-center">
            <Wrench className="size-5" />
          </div>
        </div>
      </div>

      {/* SEARCH & ADD BAR */}
      <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          <input
            type="text"
            placeholder="Cari nama role atau deskripsi wewenang..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none focus:border-cyan-400 transition-colors"
          />
        </div>

        <button
          type="button"
          onClick={openTambahModal}
          className="px-4 py-2.5 rounded-xl bg-blue-950 dark:bg-blue-800 text-white text-xs font-bold hover:bg-blue-900 dark:hover:bg-blue-700 flex items-center gap-2 shadow-sm transition-colors shrink-0"
        >
          <Plus className="size-4 text-amber-400" />
          <span>Tambah Role Baru</span>
        </button>
      </div>

      {/* TABLE ROLES */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-2xs transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-heading font-extrabold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Nama Role &amp; Kunci</th>
                <th className="py-3.5 px-4">Deskripsi Wewenang</th>
                <th className="py-3.5 px-4">Kategori</th>
                <th className="py-3.5 px-4">Jumlah Pengguna</th>
                <th className="py-3.5 px-4">Permissions Aktif</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredRoles.map((r) => (
                <tr
                  key={r.id}
                  className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <td className="py-3.5 px-4">
                    <div className="font-extrabold text-slate-900 dark:text-white font-heading">
                      {r.nama_role}
                    </div>
                    <code className="text-[10px] text-slate-500 dark:text-slate-400 font-mono bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded mt-0.5 inline-block">
                      {r.role}
                    </code>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 max-w-xs leading-relaxed">
                    {r.keterangan}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        r.kategori === "eksekutif"
                          ? "bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300"
                          : r.kategori === "akademik"
                          ? "bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300"
                          : r.kategori === "teknis"
                          ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-300"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {r.kategori}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                    {r.total_users} User
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {r.permissions.slice(0, 2).map((p) => (
                        <span
                          key={p}
                          className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-mono"
                        >
                          {p}
                        </span>
                      ))}
                      {r.permissions.length > 2 && (
                        <span className="px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-cyan-300 text-[10px] font-bold">
                          +{r.permissions.length - 2} lagi
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(r)}
                        className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-blue-900 dark:text-cyan-300 transition-colors"
                        title="Edit Permissions Role"
                      >
                        <Edit2 className="size-3.5" />
                      </button>
                      {r.role !== "super_admin" && (
                        <button
                          type="button"
                          onClick={() => handleDeleteRole(r.id, r.nama_role)}
                          className="p-1.5 rounded-lg border border-rose-200 dark:border-rose-800/60 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-600 dark:text-rose-400 transition-colors"
                          title="Hapus Role"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL EDIT / TAMBAH ROLE DENGAN PERMISSIONS MATRIX */}
      {mounted && modalOpen && createPortal(
        <div 
          className="fixed inset-0 z-[9999] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 transition-colors my-auto relative z-10 animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-blue-950 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Shield className="size-5 text-amber-400" />
                <h3 className="font-heading font-extrabold text-sm text-white">
                  {editingRole ? "Edit Role & Matriks Permissions" : "Tambah Role Baru"}
                </h3>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="size-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSaveRole} className="p-6 space-y-4 text-xs max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Nama Role Tampilan:
                </label>
                <input
                  type="text"
                  required
                  value={formNamaRole}
                  onChange={(e) => setFormNamaRole(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold focus:outline-none focus:border-cyan-400"
                />
              </div>

              {!editingRole && (
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                    Kunci Role Sistem (Slug):
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. koordinator_lab"
                    value={formRoleKey}
                    onChange={(e) => setFormRoleKey(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-semibold focus:outline-none focus:border-cyan-400"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Keterangan / Ruang Lingkup Wewenang:
                </label>
                <textarea
                  rows={2}
                  required
                  value={formKeterangan}
                  onChange={(e) => setFormKeterangan(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Checkbox Permissions */}
              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                  Matriks Hak Akses (Permissions Checklist):
                </label>
                <div className="space-y-2 max-h-48 overflow-y-auto p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  {ALL_AVAILABLE_PERMISSIONS.map((perm) => (
                    <label
                      key={perm.id}
                      className="flex items-center gap-2.5 cursor-pointer hover:text-blue-900 dark:hover:text-cyan-300 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={formPermissions.includes(perm.id)}
                        onChange={() => togglePermission(perm.id)}
                        className="rounded text-blue-900 focus:ring-blue-800 size-4 cursor-pointer"
                      />
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        {perm.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSavingRole}
                  className="px-5 py-2.5 rounded-xl bg-blue-950 dark:bg-blue-800 text-white font-extrabold hover:bg-blue-900 cursor-pointer flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSavingRole && <Loader2 className="size-3.5 animate-spin text-white" />}
                  <span>{isSavingRole ? "Menyimpan ke Database..." : "Simpan Role"}</span>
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
