import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getHealthStatus } from "./check";

describe("getHealthStatus", () => {
  it("returns ok with an ISO timestamp", () => {
    const result = getHealthStatus();
    assert.equal(result.status, "ok");
    assert.ok(Date.parse(result.timestamp) > 0);
  });
});
