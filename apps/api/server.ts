import Fastify from "fastify";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { randomUUID } from "node:crypto";
import { connect } from "../../packages/database/connection.ts";
import {
  easternDay,
  editions,
  testEditions,
} from "../../packages/database/editions.ts";
import { today } from "../../packages/edition.ts";

const testing = process.env.NODE_ENV === "test";
const db = connect(testing);
const table = testing ? testEditions : editions;
const api = Fastify({ logger: true, genReqId: () => randomUUID() });
api.addHook("onRequest", async (request, reply) => {
  reply.header("x-request-id", request.id);
});
api.addHook("onClose", async () => db.$client.end());
api.get("/openapi.json", async () => ({
  openapi: "3.1.0",
  info: { title: "Dataquor AI Radar", version: "1.0.0" },
  paths: {
    "/editions/today": {
      get: {
        responses: {
          "200": {
            description:
              "Eastern editorial day. Null means pending and an empty array means published with no talks.",
            content: { "application/json": { schema: z.toJSONSchema(today) } },
          },
        },
      },
    },
  },
}));
api.get("/editions/today", async () => {
  const day = easternDay(
    new Date(
      testing && process.env.RADAR_TEST_TIME
        ? process.env.RADAR_TEST_TIME
        : Date.now(),
    ),
  );
  const [edition] = await db.select().from(table).where(eq(table.day, day));
  return today.parse({ day, talks: edition?.talks ?? null });
});
await api.listen({ host: "127.0.0.1", port: testing ? 4141 : 4040 });
