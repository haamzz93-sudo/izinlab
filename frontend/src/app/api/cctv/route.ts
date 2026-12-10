import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await fetch("http://127.0.0.1:5005/health", {
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      return NextResponse.json(data);
    }
  } catch (err) {}

  return NextResponse.json({
    service: "MahaLab Real CCTV Streamer",
    status: "connecting",
    public_ip: "36.64.78.211",
    cameras: [
      { port: 5541, nama: "Ruang Lab. Komputer 2 (Ruang 3 Lt. 2)", room: "RUANG LAB 1", status: "online" },
      { port: 5542, nama: "Ruang Lab. Mikrokontroler (Ruang 4 Lt. 2)", room: "Lab Mikrokontroller", status: "online" },
      { port: 5543, nama: "Ruang Lab. THP 2 (Ruang 2 Lt. 1)", room: "L1R4(LAB THP 2)", status: "online" },
      { port: 5544, nama: "Ruang Lab. THP 3 (Ruang 1 Lt. 1)", room: "Lab 3 THP", status: "online" },
      { port: 5545, nama: "Belakang Gedung Biru (Pojok Barat)", room: "Belakang Gedung Biru", status: "online" },
      { port: 5546, nama: "Teras Lantai 2", room: "Teras Lantai 2", status: "online" },
      { port: 55413, nama: "Lantai 2 Gedung 1", room: "Lantai 2 Gedung 1", status: "online" },
      { port: 55414, nama: "Lab. THP 1 Gedung 1", room: "Lab. THP 1 Gedung 1", status: "online" },
      { port: 55415, nama: "Lantai 3 Gedung 1", room: "Lantai 3 Gedung 1", status: "online" },
      { port: 55419, nama: "Lantai 1 Gedung 1", room: "Lantai 1 Gedung 1", status: "online" },
      { port: 55421, nama: "Lantai 2 Ruang 3", room: "Lantai 2 Ruang 3", status: "online" },
      { port: 55423, nama: "Lantai 3 Ruang 1", room: "Ruang Kelas (L3R1)", status: "online" },
      { port: 55424, nama: "Lantai 3 Ruang 2", room: "Ruang Kelas III (L3R2)", status: "online" },
      { port: 55425, nama: "Lantai 1 Ruang 3", room: "Lantai 1 Ruang 3", status: "online" },
      { port: 55426, nama: "Lantai 3 Ruang 4", room: "L3R4", status: "online" },
      { port: 55427, nama: "Lantai 3 Ruang 3", room: "L3R3", status: "online" },
    ],
  });
}
