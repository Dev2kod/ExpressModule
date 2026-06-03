/**
 * OpenAPI from Zod — single source of truth.
 *
 * `zod-to-openapi` extends Zod with `.openapi()` and a registry. Generate
 * a spec, mount Swagger UI. No duplicate JSDoc.
 *
 * Run: npx tsx 12_advanced_topics/openapi_zod.ts
 * Open: http://localhost:3000/docs
 */

import express from 'express';
import { z } from 'zod';
import {
  OpenAPIRegistry,
  OpenApiGeneratorV3,
  extendZodWithOpenApi,
} from '@asteasolutions/zod-to-openapi';
import swaggerUi from 'swagger-ui-express';

extendZodWithOpenApi(z);

const registry = new OpenAPIRegistry();

const Book = z
  .object({
    id: z.number().int().openapi({ example: 1 }),
    title: z.string().openapi({ example: 'Dune' }),
    year: z.number().int().openapi({ example: 1965 }),
  })
  .openapi('Book');

const BookIn = z.object({
  title: z.string().min(1),
  year: z.number().int().gte(1450).lte(2100),
});

registry.registerComponent('securitySchemes', 'bearerAuth', {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
});

registry.registerPath({
  method: 'get',
  path: '/books',
  description: 'List books',
  responses: {
    200: { description: 'OK', content: { 'application/json': { schema: z.array(Book) } } },
  },
});

registry.registerPath({
  method: 'post',
  path: '/books',
  description: 'Create a book',
  security: [{ bearerAuth: [] }],
  request: { body: { content: { 'application/json': { schema: BookIn } } } },
  responses: {
    201: { description: 'Created', content: { 'application/json': { schema: Book } } },
  },
});

const document = new OpenApiGeneratorV3(registry.definitions).generateDocument({
  openapi: '3.0.0',
  info: { title: 'Books API', version: '0.1.0' },
});

const app = express();
app.use(express.json());

app.get('/books', (_req, res) => res.json([{ id: 1, title: 'Dune', year: 1965 }]));
app.post('/books', (req, res) => res.status(201).json({ id: 2, ...req.body }));

app.get('/openapi.json', (_req, res) => res.json(document));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(document));

app.listen(3000, () => console.log('http://localhost:3000/docs'));
