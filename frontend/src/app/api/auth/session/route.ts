import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// GET: Ambil status sesi login dari cookie mahalab_session
export async function GET(request: Request) {
  try {
    const cookieHeader = request.headers.get("cookie") || "";
    const cookies = Object.fromEntries(
      cookieHeader.split(";").map((c) => {
        const [k, ...v] = c.trim().split("=");
        return [k, decodeURIComponent(v.join("="))];
      })
    );

    const sessionRaw = cookies["mahalab_session"];
    if (!sessionRaw) {
      return NextResponse.json(
        { success: false, authenticated: false, message: "Tidak ada sesi aktif." },
        { status: 401 }
      );
    }

    try {
      const user = JSON.parse(sessionRaw);
      return NextResponse.json({
        success: true,
        authenticated: true,
        user,
      });
    } catch {
      return NextResponse.json(
        { success: false, authenticated: false, message: "Format sesi tidak valid." },
        { status: 400 }
      );
    }
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: "Gagal memverifikasi sesi: " + error.message },
      { status: 500 }
    );
  }
}

// DELETE: Hapus cookie sesi saat pengguna logout
export async function DELETE() {
  const response = NextResponse.json({
    success: true,
    message: "Sesi berhasil dihapus (Logout berhasil).",
  });

  response.cookies.set("mahalab_session", "", {
    path: "/",
    maxAge: 0,
    expires: new Date(0),
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return response;
}
