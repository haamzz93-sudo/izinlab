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
    ],
  });
}
