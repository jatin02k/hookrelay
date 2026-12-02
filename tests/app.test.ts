import { describe, it, expect } from 'vitest'
import app from "../src/app.js";
import request from 'supertest';

describe('API Endpoints', () => { 
    it("GET /health returns 200 OK", async ()=>{
        const res = await request(app).get('/health').expect(200);

        expect(res.status).toBe(200);
    })

    it("GET /unknown returns 404 ", async ()=>{
        const res = await request(app).get('/unknown').expect(404);

        expect(res.status).toBe(404);
    })

    it("GET /test-error returns 500", async ()=>{
        const res = await request(app).get('/test-error').expect(500);

        expect(res.body).toEqual({
            error: {
            message: "Internal Server Error",
            code: "INTERNAL_SERVER_ERROR"
        }
        });
    })
 })