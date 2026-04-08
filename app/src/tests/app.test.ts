process.env.NODE_ENV = "test";
process.env.PORT = "3001";
process.env.APP_API_KEY = "test-api-key";

import request from "supertest";
import { createApp } from "../app";

const app = createApp();

describe("OpsBoard API", () => {
  it("returns healthy status", async () => {
    const res = await request(app).get("/health");

    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  it("blocks protected write without API key", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "secure task" });

    expect(res.status).toBe(401);
  });

  it("allows protected write with valid API key", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .set("x-api-key", "test-api-key")
      .send({ title: "secure task" });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe("secure task");
  });
});
