commit 9359621997249c65a85ad081d93e2bd33e400e98
Author: alexlojkov-code <alexlojkov@gmail.com>
Date:   Tue Nov 24 17:18:29 2026 +0500

    Каркас проекта cms
    
    Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

diff --git a/.github/workflows/pages.yml b/.github/workflows/pages.yml
new file mode 100644
index 0000000..a74cc2f
--- /dev/null
+++ b/.github/workflows/pages.yml
@@ -0,0 +1,31 @@
+# Демо-версия для согласования: публикует папку public/ на GitHub Pages при каждом push в main.
+name: Deploy demo to GitHub Pages
+
+on:
+  push:
+    branches: [main]
+  workflow_dispatch:
+
+permissions:
+  contents: read
+  pages: write
+  id-token: write
+
+concurrency:
+  group: pages
+  cancel-in-progress: true
+
+jobs:
+  deploy:
+    runs-on: ubuntu-latest
+    environment:
+      name: github-pages
+      url: ${{ steps.deployment.outputs.page_url }}
+    steps:
+      - uses: actions/checkout@v4
+      - uses: actions/configure-pages@v5
+      - uses: actions/upload-pages-artifact@v3
+        with:
+          path: public
+      - id: deployment
+        uses: actions/deploy-pages@v4
diff --git a/.gitignore b/.gitignore
new file mode 100644
index 0000000..e07ce81
--- /dev/null
+++ b/.gitignore
@@ -0,0 +1,5 @@
+.env
+.env.local
+node_modules/
+.vercel/
+.DS_Store
diff --git a/README.md b/README.md
new file mode 100644
index 0000000..87b4631
--- /dev/null
+++ b/README.md
@@ -0,0 +1,17 @@
+# cms
+
+Система управления контентом. Пока — только среда и страница-заглушка в `public/`.
+
+## Запуск локально
+
+```bash
+node server.mjs
+```
+
+Откроется на http://localhost:5420 (порт меняется переменной `PORT`).
+
+## Публикация
+
+- Боевой сайт — Vercel-проект `cms`, связан с GitHub: push в `main` публикует сам.
+- Демо — GitHub Pages (workflow `.github/workflows/pages.yml`), тоже обновляется при push в `main`.
+- Репозиторий: https://github.com/alexlojkov-code/cms
diff --git a/package.json b/package.json
new file mode 100644
index 0000000..548de36
--- /dev/null
+++ b/package.json
@@ -0,0 +1,11 @@
+{
+  "name": "cms",
+  "private": true,
+  "type": "module",
+  "scripts": {
+    "dev": "node server.mjs"
+  },
+  "engines": {
+    "node": ">=20"
+  }
+}
diff --git a/public/index.html b/public/index.html
new file mode 100644
index 0000000..da7e373
--- /dev/null
+++ b/public/index.html
@@ -0,0 +1,21 @@
+<!doctype html>
+<html lang="ru">
+<head>
+  <meta charset="utf-8">
+  <meta name="viewport" content="width=device-width, initial-scale=1">
+  <title>CMS</title>
+  <style>
+    :root { color-scheme: light dark; }
+    body { margin: 0; min-height: 100vh; display: grid; place-items: center; font: 16px/1.5 system-ui, sans-serif; background: Canvas; color: CanvasText; }
+    main { padding: 16px; text-align: center; }
+    h1 { margin: 0 0 4px; font-size: 28px; }
+    p { margin: 0; opacity: .6; }
+  </style>
+</head>
+<body>
+  <main>
+    <h1>CMS</h1>
+    <p>Проект создан. Здесь скоро будет система управления контентом.</p>
+  </main>
+</body>
+</html>
diff --git a/server.mjs b/server.mjs
new file mode 100644
index 0000000..31fd1c0
--- /dev/null
+++ b/server.mjs
@@ -0,0 +1,32 @@
+// Локальный сервер для проверки: раздаёт public/.
+// Запуск: node server.mjs   (порт — PORT или 5420)
+import http from 'node:http';
+import { readFile } from 'node:fs/promises';
+import { extname, join, normalize } from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const root = fileURLToPath(new URL('./public/', import.meta.url));
+
+const TYPES = {
+  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
+  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
+  '.ico': 'image/x-icon', '.json': 'application/json',
+};
+
+const server = http.createServer(async (req, res) => {
+  const url = new URL(req.url, 'http://localhost');
+  const rel = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
+  const file = join(root, rel.endsWith('/') ? rel + 'index.html' : rel);
+  if (!file.startsWith(root)) { res.statusCode = 403; return res.end(); }
+  try {
+    const data = await readFile(file);
+    res.setHeader('Content-Type', TYPES[extname(file)] || 'application/octet-stream');
+    res.end(data);
+  } catch {
+    res.statusCode = 404;
+    res.end('Not found');
+  }
+});
+
+const port = Number(process.env.PORT) || 5420;
+server.listen(port, '127.0.0.1', () => console.log(`portfolio → http://localhost:${port}`));
diff --git a/vercel.json b/vercel.json
new file mode 100644
index 0000000..0385cee
--- /dev/null
+++ b/vercel.json
@@ -0,0 +1,6 @@
+{
+  "$schema": "https://openapi.vercel.sh/vercel.json",
+  "framework": null,
+  "buildCommand": "",
+  "outputDirectory": "public"
+}
