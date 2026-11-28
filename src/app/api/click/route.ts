import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getDb, type ClickDoc } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const validIds = new Set(links.map((link) => link.id));

/** 링크별 클릭 수 조회: { enabled, counts: { [id]: number } } */
export async function GET() {
  try {
    const db = await getDb();
    if (!db) return NextResponse.json({ enabled: false, counts: {} });

    const docs = await db.collection<ClickDoc>("clicks").find({}).toArray();
    const counts: Record<string, number> = {};
    for (const doc of docs) {
      if (validIds.has(doc._id)) counts[doc._id] = doc.count;
    }
    return NextResponse.json({ enabled: true, counts });
  } catch (error) {
    console.error("[click] 조회 실패", error);
    return NextResponse.json({ enabled: false, counts: {} }, { status: 500 });
  }
}

/** 클릭 1회 기록: body { id } */
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = JSON.parse(await request.text()));
  } catch {
    return NextResponse.json({ error: "잘못된 요청" }, { status: 400 });
  }

  if (typeof id !== "string" || !validIds.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크" }, { status: 400 });
  }

  try {
    const db = await getDb();
    if (!db) return NextResponse.json({ enabled: false });

    const result = await db
      .collection<ClickDoc>("clicks")
      .findOneAndUpdate(
        { _id: id },
        { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
        { upsert: true, returnDocument: "after" },
      );
    return NextResponse.json({ enabled: true, count: result?.count ?? 1 });
  } catch (error) {
    console.error("[click] 기록 실패", error);
    return NextResponse.json({ error: "기록 실패" }, { status: 500 });
  }
}
