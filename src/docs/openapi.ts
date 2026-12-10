import {
  OpenAPIRegistry,
  OpenApiGeneratorV31,
  extendZodWithOpenApi,
} from "@asteasolutions/zod-to-openapi";

import { z } from "zod";
import { createEndpointSchema } from "../modules/endpoints/endpoint.schema.js";

extendZodWithOpenApi(z);

export const registry = new OpenAPIRegistry();

// Response schemas
const endpointResponseSchema = z.object({
  message: z.string(),
  endpoint: createEndpointSchema,
});

const validationErrorSchema = z.object({
  error: z.object({
    message: z.string(),
    issues: z.array(
      z.object({
        code: z.string(),
        path: z.array(z.union([z.string(), z.number()])),
        message: z.string(),
      }),
    ),
  }),
});

// Root route
registry.registerPath({
  method: "get",
  path: "/",
  tags: ["General"],
  summary: "API welcome message",
  responses: {
    200: {
      description: "Welcome to HookRelay",
      content: {
        "application/json": {
          schema: z.object({
            message: z.string(),
          }),
        },
      },
    },
  },
});

// Health route
registry.registerPath({
  method: "get",
  path: "/health",
  tags: ["General"],
  summary: "Check API health",
  responses: {
    200: {
      description: "API is healthy",
      content: {
        "application/json": {
          schema: z.object({
            status: z.string(),
          }),
        },
      },
    },
  },
});

// Create endpoint route
registry.registerPath({
  method: "post",
  path: "/endpoints",
  tags: ["Endpoints"],
  summary: "Create a new webhook destination endpoint",

  request: {
    body: {
      required: true,
      content: {
        "application/json": {
          schema: createEndpointSchema,
        },
      },
    },
  },

  responses: {
    201: {
      description: "Endpoint created successfully",
      content: {
        "application/json": {
          schema: endpointResponseSchema,
        },
      },
    },
    400: {
      description: "Invalid request payload",
      content: {
        "application/json": {
          schema: validationErrorSchema,
        },
      },
    },
  },
});

// Generate OpenAPI document
export function generateOpenApiDoc() {
  const generator = new OpenApiGeneratorV31(registry.definitions);

  return generator.generateDocument({
    openapi: "3.1.0",
    info: {
      title: "HookRelay API",
      version: "1.0.0",
      description: "Reliable webhook ingestion and delivery service",
    },
  });
}
