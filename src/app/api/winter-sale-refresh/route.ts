import { revalidatePath } from "next/cache";

// Daily price refresh for the Winter Sale hub and the homepage strip, called by the cron in
// vercel.json. Both pages also refresh themselves every few hours when they are visited; this
// makes sure it happens at least once a day even on a quiet day.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401 });
  }
  revalidatePath("/winter-sale");
  revalidatePath("/");
  // Ask for both pages so they are rebuilt now, not at the next visit.
  const origin = new URL(request.url).origin;
  const built = await Promise.all(
    ["/winter-sale", "/"].map((p) => fetch(`${origin}${p}`, { cache: "no-store" }).then((r) => r.status, () => 0)),
  );
  return Response.json({ ok: true, refreshedAt: new Date().toISOString(), built });
}
