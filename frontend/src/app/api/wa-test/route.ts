import { NextResponse } from "next/server";
import { sendWablasRaw, getWablasConfig } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

// POST: Uji Coba Kirim Pesan WhatsApp via Wablas
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { phone, message, targetType, targetName } = body;

    const { config } = await getWablasConfig();

    // Default ke target yang dipilih atau ke nomor pengujian
    const targetPhone = phone || config.groupSatpamId;
    const name = targetName || (targetPhone.includes("@g.us") ? config.groupSatpamName : "Pengguna Uji Coba");
    const role = targetPhone.includes("@g.us") ? "WAG Koordinasi" : "Penerima Test";

    const testMessage =
      message ||
      `*[UJI COBA GATEWAY WHATSAPP - UNS MADIUN]*\n\nHalo ${name},\nPesan ini adalah uji coba sinkronisasi WhatsApp Gateway (Wablas API) untuk sistem perizinan MahaLab PASS UNS Kampus Caruban Madiun.\n\nWaktu Kirim: ${new Date().toLocaleString("id-ID")} WIB\nStatus Gateway: TERHUBUNG & AKTIF.`;

    const result = await sendWablasRaw({
      phone: targetPhone,
      message: testMessage,
      penerimaNama: name,
      role,
      tipeNotif: "uji_coba_wablas",
    });

    return NextResponse.json({
      success: result.success,
      target: targetPhone,
      targetName: name,
      gatewayResponse: result.message,
      detail: result.responseData,
    });
  } catch (error: any) {
    console.error("Gagal melakukan uji coba WA:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengirim uji coba WA: " + error.message },
      { status: 500 }
    );
  }
}
