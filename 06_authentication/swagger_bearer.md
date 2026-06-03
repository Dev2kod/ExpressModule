# Bearer auth in OpenAPI

In chapter 12 you'll generate `/docs` with `zod-to-openapi`. To make Swagger UI's "Authorize" button work for your protected routes, declare a Bearer scheme.

```ts
import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
const registry = new OpenAPIRegistry();

registry.registerComponent('securitySchemes', 'bearerAuth', {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
});

// Then on each protected route:
registry.registerPath({
  method: 'get',
  path: '/me',
  security: [{ bearerAuth: [] }],
  responses: { 200: { description: 'OK' } },
});
```

In Swagger UI, "Authorize" prompts for a token, then sends `Authorization: Bearer <token>` on every "Try it out".

## What the spec looks like

The generator produces something like:

```json
{
  "components": {
    "securitySchemes": {
      "bearerAuth": {
        "type": "http",
        "scheme": "bearer",
        "bearerFormat": "JWT"
      }
    }
  }
}
```

That's the standard OpenAPI 3 way. Any decent API client (Insomnia, Bruno, codegen tools) will recognize it.
