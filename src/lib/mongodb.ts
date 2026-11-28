import { MongoClient, type Db } from "mongodb";

// 개발 중 핫 리로드 때마다 연결이 새로 생기지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

/**
 * MongoDB 연결을 돌려줍니다.
 * MONGODB_URI가 없으면 null을 돌려주며, 이때 클릭 수 집계만 꺼지고 페이지는 정상 동작합니다.
 */
export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }

  const client = await globalForMongo._mongoClientPromise;
  return client.db(process.env.MONGODB_DB || "linknamu");
}

export type ClickDoc = { _id: string; count: number; updatedAt: Date };
