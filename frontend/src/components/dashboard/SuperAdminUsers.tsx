"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  Users,
  GraduationCap,
  ShieldCheck,
  UserCheck,
  Search,
  Plus,
  Edit2,
  Trash2,
  KeyRound,
  Mail,
  Phone,
  CheckCircle2,
  X,
  Lock,
  RefreshCw,
  Database,
  Eye,
  EyeOff,
  ChevronDown,
  Check,
  Building2,
  Shield,
  Award,
  BookOpen,
  Loader2,
} from "lucide-react";
import { UserItem, Role } from "./types";
import CustomDropdown, { DropdownOption } from "../ui/CustomDropdown";

const ROLE_FILTER_OPTIONS: DropdownOption[] = [
  { value: "Semua", label: "Semua Role Pengguna", badge: "Semua", badgeColor: "slate" },
  { value: "dosen_pembimbing", label: "Dosen Pembimbing TA / Kalab", badge: "Verifikator", badgeColor: "blue" },
  { value: "pembina_hima", label: "Dosen Pembina HIMA", badge: "HIMA", badgeColor: "amber" },
  { value: "dosen", label: "Dosen Pengajar Biasa", badge: "Pengajar", badgeColor: "emerald" },
  { value: "super_admin", label: "Super Admin / BMN", badge: "Admin", badgeColor: "blue" },
  { value: "admin_prodi", label: "Admin Prodi", badge: "Prodi", badgeColor: "slate" },
  { value: "tendik", label: "Tendik", badge: "Tendik", badgeColor: "slate" },
  { value: "civitas", label: "Civitas", badge: "Civitas", badgeColor: "slate" },
];

interface SuperAdminUsersProps {
  currentRole?: string;
  darkMode: boolean;
  onShowAlertSuccess: (msg: string) => void;
}

const INITIAL_USERS: UserItem[] = [
  {
    id: 1,
    nama: "Test Admin",
    email: "admin_test@gmail.com",
    nim_nip: "admin_test",
    role: "super_admin",
    nama_role: "Super Admin",
    tipe_user: "admin",
    prodi: "Biro Administrasi & BMN",
    status: "aktif",
    no_wa: "081234567890",
  },
  {
    id: 16,
    nama: "Darmawan Lahru Riatma, S.Kom., M.MT.",
    email: "user11@gmail.com",
    nim_nip: "1991091420200801",
    role: "dosen_pembimbing",
    nama_role: "Dosen Pembimbing TA / Kalab AI",
    tipe_user: "dosen",
    prodi: "D3 Teknik Informatika",
    status: "aktif",
    no_wa: "085648918953",
  },
  {
    id: 11,
    nama: "Rifa Khoirunisa, M.Kom",
    email: "user16@gmail.com",
    nim_nip: "198905282024062001",
    role: "pembina_hima",
    nama_role: "Dosen Pembina HIMA",
    tipe_user: "dosen",
    prodi: "D3 Teknik Informatika",
    status: "aktif",
    no_wa: "085729894321",
  },
];

const ROLE_OPTIONS = [
  {
    key: "super_admin",
    name: "Super Administrator Sistem",
    desc: "Hak akses tertinggi pengelola master data, user, role, dan WhatsApp Gateway",
    kategori: "eksekutif",
    icon: ShieldCheck,
    badgeBg: "bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-700",
  },
  {
    key: "dosen_pembimbing",
    name: "Dosen Pembimbing TA / Kalab",
    desc: "Verifikator utama izin riset TA, tugas akhir, dan praktikum laboratorium",
    kategori: "akademik",
    icon: GraduationCap,
    badgeBg: "bg-blue-100 dark:bg-blue-900/60 text-blue-900 dark:text-blue-200 border-blue-300 dark:border-blue-700",
  },
  {
    key: "pembina_hima",
    name: "Dosen Pembina HIMA / Ormawa",
    desc: "Verifikator izin peminjaman aula, ruang pertemuan, dan kegiatan ormawa",
    kategori: "akademik",
    icon: UserCheck,
    badgeBg: "bg-blue-100 dark:bg-blue-900/60 text-blue-900 dark:text-blue-200 border-blue-300 dark:border-blue-700",
  },
  {
    key: "satpam",
    name: "Petugas Keamanan (Satpam)",
    desc: "Penerima broadcast WAG resmi, petugas verifikasi check-in dan kunci pos",
    kategori: "teknis",
    icon: Shield,
    badgeBg: "bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700",
  },
  {
    key: "mahasiswa",
    name: "Mahasiswa Pemohon (TA / Praktikum)",
    desc: "Mahasiswa aktif pengaju izin akses luar jam reguler untuk riset",
    kategori: "umum",
    icon: Users,
    badgeBg: "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700",
  },
  {
    key: "kahim",
    name: "Ketua Himpunan Mahasiswa (Kahim)",
    desc: "Ketua organisasi mahasiswa pengaju pinjam ruang pertemuan dan aula",
    kategori: "umum",
    icon: Award,
    badgeBg: "bg-purple-100 dark:bg-purple-900/60 text-purple-900 dark:text-purple-200 border-purple-300 dark:border-purple-700",
  },
  {
    key: "verifikator_bmn",
    name: "Verifikator Sarpras & BMN",
    desc: "Pengawas pemanfaatan aset dan sarana prasarana UNS Kampus Caruban",
    kategori: "eksekutif",
    icon: Building2,
    badgeBg: "bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-700",
  },
  {
    key: "dosen",
    name: "Dosen Pengajar (Belum Ditugaskan / Kosongan)",
    desc: "Akun dosen biasa pengampu jadwal kuliah, belum berstatus verifikator resmi",
    kategori: "akademik",
    icon: BookOpen,
    badgeBg: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700",
  },
  {
    key: "admin_prodi",
    name: "Admin Program Studi",
    desc: "Pengelola administrasi akademik dan jadwal perkuliahan prodi vokasi",
    kategori: "akademik",
    icon: Building2,
    badgeBg: "bg-blue-100 dark:bg-blue-900/60 text-blue-900 dark:text-blue-200 border-blue-300 dark:border-blue-700",
  },
  {
    key: "tendik",
    name: "Tenaga Kependidikan (Tendik)",
    desc: "Staf operasional tata usaha, sarana prasarana, dan laboratorium",
    kategori: "teknis",
    icon: Shield,
    badgeBg: "bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700",
  },
  {
    key: "civitas",
    name: "Civitas Akademika",
    desc: "Pengguna umum civitas akademika kampus UNS Madiun",
    kategori: "umum",
    icon: Users,
    badgeBg: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700",
  },
];

export default function SuperAdminUsers({
  currentRole = "super_admin",
  darkMode,
  onShowAlertSuccess,
}: SuperAdminUsersProps) {
  const [users, setUsers] = useState<UserItem[]>(INITIAL_USERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("Semua");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isSavingUser, setIsSavingUser] = useState(false);

  // Custom Role Dropdown States
  const [isEditRoleDropdownOpen, setIsEditRoleDropdownOpen] = useState(false);
  const [editRoleSearchFilter, setEditRoleSearchFilter] = useState("");

  // Modal Reset Password & Role State
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [selectedUserForPassword, setSelectedUserForPassword] = useState<UserItem | null>(null);
  const [newPassword, setNewPassword] = useState("UNS@2026!");
  const [selectedUserRole, setSelectedUserRole] = useState<string>("dosen");
  const [isPasswordRoleDropdownOpen, setIsPasswordRoleDropdownOpen] = useState(false);
  const [passwordRoleSearchFilter, setPasswordRoleSearchFilter] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isResettingPassword, setIsResettingPassword] = useState(false);

  // Ambil Data Dosen & Staff Nyata dari MySQL unsmadiun_id_03
  const fetchUsersFromDb = () => {
    setLoading(true);
    fetch("/api/admin/users")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.users) {
          setUsers(data.users);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal memuat users:", err);
        setLoading(false);
      });
  };

  // Tarik Data SSO / Dosen dari Portal UNS Madiun (unsmadiun.id) via Backend
  const handleSyncSso = async () => {
    setIsSyncing(true);
    try {
      const res = await fetch("/api/admin/users/sync", { method: "POST" });
      const data = await res.json();
      if (data.success) {
        onShowAlertSuccess(data.message || "Berhasil menarik data SSO civitas!");
        fetchUsersFromDb();
      } else {
        onShowAlertSuccess(data.message || "Gagal sinkronisasi data SSO.");
      }
    } catch {
      onShowAlertSuccess("Terjadi kendala saat menghubungi server sinkronisasi SSO.");
    } finally {
      setIsSyncing(false);
    }
  };

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchUsersFromDb();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalOpen(false);
        setPasswordModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Form State Edit User
  const [formNama, setFormNama] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formNimNip, setFormNimNip] = useState("");
  const [formRole, setFormRole] = useState<string>("dosen");
  const [formProdi, setFormProdi] = useState("D3 Teknik Informatika");
  const [formNoWa, setFormNoWa] = useState("");

  const openEditModal = (user: UserItem) => {
    setEditingUser(user);
    setFormNama(user.nama);
    setFormEmail(user.email);
    setFormNimNip(user.nim_nip !== "-" ? user.nim_nip : "");
    setFormRole(user.role || "dosen");
    setFormProdi(user.prodi || "D3 Teknik Informatika");
    setFormNoWa(user.no_wa !== "-" ? user.no_wa : "");
    setIsEditRoleDropdownOpen(false);
    setEditRoleSearchFilter("");
    setModalOpen(true);
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;

    setIsSavingUser(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingUser.id,
          name: formNama,
          nip: formNimNip,
          email: formEmail,
          role: formRole,
          no_wa: formNoWa,
        }),
      });
      const data = await res.json();
      if (data.success) {
        onShowAlertSuccess(`Data & Role untuk ${formNama} berhasil diperbarui di database MySQL!`);
        fetchUsersFromDb();
        setModalOpen(false);
      } else {
        alert(data.message || "Gagal memperbarui data pengguna.");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan koneksi saat menyimpan perubahan.");
    } finally {
      setIsSavingUser(false);
    }
  };

  // Handler Buka Modal Reset Password
  const openPasswordModal = (user: UserItem) => {
    if (currentRole && currentRole !== "super_admin") {
      alert("Akses ditolak: Hanya Super Administrator yang berhak mengatur kata sandi dan hak akses role akun.");
      return;
    }
    setSelectedUserForPassword(user);
    setNewPassword("UNS@2026!");
    setSelectedUserRole(user.role || "dosen");
    setShowPassword(false);
    setIsPasswordRoleDropdownOpen(false);
    setPasswordRoleSearchFilter("");
    setPasswordModalOpen(true);
  };

  // Handler Submit Reset Password & Role ke Database MySQL & Backend
  const handleResetPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserForPassword) return;

    if (currentRole && currentRole !== "super_admin") {
      alert("Akses ditolak: Hanya Super Administrator yang berhak melakukan tindakan ini.");
      return;
    }

    if (newPassword && newPassword.trim() !== "" && newPassword.length < 6) {
      alert("Kata sandi minimal 6 karakter.");
      return;
    }

    setIsResettingPassword(true);
    try {
      const res = await fetch("/api/admin/users/reset-password", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "x-user-role": currentRole || "super_admin"
        },
        body: JSON.stringify({
          id: selectedUserForPassword.id,
          password: newPassword,
          role: selectedUserRole,
          requesterRole: currentRole || "super_admin",
        }),
      });
      const data = await res.json();
      if (data.success) {
        onShowAlertSuccess(
          `Kata sandi dan hak akses role (${selectedUserRole}) untuk ${selectedUserForPassword.nama} berhasil diperbarui di database!`
        );
        fetchUsersFromDb();
        setPasswordModalOpen(false);
      } else {
        alert(data.message || "Gagal mengatur ulang kata sandi & role.");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan koneksi saat menyimpan kata sandi dan role.");
    } finally {
      setIsResettingPassword(false);
    }
  };

  const filteredUsers = users.filter((u) => {
    if (roleFilter !== "Semua") {
      const rf = roleFilter.toLowerCase();
      const userRole = (u.role || "").toLowerCase();
      const namaRole = (u.nama_role || "").toLowerCase();
      if (rf === "dosen_pembimbing") {
        if (userRole !== "dosen_pembimbing" && !namaRole.includes("pembimbing")) return false;
      } else if (rf === "pembina_hima") {
        if (userRole !== "pembina_hima" && !namaRole.includes("pembina")) return false;
      } else if (rf === "dosen") {
        if (userRole !== "dosen" && u.tipe_user !== "dosen") return false;
      } else if (rf === "super_admin") {
        if (userRole !== "super_admin" && userRole !== "admin" && userRole !== "bmn" && !namaRole.includes("super admin") && !namaRole.includes("bmn")) return false;
      } else if (rf === "admin_prodi") {
        if (userRole !== "admin_prodi" && !namaRole.includes("admin prodi")) return false;
      } else if (rf === "tendik") {
        if (userRole !== "tendik" && !namaRole.includes("tendik") && u.tipe_user !== "tendik") return false;
      } else if (rf === "civitas") {
        if (userRole !== "civitas" && !namaRole.includes("civitas") && u.tipe_user !== "civitas") return false;
      }
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchNama = (u.nama || "").toLowerCase().includes(q);
      const matchNim = (u.nim_nip || "").toLowerCase().includes(q);
      const matchEmail = (u.email || "").toLowerCase().includes(q);
      const matchUsername = (u.username || "").toLowerCase().includes(q);
      const matchWa = (u.no_wa || "").includes(q);
      if (!matchNama && !matchNim && !matchEmail && !matchUsername && !matchWa) {
        return false;
      }
    }
    return true;
  });

  const dosenCount = users.filter((u) => u.tipe_user === "dosen" || u.role.includes("dosen") || u.nama_role?.toLowerCase().includes("dosen")).length;
  const adminCount = users.filter((u) => u.role === "super_admin" || u.role === "admin" || u.role === "bmn").length;

  return (
    <div className="space-y-6 animate-fade-up">
      {/* 4 SUMMARY STAT CARDS (Selaras Ruangku UNS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Akun Terdaftar */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Total Akun Terdaftar
            </span>
            <span className="text-2xl font-extrabold text-blue-950 dark:text-blue-200 font-heading">
              {users.length}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5 font-medium">
              Pengguna aktif sistem
            </span>
          </div>
          <div className="size-11 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-900 dark:text-cyan-300 flex items-center justify-center">
            <Users className="size-5" />
          </div>
        </div>

        {/* Card 2: Tenaga Pendidik (Dosen) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Tenaga Pendidik (Dosen)
            </span>
            <span className="text-2xl font-extrabold text-blue-950 dark:text-blue-200 font-heading">
              {dosenCount} Dosen
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5 font-medium">
              Pengampu jadwal perkuliahan
            </span>
          </div>
          <div className="size-11 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-900 dark:text-cyan-300 flex items-center justify-center">
            <GraduationCap className="size-5" />
          </div>
        </div>

        {/* Card 3: Administrator & BMN */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Administrator &amp; BMN
            </span>
            <span className="text-2xl font-extrabold text-blue-950 dark:text-blue-200 font-heading">
              {adminCount} Pengelola
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5 font-medium">
              Verifikator peminjaman ruang
            </span>
          </div>
          <div className="size-11 rounded-xl bg-amber-50 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 flex items-center justify-center">
            <ShieldCheck className="size-5" />
          </div>
        </div>

        {/* Card 4: Status SSO Kampus */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs flex items-center justify-between transition-colors">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
              Status SSO Kampus
            </span>
            <span className="text-xl font-extrabold text-emerald-700 dark:text-emerald-400 font-heading block">
              Tersinkronisasi
            </span>
            <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1.5 mt-0.5">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>SSO UNS Madiun Terhubung</span>
            </span>
          </div>
          <div className="size-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
            <CheckCircle2 className="size-5" />
          </div>
        </div>
      </div>

      {/* SEARCH & ACTION BAR */}
      <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
        <div className="flex flex-1 items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari nama, email, username, NIP..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none focus:border-amber-400 transition-colors"
            />
          </div>

          <CustomDropdown
            value={roleFilter}
            onChange={(val) => setRoleFilter(val)}
            options={ROLE_FILTER_OPTIONS}
            className="w-56 shrink-0"
            buttonClassName="h-10 text-xs"
            ariaLabel="Filter Berdasarkan Role Pengguna"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSyncSso}
            disabled={isSyncing}
            className="liquid-glass-btn px-4 py-2.5 rounded-xl border border-blue-300/80 dark:border-blue-700 bg-blue-50/90 dark:bg-blue-950/60 text-blue-900 dark:text-blue-200 text-xs font-bold hover:bg-blue-100 dark:hover:bg-blue-900 flex items-center gap-2 shadow-xs transition-colors shrink-0 cursor-pointer disabled:opacity-50"
            title="Tarik & Sinkronkan Data Dosen / Tendik dari SSO unsmadiun.id"
          >
            <RefreshCw className={`size-4 text-blue-700 dark:text-blue-400 ${isSyncing ? "animate-spin" : ""}`} />
            <span>{isSyncing ? "Menarik Data SSO..." : "Tarik Data SSO / Dosen"}</span>
          </button>
        </div>
      </div>

      {/* TABLE USERS REALTIME RUANGKU */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-2xs transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-heading font-extrabold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3.5 px-4 w-12 text-center">#</th>
                <th className="py-3.5 px-4">Profil Pengguna</th>
                <th className="py-3.5 px-4">Username / NIP</th>
                <th className="py-3.5 px-4">Peran / Role</th>
                <th className="py-3.5 px-4">No. WhatsApp</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredUsers.map((u, idx) => {
                const initial = (u.nama || "U").trim().charAt(0).toUpperCase();
                return (
                  <tr
                    key={u.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3 px-4 text-center font-bold text-slate-400">
                      {idx + 1}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-xl bg-blue-900/10 dark:bg-blue-400/10 text-blue-900 dark:text-cyan-300 border border-blue-900/20 dark:border-cyan-500/20 font-heading font-black text-xs flex items-center justify-center shrink-0">
                          {initial}
                        </div>
                        <div className="min-w-0">
                          <div className="font-extrabold text-slate-900 dark:text-white font-heading truncate">
                            {u.nama}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5 truncate">
                            <Mail className="size-3 shrink-0" />
                            <span>{u.email}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono font-medium text-slate-700 dark:text-slate-300 text-xs">
                      <div>{u.username || u.nim_nip || "-"}</div>
                      {u.nim_nip && u.nim_nip !== "-" && u.username !== u.nim_nip && (
                        <div className="text-[10px] text-slate-400 font-mono">NIP: {u.nim_nip}</div>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${
                          u.role === "super_admin" || u.role === "admin"
                            ? "bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                            : u.role === "admin_prodi"
                            ? "bg-indigo-100 dark:bg-indigo-950 text-indigo-950 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                            : u.role === "dosen_pembimbing"
                            ? "bg-blue-100 dark:bg-blue-950 text-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                            : u.role === "pembina_hima"
                            ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800"
                            : u.role === "bmn" || u.role === "satpam"
                            ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-300"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {u.nama_role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-700 dark:text-slate-300 font-mono text-[11px]">
                      {u.no_wa && u.no_wa !== "-" ? (
                        <div className="flex items-center gap-1.5">
                          <Phone className="size-3 text-emerald-600 shrink-0" />
                          <span>{u.no_wa}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* Tombol Edit User */}
                        <button
                          type="button"
                          onClick={() => openEditModal(u)}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-950 text-blue-900 dark:text-cyan-300 hover:border-blue-400 transition-colors cursor-pointer shadow-2xs"
                          title="Edit Profil & Hak Akses Role"
                        >
                          <Edit2 className="size-3.5" />
                        </button>

                        {/* Tombol Logo Kunci: Atur / Reset Password */}
                        <button
                          type="button"
                          onClick={() => openPasswordModal(u)}
                          className="p-1.5 rounded-lg border border-amber-200 dark:border-amber-800/80 bg-amber-50/60 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900 text-amber-700 dark:text-amber-300 transition-colors cursor-pointer shadow-2xs"
                          title="Ubah / Reset Kata Sandi Akun"
                        >
                          <KeyRound className="size-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer Info Halaman & Sinkronisasi */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Halaman 1 dari 1 ({filteredUsers.length} total data)</span>
          <span className="font-semibold text-blue-900 dark:text-blue-300 flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-emerald-500" />
            <span>Tersinkronisasi Realtime dengan Ruangku UNS</span>
          </span>
        </div>
      </div>

      {/* 1. MODAL EDIT PENGGUNA & SETTING ROLE */}
      {mounted && modalOpen && createPortal(
        <div 
          className="fixed inset-0 z-[9999] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 dark:border-slate-800 transition-colors my-auto relative z-10 animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-blue-950 text-white p-5 flex items-center justify-between rounded-t-3xl">
              <div className="flex items-center gap-2.5">
                <Users className="size-5 text-amber-400" />
                <div>
                  <h3 className="font-heading font-extrabold text-sm text-white">
                    Edit Data Pengguna &amp; Hak Akses Role
                  </h3>
                  <div className="text-[10px] text-blue-200">
                    ID Akun: #{editingUser?.id} &bull; {editingUser?.email}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="size-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSaveUser} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Nama Lengkap Pengguna:
                </label>
                <input
                  type="text"
                  required
                  value={formNama}
                  onChange={(e) => setFormNama(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                    NIP / NIM / Username:
                  </label>
                  <input
                    type="text"
                    value={formNimNip}
                    onChange={(e) => setFormNimNip(e.target.value)}
                    placeholder="NIP Dosen atau NIM"
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-semibold focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                    No. WhatsApp Resmi:
                  </label>
                  <input
                    type="tel"
                    value={formNoWa}
                    onChange={(e) => setFormNoWa(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Email SSO UNS:
                </label>
                <input
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 space-y-2 relative">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-extrabold text-amber-950 dark:text-amber-200">
                    Peran &amp; Hak Akses (User Role) *
                  </label>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-200/80 dark:bg-amber-900 text-amber-900 dark:text-amber-200">
                    Pilih Wewenang
                  </span>
                </div>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsEditRoleDropdownOpen(!isEditRoleDropdownOpen)}
                    className="w-full p-2.5 rounded-xl border-2 border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-800 hover:border-amber-500 transition-all flex items-center justify-between text-left cursor-pointer shadow-xs"
                  >
                    {(() => {
                      const cur = ROLE_OPTIONS.find((r) => r.key === formRole) || ROLE_OPTIONS[0];
                      const IconComp = cur.icon;
                      return (
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="size-9 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200 flex items-center justify-center shrink-0 border border-amber-200 dark:border-amber-800">
                            <IconComp className="size-4.5" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-xs text-slate-900 dark:text-white truncate">
                                {cur.name}
                              </span>
                              <span className={`text-[9px] font-bold uppercase px-1.5 py-0.2 rounded border ${cur.badgeBg}`}>
                                {cur.kategori}
                              </span>
                            </div>
                            <div className="text-[10px] font-mono text-amber-800/90 dark:text-amber-300/90 truncate">
                              Slug: {cur.key}
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                    <ChevronDown className={`size-4 text-amber-700 dark:text-amber-300 transition-transform shrink-0 ml-2 ${isEditRoleDropdownOpen ? "rotate-180" : ""}`} />
                  </button>

                  {isEditRoleDropdownOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => {
                          setIsEditRoleDropdownOpen(false);
                          setEditRoleSearchFilter("");
                        }}
                      />
                      <div className="absolute top-full left-0 right-0 mt-1.5 z-50 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl p-2.5 space-y-2 animate-in fade-in zoom-in-95 duration-150">
                        <div className="relative">
                          <Search className="size-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={editRoleSearchFilter}
                            onChange={(e) => setEditRoleSearchFilter(e.target.value)}
                            placeholder="Cari nama role atau slug..."
                            className="w-full text-xs pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                          />
                        </div>
                        <div className="max-h-52 overflow-y-auto space-y-1.5 custom-scrollbar p-0.5">
                          {ROLE_OPTIONS.filter((opt) => {
                            if (!editRoleSearchFilter) return true;
                            const q = editRoleSearchFilter.toLowerCase();
                            return (
                              opt.name.toLowerCase().includes(q) ||
                              opt.key.toLowerCase().includes(q) ||
                              opt.desc.toLowerCase().includes(q) ||
                              opt.kategori.toLowerCase().includes(q)
                            );
                          }).map((opt) => {
                            const isSelected = opt.key === formRole;
                            const OptIcon = opt.icon;
                            return (
                              <button
                                key={opt.key}
                                type="button"
                                onClick={() => {
                                  setFormRole(opt.key);
                                  setIsEditRoleDropdownOpen(false);
                                  setEditRoleSearchFilter("");
                                }}
                                className={`w-full p-2 rounded-xl text-left flex items-start justify-between gap-2 transition-all cursor-pointer border ${
                                  isSelected
                                    ? "bg-amber-50 dark:bg-amber-950/60 border-amber-400 dark:border-amber-700 shadow-2xs"
                                    : "border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:border-slate-200 dark:border-slate-700"
                                }`}
                              >
                                <div className="flex items-start gap-2.5 min-w-0">
                                  <div className={`size-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border ${
                                    isSelected
                                      ? "bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-100 border-amber-300"
                                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                                  }`}>
                                    <OptIcon className="size-3.5" />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5">
                                      <span className={`font-bold text-xs ${isSelected ? "text-amber-950 dark:text-amber-200 font-extrabold" : "text-slate-900 dark:text-white"}`}>
                                        {opt.name}
                                      </span>
                                      <span className={`text-[8px] font-bold uppercase px-1.5 py-0.2 rounded border ${opt.badgeBg}`}>
                                        {opt.kategori}
                                      </span>
                                    </div>
                                    <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                                      {opt.desc}
                                    </div>
                                  </div>
                                </div>
                                {isSelected && (
                                  <Check className="size-4 text-amber-700 dark:text-amber-400 shrink-0 mt-1" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <p className="text-[11px] text-amber-900/80 dark:text-amber-300/80 leading-relaxed">
                  * Dosen hanya akan muncul pada dropdown formulir permohonan mahasiswa apabila rolenya telah diset sebagai <strong>Dosen Pembimbing TA</strong> atau <strong>Dosen Pembina HIMA</strong>.
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSavingUser}
                  className="liquid-glass-btn px-5 py-2.5 rounded-xl bg-blue-950 dark:bg-blue-800 text-white font-extrabold hover:bg-blue-900 shadow-md transition-all cursor-pointer flex items-center gap-2 disabled:opacity-50"
                >
                  {isSavingUser && <Loader2 className="size-3.5 animate-spin text-white" />}
                  <span>{isSavingUser ? "Menyimpan ke MySQL..." : "Simpan Perubahan Role"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* 2. MODAL ATUR / RESET KATA SANDI (LOGO KUNCI) */}
      {mounted && passwordModalOpen && selectedUserForPassword && createPortal(
        <div 
          className="fixed inset-0 z-[9999] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPasswordModalOpen(false);
          }}
        >
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 transition-colors my-auto relative z-10 animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 text-white p-5 flex items-center justify-between border-b border-blue-800 rounded-t-3xl">
              <div className="flex items-center gap-2.5">
                <div className="size-9 rounded-xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center text-amber-400">
                  <KeyRound className="size-5" />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-sm text-white">
                    Atur Sandi &amp; Hak Akses Role
                  </h3>
                  <div className="text-[10px] text-amber-300 font-medium">
                    Sinkronisasi Realtime MySQL &bull; Wewenang Super Admin
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPasswordModalOpen(false)}
                className="size-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleResetPasswordSubmit} className="p-6 space-y-4 text-xs">
              {/* Profil Pengguna Target */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Pengguna Target:</div>
                  <div className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {selectedUserForPassword.nama}
                  </div>
                  <div className="text-[11px] font-mono text-slate-600 dark:text-slate-300">
                    {selectedUserForPassword.email} {selectedUserForPassword.nim_nip !== "-" ? `• ${selectedUserForPassword.nim_nip}` : ""}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-200 uppercase">
                  {selectedUserForPassword.role}
                </span>
              </div>

              {/* DROPDOWN USER ROLE SESUAI PERMINTAAN USER */}
              <div className="p-3.5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 space-y-2 relative">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-extrabold text-amber-950 dark:text-amber-200">
                    Peran &amp; Hak Akses (User Role) *
                  </label>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-200/80 dark:bg-amber-900 text-amber-900 dark:text-amber-200">
                    Pilih Wewenang
                  </span>
                </div>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsPasswordRoleDropdownOpen(!isPasswordRoleDropdownOpen)}
                    className="w-full p-2.5 rounded-xl border-2 border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-800 hover:border-amber-500 transition-all flex items-center justify-between text-left cursor-pointer shadow-xs focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                  >
                    {(() => {
                      const cur = ROLE_OPTIONS.find((r) => r.key === selectedUserRole) || ROLE_OPTIONS[0];
                      const IconComp = cur.icon;
                      return (
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="size-9 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200 flex items-center justify-center shrink-0 border border-amber-200 dark:border-amber-800">
                            <IconComp className="size-4.5" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-xs text-slate-900 dark:text-white truncate">
                                {cur.name}
                              </span>
                              <span className={`text-[9px] font-bold uppercase px-1.5 py-0.2 rounded border ${cur.badgeBg}`}>
                                {cur.kategori}
                              </span>
                            </div>
                            <div className="text-[10px] font-mono text-amber-800/90 dark:text-amber-300/90 truncate">
                              Slug: {cur.key}
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                    <ChevronDown className={`size-4 text-amber-700 dark:text-amber-300 transition-transform shrink-0 ml-2 ${isPasswordRoleDropdownOpen ? "rotate-180" : ""}`} />
                  </button>

                  {isPasswordRoleDropdownOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => {
                          setIsPasswordRoleDropdownOpen(false);
                          setPasswordRoleSearchFilter("");
                        }}
                      />
                      <div className="absolute top-full left-0 right-0 mt-1.5 z-50 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl p-2.5 space-y-2 animate-in fade-in zoom-in-95 duration-150">
                        <div className="relative">
                          <Search className="size-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={passwordRoleSearchFilter}
                            onChange={(e) => setPasswordRoleSearchFilter(e.target.value)}
                            placeholder="Cari nama role atau slug..."
                            className="w-full text-xs pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                          />
                        </div>
                        <div className="max-h-52 overflow-y-auto space-y-1.5 custom-scrollbar p-0.5">
                          {ROLE_OPTIONS.filter((opt) => {
                            if (!passwordRoleSearchFilter) return true;
                            const q = passwordRoleSearchFilter.toLowerCase();
                            return (
                              opt.name.toLowerCase().includes(q) ||
                              opt.key.toLowerCase().includes(q) ||
                              opt.desc.toLowerCase().includes(q) ||
                              opt.kategori.toLowerCase().includes(q)
                            );
                          }).map((opt) => {
                            const isSelected = opt.key === selectedUserRole;
                            const OptIcon = opt.icon;
                            return (
                              <button
                                key={opt.key}
                                type="button"
                                onClick={() => {
                                  setSelectedUserRole(opt.key);
                                  setIsPasswordRoleDropdownOpen(false);
                                  setPasswordRoleSearchFilter("");
                                }}
                                className={`w-full p-2 rounded-xl text-left flex items-start justify-between gap-2 transition-all cursor-pointer border ${
                                  isSelected
                                    ? "bg-amber-50 dark:bg-amber-950/60 border-amber-400 dark:border-amber-700 shadow-2xs"
                                    : "border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:border-slate-200 dark:border-slate-700"
                                }`}
                              >
                                <div className="flex items-start gap-2.5 min-w-0">
                                  <div className={`size-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border ${
                                    isSelected
                                      ? "bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-100 border-amber-300"
                                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                                  }`}>
                                    <OptIcon className="size-3.5" />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5">
                                      <span className={`font-bold text-xs ${isSelected ? "text-amber-950 dark:text-amber-200 font-extrabold" : "text-slate-900 dark:text-white"}`}>
                                        {opt.name}
                                      </span>
                                      <span className={`text-[8px] font-bold uppercase px-1.5 py-0.2 rounded border ${opt.badgeBg}`}>
                                        {opt.kategori}
                                      </span>
                                    </div>
                                    <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                                      {opt.desc}
                                    </div>
                                  </div>
                                </div>
                                {isSelected && (
                                  <Check className="size-4 text-amber-700 dark:text-amber-400 shrink-0 mt-1" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <p className="text-[11px] text-amber-900/80 dark:text-amber-300/80 leading-relaxed">
                  * Mengubah role dosen menjadi <strong>Dosen Pembimbing TA</strong> atau <strong>Dosen Pembina HIMA</strong> akan otomatis mendaftarkannya ke formulir permohonan mahasiswa.
                </p>
              </div>

              {/* INPUT KATA SANDI BARU */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                    Masukkan Kata Sandi Baru:
                  </label>
                  <span className="text-[10px] text-slate-500">Kosongkan jika tidak diubah</span>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full h-10 pl-3.5 pr-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-semibold focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              {/* Tombol Rekomendasi Sandi Default UNS & Acak */}
              <div className="flex items-center justify-between text-[11px]">
                <button
                  type="button"
                  onClick={() => setNewPassword("UNS@2026!")}
                  className="font-mono font-bold text-blue-900 dark:text-blue-300 hover:underline cursor-pointer"
                >
                  Gunakan &quot;UNS@2026!&quot;
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const randomStr = "MahaLab@" + Math.floor(1000 + Math.random() * 9000);
                    setNewPassword(randomStr);
                    setShowPassword(true);
                  }}
                  className="font-mono font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
                >
                  Acak Sandi Kuat
                </button>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPasswordModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isResettingPassword}
                  className="liquid-glass-btn px-5 py-2.5 rounded-xl bg-blue-950 dark:bg-blue-800 hover:bg-blue-900 text-white font-extrabold shadow-md transition-all cursor-pointer flex items-center gap-2 disabled:opacity-50"
                >
                  {isResettingPassword && <Loader2 className="size-3.5 animate-spin text-white" />}
                  <span>{isResettingPassword ? "Menyimpan ke Database..." : "Terapkan Sandi & Role"}</span>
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
