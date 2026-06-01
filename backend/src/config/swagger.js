const swaggerJsdoc = require("swagger-jsdoc");

module.exports = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: { title: "Primetrade Task API", version: "1.0.0" },
    servers: [{ url: "http://localhost:5000/api/v1" }],
    components: {
      securitySchemes: { bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" } },
      schemas: {
        TaskInput: {
          type: "object",
          required: ["title"],
          properties: {
            title: { type: "string", example: "Prepare API demo" },
            description: { type: "string", example: "Record task CRUD flow" },
            status: { type: "string", enum: ["todo", "in-progress", "done"] }
          }
        }
      }
    },
    paths: {
      "/auth/register": {
        post: {
          summary: "Register a user",
          requestBody: { required: true, content: { "application/json": { schema: { type: "object", required: ["name", "email", "password"], properties: { name: { type: "string" }, email: { type: "string" }, password: { type: "string" } } } } } },
          responses: { 201: { description: "Registered" }, 409: { description: "Email already exists" } }
        }
      },
      "/auth/login": {
        post: {
          summary: "Log in",
          requestBody: { required: true, content: { "application/json": { schema: { type: "object", required: ["email", "password"], properties: { email: { type: "string" }, password: { type: "string" } } } } } },
          responses: { 200: { description: "Authenticated" }, 401: { description: "Invalid credentials" } }
        }
      },
      "/tasks": {
        get: { summary: "List accessible tasks", security: [{ bearerAuth: [] }], responses: { 200: { description: "Task list" } } },
        post: { summary: "Create a task", security: [{ bearerAuth: [] }], requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/TaskInput" } } } }, responses: { 201: { description: "Created" } } }
      },
      "/tasks/{id}": {
        parameters: [{ in: "path", name: "id", required: true, schema: { type: "string" } }],
        get: { summary: "Get one task", security: [{ bearerAuth: [] }], responses: { 200: { description: "Task" } } },
        patch: { summary: "Update a task", security: [{ bearerAuth: [] }], requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/TaskInput" } } } }, responses: { 200: { description: "Updated" } } },
        delete: { summary: "Delete a task", security: [{ bearerAuth: [] }], responses: { 200: { description: "Deleted" } } }
      },
      "/users": {
        get: { summary: "List users (admin only)", security: [{ bearerAuth: [] }], responses: { 200: { description: "User list" }, 403: { description: "Forbidden" } } }
      }
    }
  },
  apis: []
});
