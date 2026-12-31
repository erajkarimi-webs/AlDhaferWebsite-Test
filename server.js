import fs from 'fs';
import path from 'path';
import express from 'express';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const distDir = path.join(__dirname, 'dist');

const HOMEPAGE_LINK_HEADER = [
  '<https://aldhaferinternational.com/llms.txt>; rel="describedby"; type="text/plain"',
  '<https://aldhaferinternational.com/index.md>; rel="alternate"; type="text/markdown"',
].join(', ');

function wantsMarkdown(req) {
  const accept = String(req.headers.accept || '').toLowerCase();
  return accept.includes('text/markdown');
}

app.get('/', (req, res) => {
  res.setHeader('Link', HOMEPAGE_LINK_HEADER);
  if (wantsMarkdown(req)) {
    const mdPath = path.join(distDir, 'index.md');
    res.type('text/markdown; charset=utf-8');
    if (fs.existsSync(mdPath)) {
      return res.sendFile(mdPath);
    }
    return res.status(200).send('# Al-Dhafer International\n');
  }
  return res.sendFile(path.join(distDir, 'index.html'));
});

app.get('/.well-known/mcp/server-card.json', (_req, res) => {
  const cardPath = path.join(distDir, '.well-known', 'mcp', 'server-card.json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.type('application/json');
  if (fs.existsSync(cardPath)) {
    return res.sendFile(cardPath);
  }
  return res.status(200).json({
    name: 'aldhaferinternational-mcp',
    version: '1.0.0',
    description: 'MCP server card for Al-Dhafer International for Investment & Development LLC.',
    endpoint: 'https://aldhaferinternational.com/mcp',
    capabilities: {
      tools: {},
      resources: {},
      prompts: {},
    },
  });
});

app.use(express.static(distDir, { fallthrough: true }));

const spaRoutes = new Set([
  '/',
  '/about',
  '/products',
  '/tank-calibration',
  '/civil-water',
  '/advisory-trading',
  '/digital-tools',
  '/contact',
]);

app.get('*', (req, res, next) => {
  const cleanPath = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
  if (!spaRoutes.has(cleanPath)) {
    return next();
  }
  return res.sendFile(path.join(distDir, 'index.html'));
});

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
