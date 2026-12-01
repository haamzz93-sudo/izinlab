export type Role =
  | "mahasiswa"
  | "kahim"
  | "dosen_pembimbing"
  | "pembina_hima"
  | "satpam"
  | "admin"
  | "super_admin";

export type ActiveMenu =
  | "dashboard"
  | "monitoring"
  | "ajukan"
  | "daftar_izin"
  | "verifikasi"
  | "satpam"
  | "master_ruang"
  | "wa_log"
  | "master_data"
  | "data_users"
  | "data_roles"
  | "pengaturan_sistem";

export type JenisIzin = "praktikum_ta" | "acara_hima";

export interface AnggotaMahasiswa {
  nim: string;
  nama: string;
  prodi: string;
}

export interface MasterRuang {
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
}

export interface Permohonan {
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
}

export interface WaBroadcastItem {
  id: string;
  waktu: string;
  tujuan: string;
  pengirim: string;
  noTiket: string;
  pesan: string;
  status: "TERKIRIM" | "GAGAL";
}

export interface UserSettings {
  darkMode: boolean;
  soundAlerts: boolean;
  autoRefreshRadar: boolean;
  waNotifications: boolean;
  nomorWa: string;
  prodi: string;
}

export interface UserItem {
  id: number;
  nama: string;
  username?: string;
  email: string;
  nim_nip: string;
  role: Role | string;
  nama_role: string;
  tipe_user: "mahasiswa" | "dosen" | "satpam" | "admin" | "tendik" | "civitas";
  prodi?: string;
  status: "aktif" | "nonaktif" | string;
  no_wa: string;
}

export interface RoleItem {
  id: number;
  role: string;
  nama_role: string;
  keterangan: string;
  total_users: number;
  kategori: "eksekutif" | "akademik" | "teknis" | "umum";
  permissions: string[];
}

export interface WaTemplateItem {
  id: string;
  kode: string;
  judul: string;
  deskripsi: string;
  pesan: string;
  aktif: boolean;
  target?: string;
  trigger?: string;
}

export interface FooterPortalItem {
  id: string;
  nama: string;
  url: string;
  deskripsi?: string;
  icon?: string;
  aktif: boolean;
}

export interface PengaturanPortal {
  nama_portal?: string;
  hero_title: string;
  sub_title: string;
  kampus_title: string;
  subjudul_portal?: string;
  deskripsi_sistem?: string;
  hero_tagline?: string;
  hero_description?: string;
  logo_url: string;
  logo_institusi_url?: string;
  hero_banner_image?: string;
  banner_public_url: string;
  banner_login_url: string;
  stat_lab_count?: string;
  stat_lab_sub?: string;
  stat_clash_text?: string;
  stat_clash_sub?: string;
  stat_satpam_text?: string;
  stat_satpam_sub?: string;
  footer_alamat?: string;
  footer_jam_ops?: string;
  footer_email?: string;
  footer_phone?: string;
  maps_url?: string;
  copyright_text?: string;
  footer_portals?: FooterPortalItem[];
  wablas_domain: string;
  wablas_token: string;
  wablas_secret_key?: string;
  wablas_device_id?: string;
  wablas_sender_phone: string;
  wablas_status: "connected" | "disconnected";
  wa_group_satpam_id?: string;
  wa_group_satpam_name?: string;
  wa_group_satpam_sapaan?: string;
  wa_group_satpam_wajib_kirim?: boolean;
  wa_emergency_phones?: string;
  wa_groups?: Array<{ id: string; name: string; groupId: string; sapaan?: string; aktif: boolean }>;
  wa_templates: WaTemplateItem[];
}

export interface MasterSesi {
  id: number;
  nama_sesi: string;
  jam_mulai: string;
  jam_selesai: string;
  kategori: "reguler" | "malam";
}

export interface MasterProdi {
  id: number;
  kode_prodi: string;
  nama_program_studi: string;
  jenjang: string;
  kaprodi: string;
}

export interface MasterSemester {
  id: number;
  nama_semester: string;
  status: "aktif" | "nonaktif";
}

export interface MasterTahunAkademik {
  id: number;
  tahun: string;
  semester: "Ganjil" | "Genap";
  status: "aktif" | "nonaktif";
}

export interface MasterKelas {
  id: number;
  nama_kelas: string;
  prodi: string;
  angkatan: string;
  jumlah_mahasiswa: number;
}

export interface MasterMatkul {
  id: number;
  kode_mk: string;
  nama_mk: string;
  sks: number;
  semester: number;
  dosen_pengampu: string;
}

export interface MasterVerifikator {
  id: number;
  nip: string;
  nama: string;
  jabatan: string;
  role_verifikasi: "Kalab / Dosen Pembimbing TA" | "Dosen Pembina HIMA" | "Dosen Riset";
  no_wa: string;
  status: "aktif" | "nonaktif";
}

