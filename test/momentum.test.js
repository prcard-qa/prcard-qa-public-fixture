import assert from "node:assert/strict";
import test from "node:test";

import { summarizeMomentum } from "../src/momentum.js";

test("summarizes public shipping activity", () => {
  assert.deepEqual(
    summarizeMomentum([
      { type: "pull_request", merged: true },
      { type: "pull_request", merged: false },
      { type: "release" },
    ]),
    { shipped: 1, releases: 1 },
  );
});
