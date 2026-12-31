import fs from 'fs';
import path from 'path';
import express from 'express';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const distDir = path.join(__dirname, 'dist');

// 1. Serve real static files (robots.txt, sitemap.xml, llms.txt, assets, etc.)
app.use(express.static(distDir, { fallthrough: true }));

// 2. Allowlist real client-side routes (adjust to match your app's routes)
const spaRoutes = new Set([
  '/',
  '/about',
  '/services',
  '/products',
  '/projects',
  '/contact',
]);

app.get('*', (req, res, next) => {
  const cleanPath = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
  if (!spaRoutes.has(cleanPath)) {
    return next();
  }
  return res.sendFile(path.join(distDir, 'index.html'));
});

// 3. Return a real 404 for everything else
app.use((_req, res) => {
  const custom404 = path.join(distDir, '404.html');
  res.status(404);
  if (fs.existsSync(custom404)) {
    return res.sendFile(custom404);
  }
  return res.type('text/plain').send('404 Not Found');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
