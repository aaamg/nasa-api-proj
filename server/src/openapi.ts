export const openApiSchema = {
  openapi: "3.0.0",
  info: {
    title: "NASA Near Earth Objects API",
    version: "1.0.0",
    description: "API for fetching and sorting NASA Near Earth Objects data",
  },
  servers: [
    {
      url: "http://localhost:8888",
      description: "Development server"
    }
  ],
  paths: {
    "/api/neo": {
      get: {
        summary: "Get Near Earth Objects",
        description: "Fetch and sort NASA Near Earth Objects for a given date range",
        parameters: [
          {
            name: "start_date",
            in: "query",
            required: true,
            schema: { type: "string", format: "date", example: "2024-01-01" },
            description: "Start date in YYYY-MM-DD format"
          },
          {
            name: "end_date", 
            in: "query",
            required: true,
            schema: { type: "string", format: "date", example: "2024-01-01" },
            description: "End date in YYYY-MM-DD format"
          },
          {
            name: "sort_by",
            in: "query",
            required: false,
            schema: { type: "string", enum: ["size", "closeness", "velocity"], default: "closeness" },
            description: "Sort objects by specified field. Defaults to closeness."
          }
        ],
        responses: {
          "200": {
            description: "Successfully retrieved Near Earth Objects",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    count: { type: "integer" },
                    objects: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: { type: "string" },
                          name: { type: "string" },
                          size: { type: "number" },
                          closeness: { type: "number" },
                          velocity: { type: "number" },
                          date: { type: "string" }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};