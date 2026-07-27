import assert from "node:assert/strict";
import test from "node:test";

import { buildProofSummary } from "../src/proof-summary.js";

test("builds a public-safe proof summary", () => {
  assert.deepEqual(
    buildProofSummary({ pullRequests: 4, releases: 2, activeDays: 6 }),
    {
      headline: "4 pull requests shipped",
      detail: "2 releases across 6 active days",
    },
  );
});
