const request = require("supertest");
const app = require("../src/app");

describe("GET /", () => {

    test("returns welcome message", async () => {

        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);

        expect(response.text).toBe(
            "Hello from AWS CI/CD Capstone Project!"
        );

    });

});