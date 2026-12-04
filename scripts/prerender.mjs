import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");
  const markup = render();
  const htmlPath = new URL("../dist/index.html", import.meta.url);
  const html = await readFile(htmlPath, "utf8");
  const prerendered = html.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${markup}</div>`);
  if (prerendered === html) throw new Error("Le conteneur #root n’a pas été trouvé dans dist/index.html.");
  await writeFile(htmlPath, prerendered);
  console.log("Pré-rendu React inséré dans dist/index.html.");
} finally {
  await vite.close();
}
