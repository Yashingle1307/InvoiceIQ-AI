const request = require("supertest");
const app = require("../server");
const mongoose = require("mongoose");

describe("API integration", () => {
  const unique = Date.now();
  const user = {
    name: "Test User",
    email: `test${unique}@example.com`,
    password: "password123",
  };

  let token;

  it("GET /api/health returns ok", async () => {
    const res = await request(app).get("/api/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  it("registers a new user", async () => {
    const res = await request(app).post("/api/auth/register").send(user);
    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
    token = res.body.token;
  });

  it("rejects duplicate registration", async () => {
    const res = await request(app).post("/api/auth/register").send(user);
    expect(res.statusCode).toBe(400);
  });

  it("logs in with valid credentials", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: user.email,
      password: user.password,
    });
    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
    token = res.body.token;
  });

  it("rejects login with missing fields", async () => {
    const res = await request(app).post("/api/auth/login").send({ email: "", password: "" });
    expect(res.statusCode).toBe(400);
  });

  it("creates and lists invoices when authenticated", async () => {
    const createRes = await request(app)
      .post("/api/invoices/")
      .set("Authorization", `Bearer ${token}`)
      .send({
        invoiceNumber: `INV-${unique}`,
        invoiceDate: new Date().toISOString(),
        dueDate: new Date().toISOString(),
        billFrom: { businessName: "Acme", email: user.email },
        billTo: { clientName: "Client Co" },
        items: [{ name: "Service", quantity: 1, unitPrice: 100, taxPercent: 0, total: 100 }],
        subtotal: 100,
        taxTotal: 0,
        total: 100,
      });

    expect(createRes.statusCode).toBe(201);

    const listRes = await request(app)
      .get("/api/invoices/")
      .set("Authorization", `Bearer ${token}`);

    expect(listRes.statusCode).toBe(200);
    expect(Array.isArray(listRes.body)).toBe(true);
    expect(listRes.body.length).toBeGreaterThanOrEqual(1);
  });

  it("rejects unauthenticated invoice access", async () => {
    const res = await request(app).get("/api/invoices/");
    expect(res.statusCode).toBe(401);
  });

  afterAll(async () => {
    await new Promise((r) => setTimeout(r, 50));
    if (mongoose.connection?.readyState) {
      await mongoose.disconnect();
    }
  });
});
