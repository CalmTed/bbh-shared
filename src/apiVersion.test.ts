import { test } from "node:test";
import assert from "node:assert/strict";
import {
  API_VERSION,
  isApiVersionCompatible
} from "./apiVersion";

test("current app version is compatible with a matching server", () => {
  assert.equal(isApiVersionCompatible(API_VERSION), true);
});

test("a mismatched server version is not compatible", () => {
  assert.equal(isApiVersionCompatible("9.9.9"), false);
});

test("unknown app version falls back to exact match", () => {
  assert.equal(isApiVersionCompatible("1.2.3", "1.2.3"), true);
  assert.equal(isApiVersionCompatible("1.2.3", "4.5.6"), false);
});
