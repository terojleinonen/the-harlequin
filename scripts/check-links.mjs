const base = new URL(process.argv[2] ?? process.env.LINK_CHECK_BASE_URL ?? "http://127.0.0.1:3000");
const pending = [new URL("/", base)];
const visited = new Set();
const failures = [];
const maxPages = 400;

function normalize(url) {
  const normalized = new URL(url, base);
  normalized.hash = "";
  return normalized;
}

function isInternalPage(url) {
  return url.origin === base.origin
    && !url.pathname.startsWith("/_next/")
    && !/\.(?:avif|css|gif|glb|ico|jpe?g|js|json|png|svg|webp|xml)$/i.test(url.pathname);
}

while (pending.length && visited.size < maxPages) {
  const current = normalize(pending.shift());
  const key = current.href;
  if (visited.has(key)) continue;
  visited.add(key);

  let response;
  try {
    response = await fetch(current, { redirect: "follow" });
  } catch (error) {
    failures.push(`${current.pathname} — ${error instanceof Error ? error.message : String(error)}`);
    continue;
  }

  if (!response.ok) {
    failures.push(`${current.pathname} — HTTP ${response.status}`);
    continue;
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("text/html")) continue;
  const html = await response.text();
  const references = html.matchAll(/(?:href|src)=["']([^"']+)["']/gi);

  for (const [, rawReference] of references) {
    if (!rawReference || rawReference.startsWith("#") || /^(?:data:|mailto:|tel:|javascript:)/i.test(rawReference)) continue;
    let target;
    try {
      target = normalize(rawReference.replaceAll("&amp;", "&"));
    } catch {
      failures.push(`${current.pathname} — malformed URL: ${rawReference}`);
      continue;
    }
    if (isInternalPage(target) && !visited.has(target.href)) pending.push(target);
  }
}

if (pending.length) failures.push(`Crawler stopped after ${maxPages} pages; ${pending.length} URLs remain.`);

if (failures.length) {
  console.error(`Internal link check failed (${failures.length}):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Internal link check passed: ${visited.size} pages returned successful HTML responses.`);
}
