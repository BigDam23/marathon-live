import Fastify from "fastify";
import { PositionSchema, type Position } from "@marathon/shared";

export type PositionSink = (p: Position) => Promise<void>;

export function buildApp(sink: PositionSink) {
  const app = Fastify();

  app.get("/health", async () => ({ status: "ok" }));

  app.post("/positions", async (req, reply) => {
    const parsed = PositionSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply
        .code(400)
        .send({ error: "invalid_position", details: parsed.error.issues });
    }
    await sink(parsed.data);
    return reply.code(202).send({ accepted: true });
  });

  return app;
}