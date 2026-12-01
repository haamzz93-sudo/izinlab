export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cam = searchParams.get("cam") || "5542";

  try {
    const streamerRes = await fetch(`http://127.0.0.1:5005/stream?cam=${encodeURIComponent(cam)}`, {
      cache: "no-store",
    });

    if (streamerRes.ok && streamerRes.body) {
      return new Response(streamerRes.body, {
        headers: {
          "Content-Type": "multipart/x-mixed-replace; boundary=frame",
          "Cache-Control": "no-cache, no-store, must-revalidate",
          "Pragma": "no-cache",
          "Expires": "0",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }
  } catch (err) {
    // If streamer service is offline, redirect to snapshot endpoint which has disk cache fallback
  }

  return Response.redirect(new URL(`/api/cctv/snapshot?cam=${encodeURIComponent(cam)}`, request.url));
}
