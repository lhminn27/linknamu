import { links } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";

// 링크별 클릭 수 조회: GET /api/stats
export async function GET() {
  let counts: Record<string, number> | null;
  try {
    counts = await getClickCounts();
  } catch (error) {
    console.error("[stats] 클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
  if (!counts) {
    return Response.json(
      { error: "MONGODB_URI가 설정되지 않았습니다." },
      { status: 503 },
    );
  }

  return Response.json(
    links.map((link) => ({
      id: link.id,
      title: link.title,
      clicks: counts[link.id] ?? 0,
    })),
    { headers: { "Cache-Control": "no-store" } },
  );
}
