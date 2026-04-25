const request = require("supertest");
const app = require("../app");

test("Debe responder Hola Mundo", async () => {
    const response = await request(app).get("/");
    expect(response.text).toBe("Hola Mundo DevOps 🚀");
});