import { NextRequest, NextResponse } from "next/server";
import { getDbPool } from "@/lib/db";
import {
  buildReaderKey,
  buildVisibilityWhereClause,
  createNotification,
  ensureNotificationsSchema,
  NotificationUserContext,
  queryUserNotifications,
} from "@/lib/notifications";

export const dynamic = "force-dynamic";

function parseSessionCookie(req: NextRequest): Partial<NotificationUserContext> {
  try {
    const raw = req.cookies.get("mahalab_session")?.value;
    if (!raw) return {};
    const parsed = JSON.parse(decodeURIComponent(raw));
    return {
      role: parsed.role || "",
      email: parsed.email || "",
      nim: parsed.nim || "",
      nip: parsed.nip || "",
      name: parsed.name || parsed.nama || "",
    };
  } catch {
    return {};
  }
}

function resolveUserContext(
  req: NextRequest,
  bodyUser?: Partial<NotificationUserContext>
): NotificationUserContext {
  const cookieCtx = parseSessionCookie(req);
  const sp = req.nextUrl.searchParams;

  return {
    role: bodyUser?.role || sp.get("role") || cookieCtx.role || "",
    email: bodyUser?.email || sp.get("email") || cookieCtx.email || "",
    nim: bodyUser?.nim || sp.get("nim") || cookieCtx.nim || "",
    nip: bodyUser?.nip || sp.get("nip") || cookieCtx.nip || "",
    name: bodyUser?.name || sp.get("name") || cookieCtx.name || "",
  };
}

export async function GET(req: NextRequest) {
  try {
    const ctx = resolveUserContext(req);
    const payload = await queryUserNotifications(ctx);
    return NextResponse.json(payload);
  } catch (error) {
    console.error("GET /api/notifications error:", error);
    return NextResponse.json(
      { error: "Gagal memuat notifikasi" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const title = String(body.title ?? "").trim();
    const description = String(body.description ?? body.desc ?? "").trim();
    const timeLabel = String(body.time_label ?? body.time ?? "Baru saja").trim();
    const type = ["success", "info", "warning"].includes(body.type)
      ? body.type
      : "info";

    if (!title || !description) {
      return NextResponse.json(
        { error: "title dan description wajib diisi" },
        { status: 400 }
      );
    }

    const ctx = resolveUserContext(req, body.user);

    await createNotification({
      title,
      description,
      timeLabel,
      type,
      targetRole: body.targetRole ?? "admin",
      targetNim: body.targetNim ?? ctx.nim,
      targetEmail: body.targetEmail ?? ctx.email,
      targetName: body.targetName ?? ctx.name,
    });

    const payload = await queryUserNotifications(ctx);
    return NextResponse.json(payload, { status: 201 });
  } catch (error) {
    console.error("POST /api/notifications error:", error);
    return NextResponse.json(
      { error: "Gagal menambah notifikasi" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    await ensureNotificationsSchema();
    const body = await req.json();
    const ctx = resolveUserContext(req, body.user);
    const readerKey = buildReaderKey(ctx);
    const db = getDbPool();

    if (body.markAll) {
      const { whereSql, params } = buildVisibilityWhereClause(ctx);
      await db.query(
        `INSERT IGNORE INTO notification_reads (notification_id, reader_key)
         SELECT n.id, ?
         FROM notifications n
         WHERE ${whereSql}`,
        [readerKey, ...params]
      );
    } else if (body.id) {
      await db.query(
        "INSERT IGNORE INTO notification_reads (notification_id, reader_key) VALUES (?, ?)",
        [Number(body.id), readerKey]
      );
    } else {
      return NextResponse.json(
        { error: "id atau markAll wajib diisi" },
        { status: 400 }
      );
    }

    const payload = await queryUserNotifications(ctx);
    return NextResponse.json(payload);
  } catch (error) {
    console.error("PATCH /api/notifications error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui status notifikasi" },
      { status: 500 }
    );
  }
}
