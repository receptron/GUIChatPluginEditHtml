import { test } from "node:test";
import assert from "node:assert";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";

const ROOT = fileURLToPath(new URL("..", import.meta.url));

const renderView = async (html: string): Promise<string> => {
  const server = await createServer({
    root: ROOT,
    logLevel: "error",
    appType: "custom",
    server: { middlewareMode: true, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const { default: View } = await server.ssrLoadModule("/src/vue/View.vue");
    return await renderToString(createSSRApp(View, { selectedResult: { data: { html } } }));
  } finally {
    await server.close();
  }
};

test("the page runs scripts but does not share the application's origin", async () => {
  const rendered = await renderView("<p>page</p>");
  const permissions = /<iframe[^>]*\ssandbox="([^"]*)"/.exec(rendered)?.[1]?.split(" ");
  assert.deepStrictEqual(permissions, ["allow-scripts"]);
});
