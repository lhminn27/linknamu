import { getDb } from "./mongodb";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

const COLLECTION = "clicks";

/** 링크 클릭 수를 1 올립니다. DB 오류가 나도 이동은 막지 않도록 예외를 삼킵니다. */
export async function incrementClick(linkId: string): Promise<void> {
  try {
    const db = await getDb();
    if (!db) return;
    await db
      .collection<ClickDoc>(COLLECTION)
      .updateOne(
        { _id: linkId },
        { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
        { upsert: true },
      );
  } catch (error) {
    console.error("[clicks] 클릭 수 저장 실패:", error);
  }
}

/** 링크별 클릭 수를 { linkId: count } 형태로 반환합니다. */
export async function getClickCounts(): Promise<Record<string, number> | null> {
  const db = await getDb();
  if (!db) return null;
  const docs = await db.collection<ClickDoc>(COLLECTION).find().toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}
