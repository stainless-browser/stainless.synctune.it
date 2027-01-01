// Requests every external URL the built site links to. Needs network access, so it runs in
// its own CI job and on a schedule rather than in the offline checks. Run the build first.
import { fileURLToPath } from "node:url";
import { checkSite } from "./check.mjs";

const directory = fileURLToPath(new URL("../dist/", import.meta.url));
const timeout = 20_000;
const attempts = 4;
// Sites that answer browsers but refuse CI servers with a 403. Any other error still fails.
const refusesServers = new Set(["easylist.to", "gitlab.torproject.org", "www.ecosia.org"]);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Slow pages and dropped connections get another try with more time.
async function status(url) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const code = await request(url, attempt);
      if (code !== undefined) return code;
    } catch (error) {
      if (attempt === attempts) throw error;
      await sleep(1000 * attempt);
    }
  }
}

// Nothing if the server asked to try again later.
async function request(url, attempt) {
  for (const method of ["HEAD", "GET"]) {
    const response = await fetch(url, { method, redirect: "follow", signal: AbortSignal.timeout(timeout * attempt), headers: { "User-Agent": "stainless.synctune.it link check" } });
    await response.body?.cancel();
    const code = response.status;
    if (method === "HEAD" && [403, 404, 405, 501].includes(code)) continue;
    if ((code === 429 || code >= 500) && attempt < attempts) {
      const wait = Math.min(Number(response.headers.get("retry-after")) || 5 * attempt, 60);
      await sleep(wait * 1000);
      return undefined;
    }
    return code;
  }
}

try {
  const { externals } = await checkSite(directory);
  const urls = [...externals.keys()].sort();
  const failures = [];
  const refused = [];
  for (let index = 0; index < urls.length; index += 4) {
    await Promise.all(urls.slice(index, index + 4).map(async (url) => {
      let result;
      try {
        result = await status(url);
      } catch (error) {
        result = error.cause?.code ?? error.name;
      }
      if (typeof result === "number" && result >= 200 && result < 400) return;
      if (result === 403 && refusesServers.has(new URL(url).hostname)) {
        refused.push(url);
        return;
      }
      failures.push(`${url} returned ${result} (linked from ${externals.get(url).slice(0, 3).join(", ")})`);
    }));
  }
  if (refused.length) console.warn(`Not verified, the site refuses this server: ${refused.sort().join(", ")}`);
  if (failures.length) {
    console.error(`External link check failed for ${failures.length} of ${urls.length} URLs:\n${failures.sort().join("\n")}`);
    process.exitCode = 1;
  } else {
    console.log(`All ${urls.length - refused.length} verified external URLs work.`);
  }
} catch (error) {
  console.error("External link check failed:", error.code === "ENOENT" ? "dist/ is missing. Run node scripts/build.mjs first." : error.message);
  process.exitCode = 1;
}
