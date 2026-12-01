import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

// Serve root files under /assets as well so existing HTML references (assets/styles.css, assets/site.js, assets/favicon.svg) resolve cleanly
app.use('/assets', express.static(__dirname));
app.use(express.static(__dirname));

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`TechFixGuide listening on http://${HOST}:${PORT}`);
});
