"use client";

import React, { useState } from "react";
import {
  X,
  Settings,
  Moon,
  Sun,
  Bell,
  Volume2,
  VolumeX,
  RefreshCw,
  Phone,
  User,
  GraduationCap,
  Check,
  ShieldCheck,
} from "lucide-react";
import { UserSettings } from "./types";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  settings: UserSettings;
  onUpdateSettings: (newSettings: Partial<UserSettings>) => void;
  currentUser: {
    nim: string;
    nama: string;
    prodi: string;
    noWa: string;
  };
  onUpdateUser: (newUser: { nim: string; nama: string; prodi: string; noWa: string }) => void;
}

export default function SettingsModal({
  isOpen,
  onClose,
  darkMode,
  onToggleDarkMode,
  settings,
  onUpdateSettings,
  currentUser,
  onUpdateUser,
}: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<"umum" | "profil" | "notifikasi">("umum");
  const [tempUser, setTempUser] = useState(currentUser);
  const [savedToast, setSavedToast] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser(tempUser);
    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className={`w-full max-w-xl rounded-3xl shadow-2xl border overflow-hidden transition-all ${
          darkMode
            ? "bg-slate-900 border-slate-700 text-slate-100"
            : "bg-white border-slate-200 text-slate-900"
        }`}
      >
        {/* Header Modal */}
        <div
          className={`px-6 py-5 border-b flex items-center justify-between ${
            darkMode ? "bg-slate-800/80 border-slate-700" : "bg-blue-950 text-white border-blue-900"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-white/10 text-amber-400">
              <Settings className="size-5" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-base text-white">
                Pengaturan Sistem &amp; Akun
              </h3>
              <p className="text-xs text-slate-300 dark:text-slate-400 font-medium">
                Sesuaikan preferensi tampilan, profil SSO, dan gerbang notifikasi
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
            aria-label="Tutup Pengaturan"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Tab Navigasi Pengaturan */}
        <div
          className={`flex border-b text-xs font-heading font-extrabold ${
            darkMode ? "border-slate-800 bg-slate-900/50" : "border-slate-200 bg-slate-50"
          }`}
        >
          <button
            onClick={() => setActiveTab("umum")}
            className={`flex-1 py-3 px-4 text-center border-b-2 transition-all ${
              activeTab === "umum"
                ? darkMode
                  ? "border-cyan-400 text-cyan-300 bg-slate-800/40"
                  : "border-blue-950 text-blue-950 bg-white"
                : darkMode
                ? "border-transparent text-slate-400 hover:text-white"
                : "border-transparent text-slate-500 hover:text-slate-900"
            }`}
          >
            Tampilan &amp; Sistem
          </button>
          <button
            onClick={() => setActiveTab("profil")}
            className={`flex-1 py-3 px-4 text-center border-b-2 transition-all ${
              activeTab === "profil"
                ? darkMode
                  ? "border-cyan-400 text-cyan-300 bg-slate-800/40"
                  : "border-blue-950 text-blue-950 bg-white"
                : darkMode
                ? "border-transparent text-slate-400 hover:text-white"
                : "border-transparent text-slate-500 hover:text-slate-900"
            }`}
          >
            Data Pemohon / SSO
          </button>
          <button
            onClick={() => setActiveTab("notifikasi")}
            className={`flex-1 py-3 px-4 text-center border-b-2 transition-all ${
              activeTab === "notifikasi"
                ? darkMode
                  ? "border-cyan-400 text-cyan-300 bg-slate-800/40"
                  : "border-blue-950 text-blue-950 bg-white"
                : darkMode
                ? "border-transparent text-slate-400 hover:text-white"
                : "border-transparent text-slate-500 hover:text-slate-900"
            }`}
          >
            WAG &amp; Notifikasi
          </button>
        </div>

        {/* Content Tabs */}
        <form onSubmit={handleSave} className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          {activeTab === "umum" && (
            <div className="space-y-4">
              {/* Dark Mode Toggle */}
              <div
                className={`p-4 rounded-2xl border flex items-center justify-between ${
                  darkMode ? "bg-slate-800/60 border-slate-700" : "bg-slate-50 border-slate-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2.5 rounded-xl ${
                      darkMode ? "bg-amber-950 text-amber-400" : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {darkMode ? <Sun className="size-5" /> : <Moon className="size-5" />}
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold font-heading">
                      Tema Tampilan ({darkMode ? "Dark Mode" : "Light Mode"})
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Pilih tema latar gelap yang nyaman untuk pemakaian malam hari
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onToggleDarkMode}
                  className={`px-3.5 py-1.5 rounded-xl font-extrabold text-xs border transition-all ${
                    darkMode
                      ? "bg-amber-400 text-slate-950 border-amber-300 shadow-md"
                      : "bg-blue-950 text-white border-blue-900 shadow-md"
                  }`}
                >
                  {darkMode ? "Ubah ke Terang" : "Ubah ke Gelap"}
                </button>
              </div>

              {/* Sound Notifications Toggle */}
              <div
                className={`p-4 rounded-2xl border flex items-center justify-between ${
                  darkMode ? "bg-slate-800/60 border-slate-700" : "bg-slate-50 border-slate-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2.5 rounded-xl ${
                      darkMode ? "bg-blue-950 text-cyan-400" : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {settings.soundAlerts ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold font-heading">Audio Gate Pass Satpam</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Bunyi notifikasi otomatis saat izin divalidasi atau di-check-in
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.soundAlerts}
                    onChange={(e) => onUpdateSettings({ soundAlerts: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              {/* Auto Refresh Radar */}
              <div
                className={`p-4 rounded-2xl border flex items-center justify-between ${
                  darkMode ? "bg-slate-800/60 border-slate-700" : "bg-slate-50 border-slate-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2.5 rounded-xl ${
                      darkMode ? "bg-emerald-950 text-emerald-400" : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    <RefreshCw className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold font-heading">Auto-Sync Radar Okupansi</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Pembaruan status 15 ruangan setiap 30 detik secara langsung
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.autoRefreshRadar}
                    onChange={(e) => onUpdateSettings({ autoRefreshRadar: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
            </div>
          )}

          {activeTab === "profil" && (
            <div className="space-y-4">
              <div
                className={`p-3.5 rounded-2xl border flex items-center gap-3 ${
                  darkMode ? "bg-blue-950/40 border-blue-800 text-blue-200" : "bg-blue-50 border-blue-200 text-blue-950"
                }`}
              >
                <ShieldCheck className="size-5 shrink-0 text-blue-600 dark:text-blue-400" />
                <p className="text-xs leading-relaxed font-medium">
                  Data ini digunakan otomatis sebagai identitas penanggung jawab saat Anda membuat permohonan izin lab / ruangan.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1 font-heading">
                  NIM Mahasiswa:
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <input
                    type="text"
                    value={tempUser.nim}
                    onChange={(e) => setTempUser({ ...tempUser, nim: e.target.value })}
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                      darkMode
                        ? "bg-slate-800 border-slate-700 text-white"
                        : "bg-slate-50 border-slate-300 text-slate-900"
                    }`}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1 font-heading">
                  Nama Lengkap:
                </label>
                <input
                  type="text"
                  value={tempUser.nama}
                  onChange={(e) => setTempUser({ ...tempUser, nama: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                    darkMode
                      ? "bg-slate-800 border-slate-700 text-white"
                      : "bg-slate-50 border-slate-300 text-slate-900"
                  }`}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1 font-heading">
                  Program Studi:
                </label>
                <div className="relative">
                  <GraduationCap className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <input
                    type="text"
                    value={tempUser.prodi}
                    onChange={(e) => setTempUser({ ...tempUser, prodi: e.target.value })}
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                      darkMode
                        ? "bg-slate-800 border-slate-700 text-white"
                        : "bg-slate-50 border-slate-300 text-slate-900"
                    }`}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1 font-heading">
                  Nomor WhatsApp Aktif (Notifikasi Tiket):
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <input
                    type="text"
                    value={tempUser.noWa}
                    onChange={(e) => setTempUser({ ...tempUser, noWa: e.target.value })}
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                      darkMode
                        ? "bg-slate-800 border-slate-700 text-white"
                        : "bg-slate-50 border-slate-300 text-slate-900"
                    }`}
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifikasi" && (
            <div className="space-y-4">
              <div
                className={`p-4 rounded-2xl border ${
                  darkMode ? "bg-slate-800/60 border-slate-700" : "bg-slate-50 border-slate-200"
                } space-y-3`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400">
                      <Bell className="size-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold font-heading">
                        Notifikasi Otomatis WAG Satpam
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Kirim data Gate Pass ke WhatsApp Group Security begitu di-ACC Dosen
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.waNotifications}
                      onChange={(e) => onUpdateSettings({ waNotifications: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                  </label>
                </div>
              </div>

              <div
                className={`p-4 rounded-2xl border text-xs space-y-2 ${
                  darkMode ? "bg-slate-800/40 border-slate-700" : "bg-slate-50 border-slate-200"
                }`}
              >
                <div className="font-extrabold font-heading text-slate-800 dark:text-slate-200">
                  Target Penerima Notifikasi Gateway:
                </div>
                <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                  <li>WAG Satpam &amp; Security Kampus Caruban UNS</li>
                  <li>Dosen Pembimbing TA / Dosen Pembina HIMA</li>
                  <li>Nomor WhatsApp Pemohon ({tempUser.noWa})</li>
                </ul>
              </div>
            </div>
          )}

          {/* Footer Form */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            {savedToast ? (
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <Check className="size-4" />
                <span>Pengaturan berhasil disimpan!</span>
              </div>
            ) : (
              <span className="text-xs text-slate-400">Tekan Simpan untuk menerapkan</span>
            )}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                  darkMode
                    ? "border-slate-700 hover:bg-slate-800 text-slate-300"
                    : "border-slate-300 hover:bg-slate-100 text-slate-700"
                }`}
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-blue-950 hover:bg-blue-900 text-amber-300 font-extrabold text-xs font-heading shadow-md transition-all cursor-pointer"
              >
                Simpan Pengaturan
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
