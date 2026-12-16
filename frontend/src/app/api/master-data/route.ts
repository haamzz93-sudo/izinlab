import { NextResponse } from "next/server";
import { getDbPool, initDatabase } from "@/lib/db";
import { RowDataPacket } from "mysql2";

export const dynamic = "force-dynamic";

// GET: Ambil 15 Ruangan, Regulasi Jam & Dosen Verifikator Nyata dari MySQL
export async function GET() {
  try {
    await initDatabase();
    const db = getDbPool();

    const [ruangans] = await db.query<RowDataPacket[]>(
      `SELECT id, nama, gedung, kategori, kursi, meja, fasilitas, verifikator_default, status 
       FROM ruangans 
       ORDER BY id ASC`
    );

    const [regulasi] = await db.query<RowDataPacket[]>(
      `SELECT id, hari_jenis, nama_sesi, jam_mulai, jam_selesai, keterangan, status 
       FROM regulasi_akses 
       ORDER BY id ASC`
    );

    // Ambil seluruh Dosen (dosen_pembimbing, pembina_hima, dosen_pengajar, dosen, koordinator)
    const [userRows] = await db.query<RowDataPacket[]>(
      `SELECT id, name, username, email, nip, role, no_wa, tipe_user
       FROM users 
       WHERE role IN ('dosen_pembimbing', 'pembina_hima', 'dosen_pengajar', 'dosen', 'koordinator')
          OR tipe_user = 'dosen'
          OR (nip IS NOT NULL AND nip != '' AND role NOT IN ('admin', 'superadmin', 'super_admin', 'satpam', 'mahasiswa', 'tendik', 'civitas'))
       ORDER BY 
          CASE WHEN role = 'dosen_pembimbing' THEN 1 WHEN role = 'pembina_hima' THEN 2 ELSE 3 END,
          name ASC`
    );

    const seenNipOrName = new Set<string>();
    const activeVerifikatorList: any[] = [];

    for (const u of userRows) {
      const nameKey = (u.name || u.username || "").toLowerCase().trim();
      const nipKey = u.nip ? String(u.nip).trim() : "";
      if (!seenNipOrName.has(nameKey) && (!nipKey || !seenNipOrName.has(nipKey))) {
        seenNipOrName.add(nameKey);
        if (nipKey) seenNipOrName.add(nipKey);
        activeVerifikatorList.push({
          id: u.id,
          nip: u.nip || `DOSEN-${u.id}`,
          nama: (u.name || u.username).replace(/^Dr\.\s+(?=Darmawan)/i, ""),
          jabatan:
            u.role === "pembina_hima"
              ? "Dosen Pembina HIMA & Ormawa"
              : u.role === "dosen_pembimbing"
              ? "Dosen Pembimbing TA & Riset Kalab"
              : "Dosen Pengajar / Verifikator",
          role: u.role || "dosen_pembimbing",
          email: u.email,
          noWa: u.no_wa || "081234567890",
          status: "aktif",
        });
      }
    }

    const [prodiRows] = await db.query<RowDataPacket[]>(
      `SELECT id, nama_program_studi 
       FROM program_studis 
       ORDER BY id ASC`
    );

    const CCTV_MAP: Record<string, any> = {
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

    // Format fasilitas JSON string jika bertipe string & sematkan konfigurasi CCTV
    const formattedRuangans: any[] = ruangans.map((r) => {
      const cleanName = (r.nama || "").toLowerCase().trim();
      const cctvConfig = CCTV_MAP[cleanName] || {
        ada: false,
        lokasiDetail: `${r.gedung || "Kampus Madiun"} (Dalam Antrean Sarpras)`,
      };
      return {
        ...r,
        fasilitas: typeof r.fasilitas === "string" ? JSON.parse(r.fasilitas) : r.fasilitas,
        cctv: cctvConfig,
      };
    });

    // Pastikan Teras Lantai 2 dan Belakang Gedung Biru selalu ada di daftar fasilitas resmi
    let nextSyntheticId = formattedRuangans.reduce((max, r) => Math.max(max, Number(r.id) || 0), 0) + 1;
    const hasTeras = formattedRuangans.some((r) => (r.nama || "").toLowerCase().trim() === "teras lantai 2");
    if (!hasTeras) {
      formattedRuangans.push({
        id: nextSyntheticId++,
        nama: "Teras Lantai 2",
        gedung: "GEDUNG BIRU",
        kategori: "ruang",
        kursi: 25,
        meja: 15,
        fasilitas: ["Pencahayaan Outdoor", "Koneksi Wi-Fi UNS SSO", "Stopkontak Outdoor", "Kamera CCTV Pengawas"],
        verifikator_default: "Dosen Pembimbing HIMA",
        status: "tersedia",
        cctv: CCTV_MAP["teras lantai 2"],
      });
    }

    const hasBelakang = formattedRuangans.some((r) => (r.nama || "").toLowerCase().trim() === "belakang gedung biru");
    if (!hasBelakang) {
      formattedRuangans.push({
        id: nextSyntheticId++,
        nama: "Belakang Gedung Biru",
        gedung: "GEDUNG BIRU",
        kategori: "ruang",
        kursi: 20,
        meja: 10,
        fasilitas: ["Area Terbuka", "Penerangan Malam", "Kamera CCTV Pengawas 24 Jam", "Area Parkir Riset"],
        verifikator_default: "Dosen Pembimbing HIMA",
        status: "tersedia",
        cctv: CCTV_MAP["belakang gedung biru"],
      });
    }

    const hasL2R1Akuntansi = formattedRuangans.some((r) => (r.nama || "").toLowerCase().trim() === "l2r1 ruang dosen akuntansi");
    if (!hasL2R1Akuntansi) {
      formattedRuangans.push({
        id: nextSyntheticId++,
        nama: "L2R1 Ruang Dosen Akuntansi",
        gedung: "GEDUNG OREN",
        kategori: "ruang",
        kursi: 12,
        meja: 6,
        fasilitas: ["AC", "Meja & Kursi Dosen", "Koneksi Wi-Fi UNS SSO", "Stopkontak"],
        verifikator_default: "Dosen Pembimbing HIMA",
        status: "tersedia",
        cctv: null,
      });
    }

    const hasL2R4Kantor = formattedRuangans.some((r) => (r.nama || "").toLowerCase().trim() === "l2r4 kantor");
    if (!hasL2R4Kantor) {
      formattedRuangans.push({
        id: nextSyntheticId++,
        nama: "L2R4 Kantor",
        gedung: "GEDUNG OREN",
        kategori: "ruang",
        kursi: 10,
        meja: 5,
        fasilitas: ["AC", "Meja & Kursi Kerja", "Koneksi Wi-Fi UNS SSO", "Stopkontak"],
        verifikator_default: "Dosen Pembimbing HIMA",
        status: "tersedia",
        cctv: null,
      });
    }

    const hasL1R1Mushola = formattedRuangans.some((r) => (r.nama || "").toLowerCase().trim() === "l1r1 mushola");
    if (!hasL1R1Mushola) {
      formattedRuangans.push({
        id: nextSyntheticId++,
        nama: "L1R1 Mushola",
        gedung: "GEDUNG OREN",
        kategori: "ruang",
        kursi: 0,
        meja: 0,
        fasilitas: ["Karpet Sholat", "Tempat Wudhu", "AC / Kipas Angin", "Perlengkapan Ibadah"],
        verifikator_default: "Dosen Pembimbing HIMA",
        status: "tersedia",
        cctv: null,
      });
    }

    const hasL1R2Admin = formattedRuangans.some((r) => (r.nama || "").toLowerCase().trim() === "l1r2 ruang administrasi");
    if (!hasL1R2Admin) {
      formattedRuangans.push({
        id: nextSyntheticId++,
        nama: "L1R2 Ruang Administrasi",
        gedung: "GEDUNG OREN",
        kategori: "ruang",
        kursi: 8,
        meja: 4,
        fasilitas: ["AC", "Meja Pelayanan", "Koneksi Wi-Fi UNS SSO", "Stopkontak"],
        verifikator_default: "Dosen Pembimbing HIMA",
        status: "tersedia",
        cctv: null,
      });
    }

    const hasL1R3Perpus = formattedRuangans.some((r) => (r.nama || "").toLowerCase().trim() === "l1r3 perpustakaan");
    if (!hasL1R3Perpus) {
      formattedRuangans.push({
        id: nextSyntheticId++,
        nama: "L1R3 Perpustakaan",
        gedung: "GEDUNG OREN",
        kategori: "ruang",
        kursi: 20,
        meja: 6,
        fasilitas: ["Rak Buku & Referensi", "Meja Baca", "AC", "Koneksi Wi-Fi UNS SSO"],
        verifikator_default: "Dosen Pembimbing HIMA",
        status: "tersedia",
        cctv: null,
      });
    }

    const getRoomSortWeight = (nama: string) => {
      const upper = (nama || "").toUpperCase();
      const match = upper.match(/L\s*(\d+)\s*R\s*(\d+)/);
      if (match) {
        return { floor: Number(match[1]), room: Number(match[2]) };
      }
      if (upper.includes("TERAS LANTAI 2")) return { floor: 0, room: 98 };
      if (upper.includes("LANTAI 3")) return { floor: 3, room: 99 };
      if (upper.includes("LANTAI 2")) return { floor: 2, room: 99 };
      if (upper.includes("LANTAI 1")) return { floor: 1, room: 99 };
      return { floor: 0, room: 99 };
    };

    formattedRuangans.sort((a, b) => {
      const ga = a.gedung === "GEDUNG BIRU" ? 0 : 1;
      const gb = b.gedung === "GEDUNG BIRU" ? 0 : 1;
      if (ga !== gb) return ga - gb;
      const wa = getRoomSortWeight(a.nama);
      const wb = getRoomSortWeight(b.nama);
      if (wb.floor !== wa.floor) return wb.floor - wa.floor;
      if ((wa.floor === 2 || wa.floor === 1) && ga === 0) {
        return wb.room - wa.room;
      }
      if (wa.room !== wb.room) return wa.room - wb.room;
      return (Number(a.id) || 0) - (Number(b.id) || 0);
    });

    return NextResponse.json({
      success: true,
      ruangans: formattedRuangans,
      regulasi,
      verifikators: activeVerifikatorList,
      totalDosen: activeVerifikatorList.length,
      prodi: prodiRows.map((p) => p.nama_program_studi),
    });
  } catch (error: any) {
    console.error("Gagal mengambil master data:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil master data: " + error.message },
      { status: 500 }
    );
  }
}

// POST: Tambah Ruangan Baru ke Database MySQL
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const db = getDbPool();

    const { nama, gedung, kategori, kursi, meja, fasilitas, verifikator_default } = body;

    if (!nama || !gedung) {
      return NextResponse.json(
        { success: false, message: "Nama ruangan dan gedung wajib diisi." },
        { status: 400 }
      );
    }

    const fasJson = JSON.stringify(Array.isArray(fasilitas) ? fasilitas : ["Proyektor", "Papan Tulis"]);

    const [result] = await db.query(
      `INSERT INTO ruangans (nama, gedung, kategori, kursi, meja, fasilitas, verifikator_default, status, created_at, updated_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, 'tersedia', NOW(), NOW())`,
      [nama, gedung, kategori || "lab", kursi || 30, meja || 15, fasJson, verifikator_default || "Dosen Pembimbing TA"]
    );

    const getRoomSortWeight = (nama: string) => {
      const upper = (nama || "").toUpperCase();
      const match = upper.match(/L\s*(\d+)\s*R\s*(\d+)/);
      if (match) {
        return { floor: Number(match[1]), room: Number(match[2]) };
      }
      if (upper.includes("TERAS LANTAI 2")) return { floor: 0, room: 98 };
      if (upper.includes("LANTAI 3")) return { floor: 3, room: 99 };
      if (upper.includes("LANTAI 2")) return { floor: 2, room: 99 };
      if (upper.includes("LANTAI 1")) return { floor: 1, room: 99 };
      return { floor: 0, room: 99 };
    };

    formattedRuangans.sort((a, b) => {
      const ga = a.gedung === "GEDUNG BIRU" ? 0 : 1;
      const gb = b.gedung === "GEDUNG BIRU" ? 0 : 1;
      if (ga !== gb) return ga - gb;
      const wa = getRoomSortWeight(a.nama);
      const wb = getRoomSortWeight(b.nama);
      if (wb.floor !== wa.floor) return wb.floor - wa.floor;
      if ((wa.floor === 2 || wa.floor === 1) && ga === 0) {
        return wb.room - wa.room;
      }
      if (wa.room !== wb.room) return wa.room - wb.room;
      return (Number(a.id) || 0) - (Number(b.id) || 0);
    });

    return NextResponse.json({
      success: true,
      message: `Ruangan ${nama} (${gedung}) berhasil ditambahkan ke database MySQL.`,
      id: (result as any).insertId,
    });
  } catch (error: any) {
    console.error("Gagal menambah ruangan:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menambah ruangan: " + error.message },
      { status: 500 }
    );
  }
}

// PUT: Update Data Fasilitas Ruangan di Database MySQL
export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const db = getDbPool();
    const { id, nama, gedung, kategori, kursi, meja, fasilitas, verifikator_default } = body;

    if (!id || !nama || !gedung) {
      return NextResponse.json(
        { success: false, message: "ID, nama ruangan, dan gedung wajib diisi." },
        { status: 400 }
      );
    }

    const fasJson = JSON.stringify(Array.isArray(fasilitas) ? fasilitas : ["Proyektor", "Papan Tulis"]);

    await db.query(
      `UPDATE ruangans 
       SET nama = ?, gedung = ?, kategori = ?, kursi = ?, meja = ?, fasilitas = ?, verifikator_default = ?, updated_at = NOW() 
       WHERE id = ?`,
      [nama, gedung, kategori || "ruang", kursi || 30, meja || 15, fasJson, verifikator_default || "Dosen Pembimbing HIMA", id]
    );

    const getRoomSortWeight = (nama: string) => {
      const upper = (nama || "").toUpperCase();
      const match = upper.match(/L\s*(\d+)\s*R\s*(\d+)/);
      if (match) {
        return { floor: Number(match[1]), room: Number(match[2]) };
      }
      if (upper.includes("TERAS LANTAI 2")) return { floor: 0, room: 98 };
      if (upper.includes("LANTAI 3")) return { floor: 3, room: 99 };
      if (upper.includes("LANTAI 2")) return { floor: 2, room: 99 };
      if (upper.includes("LANTAI 1")) return { floor: 1, room: 99 };
      return { floor: 0, room: 99 };
    };

    formattedRuangans.sort((a, b) => {
      const ga = a.gedung === "GEDUNG BIRU" ? 0 : 1;
      const gb = b.gedung === "GEDUNG BIRU" ? 0 : 1;
      if (ga !== gb) return ga - gb;
      const wa = getRoomSortWeight(a.nama);
      const wb = getRoomSortWeight(b.nama);
      if (wb.floor !== wa.floor) return wb.floor - wa.floor;
      if ((wa.floor === 2 || wa.floor === 1) && ga === 0) {
        return wb.room - wa.room;
      }
      if (wa.room !== wb.room) return wa.room - wb.room;
      return (Number(a.id) || 0) - (Number(b.id) || 0);
    });

    return NextResponse.json({
      success: true,
      message: `Perubahan fasilitas ruangan ${nama} berhasil disimpan ke database.`,
    });
  } catch (error: any) {
    console.error("Gagal memperbarui ruangan:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memperbarui ruangan: " + error.message },
      { status: 500 }
    );
  }
}

// DELETE: Hapus Fasilitas Ruangan dari Database MySQL
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      const getRoomSortWeight = (nama: string) => {
      const upper = (nama || "").toUpperCase();
      const match = upper.match(/L\s*(\d+)\s*R\s*(\d+)/);
      if (match) {
        return { floor: Number(match[1]), room: Number(match[2]) };
      }
      if (upper.includes("TERAS LANTAI 2")) return { floor: 0, room: 98 };
      if (upper.includes("LANTAI 3")) return { floor: 3, room: 99 };
      if (upper.includes("LANTAI 2")) return { floor: 2, room: 99 };
      if (upper.includes("LANTAI 1")) return { floor: 1, room: 99 };
      return { floor: 0, room: 99 };
    };

    formattedRuangans.sort((a, b) => {
      const ga = a.gedung === "GEDUNG BIRU" ? 0 : 1;
      const gb = b.gedung === "GEDUNG BIRU" ? 0 : 1;
      if (ga !== gb) return ga - gb;
      const wa = getRoomSortWeight(a.nama);
      const wb = getRoomSortWeight(b.nama);
      if (wb.floor !== wa.floor) return wb.floor - wa.floor;
      if ((wa.floor === 2 || wa.floor === 1) && ga === 0) {
        return wb.room - wa.room;
      }
      if (wa.room !== wb.room) return wa.room - wb.room;
      return (Number(a.id) || 0) - (Number(b.id) || 0);
    });

    return NextResponse.json({ success: false, message: "ID ruangan diperlukan." }, { status: 400 });
    }

    const db = getDbPool();
    await db.query(`DELETE FROM ruangans WHERE id = ?`, [id]);

    const getRoomSortWeight = (nama: string) => {
      const upper = (nama || "").toUpperCase();
      const match = upper.match(/L\s*(\d+)\s*R\s*(\d+)/);
      if (match) {
        return { floor: Number(match[1]), room: Number(match[2]) };
      }
      if (upper.includes("TERAS LANTAI 2")) return { floor: 0, room: 98 };
      if (upper.includes("LANTAI 3")) return { floor: 3, room: 99 };
      if (upper.includes("LANTAI 2")) return { floor: 2, room: 99 };
      if (upper.includes("LANTAI 1")) return { floor: 1, room: 99 };
      return { floor: 0, room: 99 };
    };

    formattedRuangans.sort((a, b) => {
      const ga = a.gedung === "GEDUNG BIRU" ? 0 : 1;
      const gb = b.gedung === "GEDUNG BIRU" ? 0 : 1;
      if (ga !== gb) return ga - gb;
      const wa = getRoomSortWeight(a.nama);
      const wb = getRoomSortWeight(b.nama);
      if (wb.floor !== wa.floor) return wb.floor - wa.floor;
      if ((wa.floor === 2 || wa.floor === 1) && ga === 0) {
        return wb.room - wa.room;
      }
      if (wa.room !== wb.room) return wa.room - wb.room;
      return (Number(a.id) || 0) - (Number(b.id) || 0);
    });

    return NextResponse.json({
      success: true,
      message: "Ruangan berhasil dihapus dari database.",
    });
  } catch (error: any) {
    console.error("Gagal menghapus ruangan:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menghapus ruangan: " + error.message },
      { status: 500 }
    );
  }
}
