import Fastify from "fastify";
import { eq } from "drizzle-orm";
import { connect } from "../../packages/database/connection.ts";
import { easternDay, editions } from "../../packages/database/editions.ts";

const testing = process.env.NODE_ENV === "test";
const db = connect(testing);
const api = Fastify();
api.addHook("onClose", async () => db.$client.end());
api.get("/editions/today", async () => {
  const day = easternDay(
    testing ? new Date("2026-12-16T02:00:00Z") : new Date(),
  );
  const [edition] = await db
    .select()
    .from(editions)
    .where(eq(editions.day, day));
  return { day, talks: edition?.talks ?? null };
});
await api.listen({ host: "127.0.0.1", port: testing ? 4141 : 4040 });
