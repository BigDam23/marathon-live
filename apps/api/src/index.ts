import { buildApp } from "./app";

const queue: unknown[] = []; // temporaire: remplacé par SQS en semaine 2

const app = buildApp(async (p) => {
  queue.push(p);
  console.log("position", p.runnerId, p.lat, p.lon);
});

app.listen({ port: 3000, host: "0.0.0.0" }).then(() => {
  console.log("API sur http://localhost:3000");
});