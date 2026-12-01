import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cam = searchParams.get("cam") || "5542";

  // 1. Try to fetch live snapshot from the streamer service
  try {
    const res = await fetch(`http://127.0.0.1:5005/snapshot?cam=${encodeURIComponent(cam)}`, {
      cache: "no-store",
      headers: { Accept: "image/jpeg" },
    });

    if (res.ok) {
      const buffer = await res.arrayBuffer();
      return new Response(buffer, {
        headers: {
          "Content-Type": "image/jpeg",
          "Cache-Control": "no-cache, no-store, must-revalidate",
          "Pragma": "no-cache",
          "Expires": "0",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }
  } catch (e) {
    // Streamer might be starting or not on port 5005
  }

  // 2. Fallback to latest saved snapshot on disk
  const publicDir = path.join(process.cwd(), "public", "cctv");
  const camFile = path.join(publicDir, `cam_${cam}.jpg`);

  if (fs.existsSync(camFile)) {
    try {
      const fileBuffer = fs.readFileSync(camFile);
      return new Response(fileBuffer, {
        headers: {
          "Content-Type": "image/jpeg",
          "Cache-Control": "no-cache, max-age=1",
          "Access-Control-Allow-Origin": "*",
        },
      });
    } catch (err) {}
  }

  // 3. Fallback placeholder if camera is connecting
  return new NextResponse("Kamera CCTV Sedang Menghubungkan Stream...", {
    status: 503,
    headers: { "Retry-After": "2" },
  });
}
