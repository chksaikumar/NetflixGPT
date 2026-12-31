import process from "node:process";
import test from "node:test";
import assert from "node:assert/strict";
import { execSync } from "node:child_process";
import handler from "../api/tmdb.js";
import { tmdbPath } from "../src/utils/tmdbPath.js";

const call = async (query, headers = {}) => {
  const out = { headers: {} };
  const response = {
    setHeader: (name, value) => { out.headers[name] = value; },
    status(code) { out.status = code; return this; },
    json(body) { out.body = body; return this; },
  };
  await handler({ method: "GET", query, headers }, response);
  return out;
};

test("only the app's own requests are passed on", () => {
  assert.equal(tmdbPath({ list: "popular" }), "popular");
  assert.equal(tmdbPath({ trailer: "603" }), "603/videos");
  for (const bad of [{}, { list: "../account" }, { trailer: "603/../../account" }, { trailer: ["603"] }]) assert.equal(tmdbPath(bad), null);
});
test("the function adds the token on the server and never returns it", async (t) => {
  process.env.TMDB_TOKEN = "secret-token";
  let sent;
  t.mock.method(globalThis, "fetch", async (url, options) => {
    sent = { url, options };
    return { ok: true, json: async () => ({ results: [] }) };
  });
  const answer = await call({ list: "popular" }, { origin: "https://chksaikumar.github.io" });
  assert.equal(answer.status, 200);
  assert.equal(sent.url, "https://api.themoviedb.org/3/movie/popular");
  assert.equal(sent.options.headers.Authorization, "Bearer secret-token");
  assert.equal(answer.headers["Access-Control-Allow-Origin"], "https://chksaikumar.github.io");
  assert.ok(!JSON.stringify(answer).includes("secret-token"));
  assert.equal((await call({ list: "nope" })).status, 400);
  assert.equal((await call({ list: "popular" }, { origin: "https://example.com" })).headers["Access-Control-Allow-Origin"], undefined);
});
test("no TMDB token is in the source", () => {
  const found = execSync("grep -rlE 'eyJhbGciOi[A-Za-z0-9._-]+' src api || true").toString().trim();
  assert.equal(found, "");
});
