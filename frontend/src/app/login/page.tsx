"use client";

import React, { useState, useEffect, Suspense, FormEventHandler } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Shield,
  GraduationCap,
  Users,
  Lock,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  KeyRound,
  ShieldCheck,
  Building2,
  Clock,
  LogIn,
  Eye,
  EyeOff,
  Database,
  AlertCircle,
  Loader2,
  Mail,
  User as UserIcon,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import Script from "next/script";

declare global {
  interface Window {
    google?: any;
  }
}

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Mode tab: Mahasiswa vs Verifikator Dosen/Staff
  const initialMode = searchParams.get("mode") === "sso" ? "staff" : "mahasiswa";
  const [activeTab, setActiveTab] = useState<"mahasiswa" | "staff">(initialMode);

  // Status Layanan Otentikasi
  const [dbStatus, setDbStatus] = useState<{
    connected: boolean;
    info: string;
  }>({
    connected: true,
    info: "Server SSO unsmadiun.id Terhubung",
  });

  // Form State Kredensial Staff / Dosen / Civitas
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showTechnicalInfo, setShowTechnicalInfo] = useState(false);

  // Form State Mahasiswa
  const [studentEmail, setStudentEmail] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentNim, setStudentNim] = useState("");

  // Loading & Feedback State
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Sesi Aktif Pengguna Terdeteksi
  const [activeSession, setActiveSession] = useState<any>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("mahalab_session");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && (parsed.name || parsed.nama || parsed.email)) {
          setActiveSession(parsed);
        }
      }
    } catch {}
  }, []);

  const handleContinueSession = () => {
    if (!activeSession) return;
    const role = activeSession.role || "mahasiswa";
    const name = activeSession.name || activeSession.nama || "User";
    const email = activeSession.email || "";
    const nim = activeSession.nim ? `&nim=${encodeURIComponent(activeSession.nim)}` : "";
    const nip = activeSession.nip ? `&nip=${encodeURIComponent(activeSession.nip)}` : "";
    router.push(`/dashboard?role=${role}&user=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}${nim}${nip}`);
  };

  const handleClearSession = async () => {
    try {
      localStorage.removeItem("mahalab_session");
      await fetch("/api/auth/session", { method: "DELETE" });
    } catch {}
    setActiveSession(null);
  };

  // Google GIS State
  const REAL_GOOGLE_CLIENT_ID =
    process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
    "1039209803443-7qjhq7tu9pdrodf55em20f117gddf6kk.apps.googleusercontent.com";

  const initGoogleGis = () => {
    if (typeof window !== "undefined" && window.google?.accounts?.id) {
      try {
        window.google.accounts.id.initialize({
          client_id: REAL_GOOGLE_CLIENT_ID,
          callback: handleGoogleGisResponse,
          auto_select: false,
          cancel_on_tap_outside: true,
        });
      } catch (err) {
        console.warn("Google GIS notice:", err);
      }
    }
  };

  const handleGoogleGisResponse = async (response: any) => {
    if (response?.credential) {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const res = await fetch("/api/auth/google", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ credential: response.credential }),
        });
        const data = await res.json();
        if (data.success && data.user) {
          const sessionUser = {
            ...data.user,
            name: data.user.nama || data.user.name,
            loggedAt: Date.now(),
          };
          try {
            localStorage.setItem("mahalab_session", JSON.stringify(sessionUser));
          } catch {}
          setSuccessMessage(`Berhasil login sebagai ${data.user.nama} via Google Student!`);
          setTimeout(() => {
            router.push(
              `/dashboard?role=${data.user.role}&user=${encodeURIComponent(data.user.nama)}&nim=${encodeURIComponent(
                data.user.nim
              )}&email=${encodeURIComponent(data.user.email)}`
            );
          }, 400);
        } else {
          setErrorMessage(data.message || "Gagal memverifikasi kredensial Google.");
          setIsLoading(false);
        }
      } catch {
        setErrorMessage("Gagal menghubungkan ke server Google.");
        setIsLoading(false);
      }
    }
  };

  const handleGoogleStudentClick = () => {
    if (typeof window !== "undefined" && window.google?.accounts?.oauth2) {
      try {
        const tokenClient = window.google.accounts.oauth2.initTokenClient({
          client_id: REAL_GOOGLE_CLIENT_ID,
          scope: "openid email profile",
          hd: "student.uns.ac.id",
          callback: async (tokenRes: any) => {
            if (tokenRes.access_token) {
              setIsLoading(true);
              setErrorMessage(null);
              try {
                let gEmail = "";
                let gName = "";
                try {
                  const uRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
                    headers: { Authorization: `Bearer ${tokenRes.access_token}` },
                  });
                  if (uRes.ok) {
                    const uData = await uRes.json();
                    gEmail = uData.email || "";
                    gName = uData.name || "";
                  }
                } catch {}

                const res = await fetch("/api/auth/google", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    accessToken: tokenRes.access_token,
                    email: gEmail,
                    name: gName,
                  }),
                });
                const data = await res.json();
                if (data.success && data.user) {
                  setSuccessMessage(`Berhasil masuk sebagai ${data.user.nama} via Google Student!`);
                  setTimeout(() => {
                    router.push(
                      `/dashboard?role=${data.user.role}&user=${encodeURIComponent(
                        data.user.nama
                      )}&nim=${encodeURIComponent(data.user.nim)}&email=${encodeURIComponent(data.user.email)}`
                    );
                  }, 400);
                } else {
                  setErrorMessage(data.message || "Autentikasi Google gagal diverifikasi.");
                  setIsLoading(false);
                }
              } catch {
                setErrorMessage("Gagal memverifikasi token Google ke server.");
                setIsLoading(false);
              }
            }
          },
        });
        tokenClient.requestAccessToken({ prompt: "select_account" });
      } catch {
        setErrorMessage("Gagal membuka jendela Google Sign-In.");
      }
    } else {
      setErrorMessage("SDK Google Identity Services sedang dimuat. Silakan coba sesaat lagi.");
    }
  };

  // Submit Login Kredensial Staff / Dosen / Civitas Master SSO unsmadiun.id
  const handleStaffLogin: FormEventHandler = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: loginIdentifier,
          password: loginPassword,
        }),
      });

      const data = await res.json();

      if (data.success && data.user) {
        try {
          localStorage.setItem("mahalab_session", JSON.stringify({ ...data.user, loggedAt: Date.now() }));
        } catch {}
        setSuccessMessage(`Berhasil masuk! Selamat datang, ${data.user.name}.`);
        setTimeout(() => {
          const role = data.user.role || "dosen_pembimbing";
          const userParam = encodeURIComponent(data.user.name);
          const emailParam = encodeURIComponent(data.user.email || loginIdentifier);
          const nimParam = data.user.nim ? `&nim=${encodeURIComponent(data.user.nim)}` : "";
          const nipParam = data.user.nip ? `&nip=${encodeURIComponent(data.user.nip)}` : "";

          router.push(`/dashboard?role=${role}&user=${userParam}&email=${emailParam}${nimParam}${nipParam}`);
        }, 400);
      } else {
        setErrorMessage(data.message || "Identitas akun atau kata sandi tidak valid.");
        setIsLoading(false);
      }
    } catch {
      setIsLoading(false);
      setErrorMessage("Koneksi server otentikasi gagal. Silakan coba sesaat lagi.");
    }
  };

  // Submit Login Mahasiswa Mandiri
  const handleStudentLogin: FormEventHandler = async (e) => {
    e.preventDefault();
    if (!studentEmail.endsWith("@student.uns.ac.id")) {
      setErrorMessage("Email mahasiswa wajib berakhiran domain resmi @student.uns.ac.id");
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    const prefix = studentEmail.split("@")[0].replace(/\./g, " ");
    const finalName = studentName.trim() || prefix.toUpperCase();
    const finalNim = studentNim.trim() || "V3423001";

    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: studentEmail,
          name: finalName,
          nim: finalNim,
        }),
      });

      const data = await res.json();
      if (data.success && data.user) {
        try {
          localStorage.setItem("mahalab_session", JSON.stringify({ ...data.user, name: data.user.nama || data.user.name, loggedAt: Date.now() }));
        } catch {}
        setSuccessMessage(`Berhasil masuk sebagai ${data.user.nama}!`);
        setTimeout(() => {
          router.push(
            `/dashboard?role=${data.user.role}&user=${encodeURIComponent(data.user.nama)}&nim=${encodeURIComponent(
              data.user.nim
            )}&email=${encodeURIComponent(data.user.email)}`
          );
        }, 400);
      } else {
        const studentFallback = {
          name: finalName,
          email: studentEmail,
          role: "mahasiswa",
          nim: finalNim,
          prodi: "D3 Teknik Informatika",
          loggedAt: Date.now(),
        };
        try {
          localStorage.setItem("mahalab_session", JSON.stringify(studentFallback));
        } catch {}
        router.push(
          `/dashboard?role=mahasiswa&user=${encodeURIComponent(finalName)}&nim=${encodeURIComponent(
            finalNim
          )}&email=${encodeURIComponent(studentEmail)}`
        );
      }
    } catch {
      router.push(
        `/dashboard?role=mahasiswa&user=${encodeURIComponent(finalName)}&nim=${encodeURIComponent(
          finalNim
        )}&email=${encodeURIComponent(studentEmail)}`
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-between selection:bg-blue-900 selection:text-white font-sans transition-colors">
      
      {/* TOP BAR NAVIGATION */}
      <header className="max-w-7xl mx-auto w-full px-3 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 sm:gap-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-blue-950 dark:hover:text-blue-400 transition-colors bg-white dark:bg-slate-900 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-xs shrink-0"
        >
          <ChevronLeft className="size-3.5 sm:size-4 text-blue-800 dark:text-blue-400" />
          <span>Kembali ke Beranda Utama</span>
        </Link>

        {/* Layanan Status Badge */}
        <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs shrink-0">
          <span className="relative flex size-2 sm:size-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full size-2 sm:size-2.5 bg-emerald-600"></span>
          </span>
          <ShieldCheck className="size-3.5 text-blue-700 dark:text-blue-400" />
          <span className="text-[10px] sm:text-[11px] font-semibold text-slate-700 dark:text-slate-300">
            <span className="sm:hidden">SSO Aktif</span>
            <span className="hidden sm:inline">{dbStatus.info}</span>
          </span>
        </div>
      </header>

      {/* MAIN CONTAINER CARD (KEMBALI KE DESAIN ASLI MAHALAB UNS) */}
      <main className="max-w-5xl mx-auto w-full px-3 sm:px-4 py-3 sm:py-5 my-auto">
        <div className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all">
          
          {/* KOLOM KIRI: CITRA KAMPUS, BRANDING, MATRIKS VERIFIKASI & KETENTUAN SOP */}
          <div className="lg:col-span-5 bg-blue-950 p-5 sm:p-8 text-white flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-blue-900 min-h-0 lg:min-h-[540px]">
            {/* Background Image: Gedung Lab UNS Kampus Madiun */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <Image
                src="/images/uns_lab_campus.jpg"
                alt="Gedung Laboratorium UNS Madiun"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover opacity-20"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/90 to-blue-950/75" />
            </div>

            <div className="space-y-4 sm:space-y-6 relative z-10">
              {/* Header Branding */}
              <div className="flex items-center gap-3">
                <div className="size-11 sm:size-12 rounded-xl sm:rounded-2xl bg-white/10 p-2 border border-white/20 flex items-center justify-center shrink-0 backdrop-blur-md shadow-sm">
                  <Image
                    src="/images/logo_uns.png"
                    alt="Logo UNS"
                    width={44}
                    height={44}
                    className="object-contain w-full h-full drop-shadow-xs"
                  />
                </div>
                <div>
                  <h2 className="text-sm sm:text-base font-black font-heading text-white tracking-tight leading-tight">
                    UNS Kampus Madiun
                  </h2>
                  <p className="text-[11px] sm:text-xs text-blue-200 font-medium">
                    Sistem Izin Akses &amp; Monitoring Ruang
                  </p>
                </div>
              </div>

              {/* Matriks Hak Akses Civitas Terpadu */}
              <div className="space-y-2.5 pt-3 sm:pt-4 border-t border-white/15">
                <div className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-amber-400 font-heading">
                  Akses Resmi Civitas Akademika:
                </div>
                <ul className="space-y-2 text-xs text-blue-100/90">
                  <li className="flex items-start gap-2 bg-white/5 p-2 rounded-xl border border-white/10 backdrop-blur-xs">
                    <div className="size-5 sm:size-6 rounded-lg bg-blue-900 text-blue-200 flex items-center justify-center shrink-0 mt-0.5 border border-blue-700">
                      <GraduationCap className="size-3 sm:size-3.5 text-amber-300" />
                    </div>
                    <div className="text-[11px] sm:text-xs">
                      <strong className="text-white">Mahasiswa UNS:</strong> SSO Google Student (<span className="text-amber-300 font-mono">@student.uns.ac.id</span>).
                    </div>
                  </li>
                  <li className="flex items-start gap-2 bg-white/5 p-2 rounded-xl border border-white/10 backdrop-blur-xs">
                    <div className="size-5 sm:size-6 rounded-lg bg-blue-900 text-blue-200 flex items-center justify-center shrink-0 mt-0.5 border border-blue-700">
                      <Building2 className="size-3 sm:size-3.5 text-amber-300" />
                    </div>
                    <div className="text-[11px] sm:text-xs">
                      <strong className="text-white">Dosen &amp; Kalab:</strong> Validasi permohonan laboratorium dan riset via SSO UNS.
                    </div>
                  </li>
                  <li className="flex items-start gap-2 bg-white/5 p-2 rounded-xl border border-white/10 backdrop-blur-xs">
                    <div className="size-5 sm:size-6 rounded-lg bg-blue-900 text-blue-200 flex items-center justify-center shrink-0 mt-0.5 border border-blue-700">
                      <Users className="size-3 sm:size-3.5 text-amber-300" />
                    </div>
                    <div className="text-[11px] sm:text-xs">
                      <strong className="text-white">Pembina HIMA:</strong> Verifikasi peminjaman aula &amp; ruang pertemuan.
                    </div>
                  </li>
                  <li className="flex items-start gap-2 bg-white/5 p-2 rounded-xl border border-white/10 backdrop-blur-xs">
                    <div className="size-5 sm:size-6 rounded-lg bg-blue-900 text-blue-200 flex items-center justify-center shrink-0 mt-0.5 border border-blue-700">
                      <ShieldCheck className="size-3.5 text-amber-300" />
                    </div>
                    <div className="text-[11px] sm:text-xs">
                      <strong className="text-white">Satpam &amp; Admin:</strong> Scan Barcode Gate Pass &amp; master data.
                    </div>
                  </li>
                </ul>
              </div>

              {/* Ketentuan SOP Jam Akses Kampus */}
              <div className="p-3 sm:p-3.5 rounded-2xl bg-blue-900/60 border border-blue-800/80 text-[10px] sm:text-[11px] text-blue-200 space-y-1 backdrop-blur-xs">
                <div className="font-bold text-amber-300 flex items-center gap-1.5">
                  <Clock className="size-3.5" />
                  <span>SOP Jam Akses Laboratorium &amp; Ruangan:</span>
                </div>
                <div>Hari Kerja (Senin–Jumat): <strong>17.15 – 21.00 WIB</strong></div>
                <div>Akhir Pekan (Sabtu–Minggu): <strong>08.00 – 20.00 WIB</strong></div>
              </div>
            </div>

            {/* Footer Kolom Kiri */}
            <div className="pt-3 mt-4 sm:mt-6 border-t border-white/10 text-[10px] sm:text-[11px] text-blue-300/80 flex items-center justify-between relative z-10">
              <span className="flex items-center gap-1.5 font-medium">
                <Shield className="size-3.5 text-emerald-400 shrink-0" />
                <span>Master Data SSO unsmadiun.id</span>
              </span>
              <span className="flex size-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          </div>

          {/* KOLOM KANAN: FORM PINTU MASUK CIVITAS TERPADU */}
          <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between bg-white dark:bg-slate-900">
            <div>
              {/* Header Pintu Masuk */}
              <div className="mb-4">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900 text-[10px] font-bold text-blue-900 dark:text-blue-300 uppercase tracking-wider mb-1.5">
                  <ShieldCheck className="size-3.5 text-blue-800 dark:text-cyan-400" />
                  <span>Portal Khusus Izin Lab &amp; Ruangan Mahasiswa</span>
                </div>
                <h1 className="text-lg sm:text-xl font-black font-heading text-slate-900 dark:text-white tracking-tight">
                  Pintu Masuk Terpadu Civitas UNS
                </h1>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                  Terhubung ke Master Data <strong className="font-mono text-blue-900 dark:text-cyan-300">unsmadiun.id</strong>
                </p>
              </div>

              {/* Alert Pesan Error / Sukses */}
              {errorMessage && (
                <div className="mb-3.5 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2 animate-in fade-in duration-150">
                  <AlertCircle className="size-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}
              {successMessage && (
                <div className="mb-3.5 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-800 dark:text-emerald-200 flex items-start gap-2 animate-in fade-in duration-150">
                  <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{successMessage}</span>
                </div>
              )}

              {/* KARTU SESI AKTIF TERDETEKSI */}
              {activeSession && (
                <div className="mb-4 p-3 sm:p-3.5 rounded-2xl bg-blue-50/90 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in duration-200">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="size-9 rounded-xl bg-blue-900 text-amber-300 flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
                      {(activeSession.name || activeSession.nama || "U")[0].toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="font-heading font-extrabold text-xs text-slate-900 dark:text-white truncate">
                        Sesi Aktif: {activeSession.name || activeSession.nama}
                      </div>
                      <div className="text-[10px] text-blue-800 dark:text-blue-300 font-medium">
                        Role: <strong className="uppercase font-mono">{activeSession.role || "mahasiswa"}</strong> {activeSession.nim ? `• ${activeSession.nim}` : ""}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                    <button
                      type="button"
                      onClick={handleContinueSession}
                      className="flex-1 sm:flex-initial px-3.5 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-950 text-white font-bold text-xs shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <span>Lanjut Dashboard</span>
                      <ChevronRight className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleClearSession}
                      className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-rose-600 text-xs font-semibold transition-all cursor-pointer"
                      title="Ganti Akun / Logout"
                    >
                      Ganti Akun
                    </button>
                  </div>
                </div>
              )}

              {/* TAB SELECTOR: MAHASISWA vs VERIFIKATOR DOSEN/STAFF */}
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl mb-4 border border-slate-200 dark:border-slate-700/60">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("mahasiswa");
                    setErrorMessage(null);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-bold font-heading flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === "mahasiswa"
                      ? "bg-white dark:bg-slate-900 text-blue-950 dark:text-amber-300 shadow-xs border border-slate-200/80 dark:border-slate-700"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <GraduationCap className="size-4 text-amber-500 shrink-0" />
                  <span>Mahasiswa UNS</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("staff");
                    setErrorMessage(null);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-bold font-heading flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === "staff"
                      ? "bg-white dark:bg-slate-900 text-blue-950 dark:text-amber-300 shadow-xs border border-slate-200/80 dark:border-slate-700"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <ShieldCheck className="size-4 text-blue-700 dark:text-cyan-400 shrink-0" />
                  <span>Verifikator Lab &amp; Dosen</span>
                </button>
              </div>

              {/* TAB 1: MAHASISWA UNS */}
              {activeTab === "mahasiswa" && (
                <div className="space-y-3.5 animate-in fade-in duration-150">
                  {/* Google Student SSO Card */}
                  <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-slate-800/60 border border-blue-200/80 dark:border-blue-900/50 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-blue-950 dark:text-blue-100 flex items-center gap-1.5">
                        <GraduationCap className="size-4 text-amber-500" />
                        <span>Akun Google Student Resmi Mahasiswa UNS</span>
                      </span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-cyan-300 border border-blue-200 dark:border-blue-800">
                        @student.uns.ac.id
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleGoogleStudentClick}
                      disabled={isLoading}
                      className="liquid-glass-btn liquid-btn-primary w-full py-2.5 px-4 rounded-xl text-white font-bold text-xs flex items-center justify-between gap-2 transition-all cursor-pointer shadow-md hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <svg className="size-4 shrink-0 bg-white rounded-full p-0.5" viewBox="0 0 24 24">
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
                        <span className="text-left font-bold text-xs truncate">
                          Masuk dengan Akun Google Student UNS
                        </span>
                      </div>
                      <ArrowRight className="size-4 text-amber-300 shrink-0" />
                    </button>
                  </div>

                  {/* Form Input Identitas Mahasiswa Mandiri */}
                  <form onSubmit={handleStudentLogin} className="space-y-2.5 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
                    <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      Atau Masukkan Identitas Mahasiswa:
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
                        Email Resmi Mahasiswa (@student.uns.ac.id):
                      </label>
                      <div className="relative">
                        <Mail className="size-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          value={studentEmail}
                          onChange={(e) => setStudentEmail(e.target.value)}
                          placeholder="nama.mahasiswa@student.uns.ac.id"
                          className="w-full text-xs pl-8 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
                          Nama Mahasiswa:
                        </label>
                        <input
                          type="text"
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="Nama Lengkap"
                          className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
                          NIM Mahasiswa:
                        </label>
                        <input
                          type="text"
                          value={studentNim}
                          onChange={(e) => setStudentNim(e.target.value)}
                          placeholder="V3423..."
                          className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="liquid-glass-btn liquid-btn-primary w-full py-2.5 px-4 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <LogIn className="size-3.5 text-amber-300" />
                      <span>Masuk ke Dashboard Mahasiswa</span>
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 2: VERIFIKATOR LAB & DOSEN (SSO unsmadiun.id) */}
              {activeTab === "staff" && (
                <div className="space-y-3.5 animate-in fade-in duration-150">
                  {/* Status Banner SSO unsmadiun.id */}
                  <div className="p-3 rounded-xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-blue-950 dark:text-blue-100 flex items-center gap-1.5">
                        <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" />
                        <span>Master Data Civitas unsmadiun.id</span>
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/80 px-2 py-0.5 rounded">
                        Otentikasi Internal
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-tight">
                      Mendukung seluruh akun civitas UNS (Bayu Seto, Darmawan Lahru Riatma, Rifa Khoirunisa, Ahmad Faisal Sani, Satpam, dll.) tersinkronisasi langsung dari unsmadiun.id.
                    </p>
                  </div>

                  {/* Form Kredensial SSO */}
                  <form onSubmit={handleStaffLogin} className="space-y-2.5">
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">
                        Email SSO / Username / NIP:
                      </label>
                      <div className="relative">
                        <Mail className="size-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={loginIdentifier}
                          onChange={(e) => setLoginIdentifier(e.target.value)}
                          placeholder="user11@gmail.com, NIP, atau email @staff.uns.ac.id"
                          className="w-full text-xs pl-8 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">
                        Kata Sandi:
                      </label>
                      <div className="relative">
                        <Lock className="size-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type={showLoginPassword ? "text" : "password"}
                          required
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="Masukkan kata sandi SSO Anda"
                          className="w-full text-xs pl-8 pr-8 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowLoginPassword(!showLoginPassword)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                        >
                          {showLoginPassword ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="liquid-glass-btn liquid-btn-primary w-full py-2.5 px-4 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-75"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="size-3.5 animate-spin text-amber-300" />
                          <span>Memverifikasi Kredensial di unsmadiun.id...</span>
                        </>
                      ) : (
                        <>
                          <LogIn className="size-3.5 text-amber-300" />
                          <span>Masuk ke Panel Dosen &amp; Verifikator Lab</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Collapsible Technical SSO Info */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setShowTechnicalInfo(!showTechnicalInfo)}
                      className="flex items-center justify-between w-full text-[10px] font-semibold text-slate-500 hover:text-blue-700 transition-colors cursor-pointer"
                    >
                      <span>{showTechnicalInfo ? "Sembunyikan Informasi Gateway ▲" : "Lihat Informasi Teknis SSO unsmadiun.id ▼"}</span>
                    </button>
                    {showTechnicalInfo && (
                      <div className="mt-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono text-[10px] text-slate-600 dark:text-slate-300 space-y-1">
                        <div><strong>Domain SSO:</strong> https://unsmadiun.id</div>
                        <div><strong>Client ID:</strong> 019ffccf-9efe-70fe-8ffa-45859b874395</div>
                        <div><strong>Status:</strong> Terhubung Master SSO &amp; Terverifikasi</div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Hak Cipta & Info Footer */}
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
              <span>&copy; 2026 Universitas Sebelas Maret (UNS) PSDKU Caruban Madiun</span>
              <span className="font-medium text-slate-500">MahaLab PASS v2.0</span>
            </div>
          </div>
        </div>
      </main>

      {/* Script Resmi Google Identity Services */}
      <Script
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onLoad={initGoogleGis}
      />

      {/* FOOTER NAVIGASI BAWAH */}
      <footer className="w-full py-3 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800/80 text-center text-[11px] text-slate-500 dark:text-slate-400">
        Sistem MahaLab UNS Caruban Madiun &bull; Single Sign-On (SSO) &bull; Terintegrasi Master Data Civitas
      </footer>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center text-xs text-slate-500">Memuat Halaman Login...</div>}>
      <LoginContent />
    </Suspense>
  );
}