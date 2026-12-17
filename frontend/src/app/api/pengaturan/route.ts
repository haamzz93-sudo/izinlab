import { NextResponse } from "next/server";
import { getDbPool, initDatabase } from "@/lib/db";
import { RowDataPacket } from "mysql2";

export const dynamic = "force-dynamic";

// GET: Ambil Konfigurasi Sistem, Landing Page Media, & Template Pesan WA dari MySQL
export async function GET() {
  try {
    await initDatabase();
    const db = getDbPool();

    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT * FROM pengaturan_sistems WHERE id = 1`
    );

    if (!rows || rows.length === 0) {
      return NextResponse.json({ success: false, message: "Pengaturan belum dibuat." }, { status: 404 });
    }

    const row = rows[0];

    // Cek apakah ada templates kustom dalam format JSON
    let templates = [];
    if (row.wa_templates_json) {
      try {
        const parsed = JSON.parse(row.wa_templates_json);
        if (Array.isArray(parsed) && parsed.length > 0) {
          templates = parsed;
        }
      } catch (e) {
        console.error("Gagal parse wa_templates_json:", e);
      }
    }

    if (templates.length === 0) {
      templates = [
        {
          id: "tpl-1",
          kode: "submit_pinjam_ruang",
          judul: "Tahap 1: Notifikasi Permohonan Baru ke Dosen Pembimbing",
          target: "Dosen Pembimbing / Kalab / Pembina",
          trigger: "Otomatis terkirim ke WhatsApp Dosen Pembimbing saat mahasiswa mengajukan izin baru.",
          pesan: row.template_izin_baru,
          template: row.template_izin_baru,
          aktif: true,
        },
        {
          id: "tpl-2",
          kode: "approve_pinjam_ruang",
          judul: "Tahap 2: Notifikasi Persetujuan (ACC Dosen) ke Mahasiswa",
          target: "Mahasiswa Pemohon",
          trigger: "Otomatis terkirim ke WhatsApp Mahasiswa Pemohon saat Dosen Pembimbing mengesahkan izin.",
          pesan: row.template_acc_mahasiswa,
          template: row.template_acc_mahasiswa,
          aktif: true,
        },
        {
          id: "tpl-3",
          kode: "broadcast_satpam_pass",
          judul: "Tahap 3: Broadcast Gate Pass Resmi ke WAG Satpam",
          target: "Petugas Keamanan Satpam",
          trigger: "Otomatis terkirim ke grup SECURITY VOKASI MADIUN (120363401334355735@g.us) saat izin di-ACC.",
          pesan: row.template_gatepass_satpam,
          template: row.template_gatepass_satpam,
          aktif: true,
        },
        {
          id: "tpl-4",
          kode: "tolak_pinjam_ruang",
          judul: "Tahap 4: Pemberitahuan Penolakan Izin ke Mahasiswa",
          target: "Mahasiswa Pemohon",
          trigger: "Otomatis terkirim ke WhatsApp Mahasiswa apabila permohonan ditolak oleh Dosen Pembimbing.",
          pesan: row.template_tolak_mahasiswa,
          template: row.template_tolak_mahasiswa,
          aktif: true,
        },
        {
          id: "tpl-5",
          kode: "finish_pinjam_ruang",
          judul: "Tahap 5: Laporan Selesai Akses & Kunci ke WAG Satpam & Mahasiswa",
          target: "Mahasiswa & WAG Satpam",
          trigger: "Otomatis terkirim saat petugas Satpam menyelesaikan check-out dan kunci disimpan di pos jaga.",
          pesan: row.template_pengingat_selesai,
          template: row.template_pengingat_selesai,
          aktif: true,
        },
      ];
    }

    // Cek apakah ada footer portals kustom dalam format JSON
    let footerPortals = [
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
    ];

    if (row.footer_portals_json) {
      try {
        const parsed = JSON.parse(row.footer_portals_json);
        if (Array.isArray(parsed) && parsed.length > 0) {
          footerPortals = parsed;
        }
      } catch (e) {
        console.error("Gagal parse footer_portals_json:", e);
      }
    }

    return NextResponse.json({
      success: true,
      database: "MySQL Local unsmadiun_id_03 (Port 3307)",
      settings: {
        namaPortal: row.nama_portal,
        subjudulPortal: row.subjudul_portal || "Universitas Sebelas Maret (UNS) Kampus Caruban Madiun",
        deskripsiSistem: row.deskripsi_sistem || "Sistem Terpadu Izin Akses Laboratorium, Ruang Kuliah & Fasilitas Kampus",
        heroTagline: row.hero_tagline || "IzinLab UNS • Sistem Perizinan Akses Lab & Ruangan",
        heroTitle: row.hero_title || "Izin Riset, Lab & Fasilitas Mandiri Mahasiswa",
        heroDescription: row.hero_description || "Portal resmi mahasiswa Kampus Caruban Madiun untuk perizinan penggunaan laboratorium praktikum, riset TA, dan kegiatan HIMA di luar jam kuliah dengan verifikasi dosen dan notifikasi otomatis ke WAG Satpam.",
        logoUrl: row.logo_url || "/images/izinlab_logo_i.png",
        logoInstitusiUrl: row.logo_institusi_url || "/images/logo_uns_transparent.png",
        heroBannerImage: row.hero_banner_image || "/images/hero_slide3.jpg",
        statLabCount: row.stat_lab_count || "15 Lab & Riset",
        statLabSub: row.stat_lab_sub || "Gedung Biru & Oranye",
        statClashText: row.stat_clash_text || "Zero Clash",
        statClashSub: row.stat_clash_sub || "100% Bebas Bentrok",
        statSatpamText: row.stat_satpam_text || "WAG Satpam",
        statSatpamSub: row.stat_satpam_sub || "Auto Notif Disetujui",
        footerAlamat: row.footer_alamat || "Jl. Imam Bonjol No. 34, Sumbersari, Kec. Mejayan (Caruban), Kabupaten Madiun, Jawa Timur 63153",
        footerJamOps: row.footer_jam_ops || "Senin – Jumat (07.30 – 16.30 WIB)",
        footerEmail: row.footer_email || "kampusmadiun@unit.uns.ac.id",
        footerPhone: row.footer_phone || "+62 897-1194-648",
        mapsUrl: row.maps_url || "https://maps.google.com/?q=UNS+Kampus+Caruban+Madiun",
        copyrightText: row.copyright_text || "© 2026 Universitas Sebelas Maret (UNS) Kampus Madiun. Hak Cipta Dilindungi.",
        footerPortals,
        waGatewayServer: row.wa_gateway_server || "https://smg.wablas.com",
        waGatewayToken: row.wa_gateway_token || "MBJ6HeYdeuKbVwqJe2aAweZm3WVdTpjhh3xu6fnKN0qnYB3M0wA9URU",
        waApiSecretKey: row.wa_api_secret_key || "9ScrDrmZ",
        waDeviceId: row.wa_device_id || "MLNHYR",
        waSenderNumber: row.wa_sender_number || "628971194648",
        nomorAdminSarpras: row.nomor_admin_sarpras,
        nomorPosSatpam: row.nomor_pos_satpam,
        waGroupSatpamId: row.wa_group_satpam_id || "120363401334355735@g.us",
        waGroupSatpamName: row.wa_group_satpam_name || "SECURITY VOKASI MADIUN",
        waGroupSatpamSapaan: row.wa_group_satpam_sapaan || "Petugas Keamanan & Satpam Kampus Madiun",
        waGroupSatpamWajibKirim: Boolean(row.wa_group_satpam_wajib_kirim ?? 1),
        waEmergencyPhones: row.wa_emergency_phones || "081234567890, 082245891102",
        waGroups: (() => {
          if (row.wa_groups_json) {
            try {
              const parsed = JSON.parse(row.wa_groups_json);
              if (Array.isArray(parsed) && parsed.length > 0) return parsed;
            } catch {}
          }
          return [
            {
              id: "grp-satpam",
              name: row.wa_group_satpam_name || "SECURITY VOKASI MADIUN",
              groupId: row.wa_group_satpam_id || "120363401334355735@g.us",
              sapaan: row.wa_group_satpam_sapaan || "Petugas Keamanan & Satpam Kampus Madiun",
              aktif: true,
            },
          ];
        })(),
      },
      templates,
      footerPortals,
    });
  } catch (error: any) {
    console.error("Gagal mengambil pengaturan:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil pengaturan: " + error.message },
      { status: 500 }
    );
  }
}

// POST/PUT: Simpan Pengaturan Sistem, Landing Page, & Template Pesan WA ke MySQL
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const db = getDbPool();

    const {
      namaPortal,
      subjudulPortal,
      deskripsiSistem,
      heroTagline,
      heroTitle,
      heroDescription,
      logoUrl,
      logoInstitusiUrl,
      heroBannerImage,
      statLabCount,
      statLabSub,
      statClashText,
      statClashSub,
      statSatpamText,
      statSatpamSub,
      footerAlamat,
      footerJamOps,
      footerEmail,
      footerPhone,
      mapsUrl,
      copyrightText,
      footerPortals,
      waGatewayServer,
      waGatewayToken,
      waApiSecretKey,
      waDeviceId,
      waSenderNumber,
      nomorAdminSarpras,
      nomorPosSatpam,
      waGroupSatpamId,
      waGroupSatpamName,
      waGroupSatpamSapaan,
      waGroupSatpamWajibKirim,
      waEmergencyPhones,
      templates,
      waGroups,
    } = body;

    // Helper untuk mencegah error bind undefined di mysql2
    const clean = (val: any) => (val !== undefined ? val : null);

    let tpl1 = templates?.find((t: any) => t.id === "tpl-1" || t.kode === "submit_pinjam_ruang")?.pesan || templates?.[0]?.pesan || undefined;
    let tpl2 = templates?.find((t: any) => t.id === "tpl-2" || t.kode === "approve_pinjam_ruang")?.pesan || templates?.[1]?.pesan || undefined;
    let tpl3 = templates?.find((t: any) => t.id === "tpl-3" || t.kode === "broadcast_satpam_pass")?.pesan || templates?.[2]?.pesan || undefined;
    let tpl4 = templates?.find((t: any) => t.id === "tpl-4" || t.kode === "tolak_pinjam_ruang")?.pesan || templates?.[3]?.pesan || undefined;
    let tpl5 = templates?.find((t: any) => t.id === "tpl-5" || t.kode === "finish_pinjam_ruang")?.pesan || templates?.[4]?.pesan || undefined;

    const templatesJson = templates && Array.isArray(templates) ? JSON.stringify(templates) : undefined;
    const footerPortalsJson = footerPortals && Array.isArray(footerPortals) ? JSON.stringify(footerPortals) : undefined;
    const waGroupsJson = waGroups && Array.isArray(waGroups) ? JSON.stringify(waGroups) : undefined;

    await db.query(
      `UPDATE pengaturan_sistems 
       SET nama_portal = COALESCE(?, nama_portal),
           subjudul_portal = COALESCE(?, subjudul_portal),
           deskripsi_sistem = COALESCE(?, deskripsi_sistem),
           hero_tagline = COALESCE(?, hero_tagline),
           hero_title = COALESCE(?, hero_title),
           hero_description = COALESCE(?, hero_description),
           logo_url = COALESCE(?, logo_url),
           logo_institusi_url = COALESCE(?, logo_institusi_url),
           hero_banner_image = COALESCE(?, hero_banner_image),
           stat_lab_count = COALESCE(?, stat_lab_count),
           stat_lab_sub = COALESCE(?, stat_lab_sub),
           stat_clash_text = COALESCE(?, stat_clash_text),
           stat_clash_sub = COALESCE(?, stat_clash_sub),
           stat_satpam_text = COALESCE(?, stat_satpam_text),
           stat_satpam_sub = COALESCE(?, stat_satpam_sub),
           footer_alamat = COALESCE(?, footer_alamat),
           footer_jam_ops = COALESCE(?, footer_jam_ops),
           footer_email = COALESCE(?, footer_email),
           footer_phone = COALESCE(?, footer_phone),
           maps_url = COALESCE(?, maps_url),
           copyright_text = COALESCE(?, copyright_text),
           footer_portals_json = COALESCE(?, footer_portals_json),
           wa_gateway_server = COALESCE(?, wa_gateway_server),
           wa_gateway_token = COALESCE(?, wa_gateway_token),
           wa_api_secret_key = COALESCE(?, wa_api_secret_key),
           wa_device_id = COALESCE(?, wa_device_id),
           wa_sender_number = COALESCE(?, wa_sender_number),
           nomor_admin_sarpras = COALESCE(?, nomor_admin_sarpras),
           nomor_pos_satpam = COALESCE(?, nomor_pos_satpam),
           wa_group_satpam_id = COALESCE(?, wa_group_satpam_id),
           wa_group_satpam_name = COALESCE(?, wa_group_satpam_name),
           wa_group_satpam_sapaan = COALESCE(?, wa_group_satpam_sapaan),
           wa_group_satpam_wajib_kirim = COALESCE(?, wa_group_satpam_wajib_kirim),
           wa_emergency_phones = COALESCE(?, wa_emergency_phones),
           template_izin_baru = COALESCE(?, template_izin_baru),
           template_acc_mahasiswa = COALESCE(?, template_acc_mahasiswa),
           template_tolak_mahasiswa = COALESCE(?, template_tolak_mahasiswa),
           template_gatepass_satpam = COALESCE(?, template_gatepass_satpam),
           template_pengingat_selesai = COALESCE(?, template_pengingat_selesai),
           wa_templates_json = COALESCE(?, wa_templates_json),
           wa_groups_json = COALESCE(?, wa_groups_json)
       WHERE id = 1`,
      [
        clean(namaPortal),
        clean(subjudulPortal),
        clean(deskripsiSistem),
        clean(heroTagline),
        clean(heroTitle),
        clean(heroDescription),
        clean(logoUrl),
        clean(logoInstitusiUrl),
        clean(heroBannerImage),
        clean(statLabCount),
        clean(statLabSub),
        clean(statClashText),
        clean(statClashSub),
        clean(statSatpamText),
        clean(statSatpamSub),
        clean(footerAlamat),
        clean(footerJamOps),
        clean(footerEmail),
        clean(footerPhone),
        clean(mapsUrl),
        clean(copyrightText),
        clean(footerPortalsJson),
        clean(waGatewayServer),
        clean(waGatewayToken),
        clean(waApiSecretKey),
        clean(waDeviceId),
        clean(waSenderNumber),
        clean(nomorAdminSarpras),
        clean(nomorPosSatpam),
        clean(waGroupSatpamId),
        clean(waGroupSatpamName),
        clean(waGroupSatpamSapaan),
        clean(typeof waGroupSatpamWajibKirim === "boolean" ? (waGroupSatpamWajibKirim ? 1 : 0) : undefined),
        clean(waEmergencyPhones),
        clean(tpl1),
        clean(tpl2),
        clean(tpl3),
        clean(tpl4),
        clean(tpl5),
        clean(templatesJson),
        clean(waGroupsJson),
      ]
    );

    return NextResponse.json({
      success: true,
      message: "Pengaturan sistem, parameter Landing Page, dan template WhatsApp berhasil disimpan ke database MySQL.",
    });
  } catch (error: any) {
    console.error("Gagal menyimpan pengaturan:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menyimpan pengaturan: " + error.message },
      { status: 500 }
    );
  }
}

