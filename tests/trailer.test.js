import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pickTrailer } from "../src/utils/trailer.js";

const clip = { type: "Clip", site: "YouTube", key: "clip" };
const vimeo = { type: "Trailer", site: "Vimeo", key: "vimeo" };
const trailer = { type: "Trailer", site: "YouTube", key: "trailer" };

test("the YouTube trailer wins over other clips, whatever the order", () => {
  assert.equal(pickTrailer([clip, vimeo, trailer]).key, "trailer");
});
test("without a trailer, any YouTube clip is used, and nothing playable gives null", () => {
  assert.equal(pickTrailer([vimeo, clip]).key, "clip");
  assert.equal(pickTrailer([vimeo]), null);
  assert.equal(pickTrailer(undefined), null);
});
test("the app does not use Netflix's own logo or artwork, and says it is a demo", () => {
  const data = readFileSync("src/utils/data.js", "utf8") + readFileSync("src/components/Login.jsx", "utf8");
  assert.ok(!/nflxext|Netflix_2015_logo/.test(data));
  assert.match(readFileSync("src/components/Login.jsx", "utf8"), /not connected to Netflix/);
});
test("the router uses the same base address as the build", () => {
  assert.match(readFileSync("src/components/Body.jsx", "utf8"), /basename: import\.meta\.env\.BASE_URL/);
});
