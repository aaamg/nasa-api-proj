import { Router } from 'express';
import { openApiSchema } from '../openapi';

const router = Router();

router.get('/openapi.json', (_req, res) => {
  res.json(openApiSchema);
});

router.get('/docs', (_req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head><title>NASA API Docs</title></head>
      <body style="font-family: sans-serif;">
        <h1>🌌 NASA Near Earth Objects API</h1>
        <p>OpenAPI Schema: <a href="/api/openapi.json">/api/openapi.json</a></p>
        <p>View in <a href="https://editor.swagger.io/" target="_blank">Swagger Editor</a> for a nice UI.</p>
      </body>
    </html>
  `);
});

export default router;