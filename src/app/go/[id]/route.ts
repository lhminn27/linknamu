import { findLink } from "@/data/profile";
import { incrementClick } from "@/lib/clicks";

// 링크 카드는 /go/[id] 로 연결됩니다. 클릭 수를 기록한 뒤 실제 URL로 이동시킵니다.
export async function GET(_req: Request, ctx: RouteContext<"/go/[id]">) {
  const { id } = await ctx.params;
  const link = findLink(id);
  if (!link) {
    return new Response("링크를 찾을 수 없습니다.", { status: 404 });
  }

  await incrementClick(link.id);

  return new Response(null, {
    status: 302,
    headers: { Location: link.url, "Cache-Control": "no-store" },
  });
}
