import { NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, message: "Tidak ada file yang dipilih untuk diunggah." },
        { status: 400 }
      );
    }

    // Validasi ekstensi file yang diperbolehkan
    const allowedExtensions = [".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif"];
    const ext = path.extname(file.name).toLowerCase();
    if (!allowedExtensions.includes(ext)) {
      return NextResponse.json(
        {
          success: false,
          message: `Tipe file ${ext} tidak didukung. Harap unggah gambar format PNG, JPG, WebP, atau SVG.`,
        },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Buat folder public/uploads jika belum ada
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });

    // Generate nama file unik & aman
    const rawName = path.basename(file.name, ext).replace(/[^a-zA-Z0-9_-]/g, "_");
    const uniqueFilename = `${Date.now()}_${rawName}${ext}`;
    const destinationPath = path.join(uploadsDir, uniqueFilename);

    await fs.writeFile(destinationPath, buffer);

    const publicUrl = `/uploads/${uniqueFilename}`;

    return NextResponse.json({
      success: true,
      message: "Gambar berhasil diunggah!",
      url: publicUrl,
      filename: uniqueFilename,
    });
  } catch (error: any) {
    console.error("Gagal mengunggah file gambar:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengunggah file: " + (error?.message || "Internal server error"),
      },
      { status: 500 }
    );
  }
}
