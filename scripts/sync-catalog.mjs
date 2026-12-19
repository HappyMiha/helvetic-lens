import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { productDestinations, productNavigationCopy } from "../packages/catalog/index.ts";

const root = fileURLToPath(new URL("../", import.meta.url));
const clients = ["helveticlens-legal", "helveticlens-pharma", "legal-feed"];
const args = process.argv.slice(2);
const check = args.includes("--check");
const selected = args.filter(arg => arg !== "--check");
const targets = [...clients, "helveticlens-finance"];
if (selected.some(name => !targets.includes(name))) throw Error("Unknown catalogue target");

const read = file => readFileSync(file, "utf8").replaceAll("\r\n", "\n");
function sync(path, content) {
  if (existsSync(path) && read(path) === content) return;
  if (check) {
    console.error("Catalogue out of date:", path);
    process.exitCode = 1;
    return;
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  console.log("Updated", path);
}

// The Finance landing page stays static with working links even without JS.
function financeNavigation() {
  const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
  const copy = productNavigationCopy["en-CH"];
  const labels = Object.fromEntries(Object.entries(productNavigationCopy)
    .map(([locale, { title, current, opens }]) => [locale, { title, current, opens }]));
  const items = productDestinations.map(({ id, name, href }) => {
    const text = escape(name);
    const item = id === "finance"
      ? `<span aria-current="true">${text} <small>${escape(copy.current)}</small></span>`
      : `<a href="${escape(href)}" data-name="${text}" aria-label="${text} · ${escape(copy.opens)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">${text} <span aria-hidden="true">↗</span></a>`;
    return `      <li>${item}</li>`;
  });
  return `<!-- catalog:start -->
  <nav class="products wrap" aria-labelledby="products-title" data-labels="${escape(JSON.stringify(labels))}">
    <h2 id="products-title">${escape(copy.title)}</h2>
    <ul>
${items.join("\n")}
    </ul>
  </nav>
  <!-- catalog:end -->`;
}

for (const name of selected.length ? selected : targets) {
  const repo = join(root, "..", name);
  if (!existsSync(join(repo, "README.md"))) throw Error("Missing checkout: " + repo);
  if (name === "helveticlens-finance") {
    const page = join(repo, "site/index.html");
    const html = read(page);
    const block = /<!-- catalog:start -->[\s\S]*?<!-- catalog:end -->/g;
    if (html.match(block)?.length !== 1) throw Error("Expected one Finance catalogue block");
    sync(page, html.replace(block, financeNavigation));
  } else {
    for (const file of ["index.ts", "react.tsx", "navigation.css", "package.json"]) {
      sync(join(repo, "vendor/catalog", file), read(join(root, "packages/catalog", file)));
    }
  }
}
