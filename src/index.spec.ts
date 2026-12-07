import db from "mime-db";
import { assert, describe, it } from "vitest";
import { compressible } from "./index.js";
import { types } from "./types.js";

describe("database lookups", () => {
  it("honors every explicitly marked database type", () => {
    for (const [type, { compressible: flag }] of Object.entries(db)) {
      if (flag === undefined) continue;
      assert.strictEqual(compressible(type), flag, type);
      assert.strictEqual(compressible(`${type}; charset=utf-8`), flag, type);
    }
  });

  it("bundles only flags that appear in the database", () => {
    for (const [type, flag] of Object.entries(types)) {
      assert.strictEqual(flag, db[type]?.compressible, type);
    }
  });

  it.each(["__proto__", "constructor"])("treats %s as unknown", (type) => {
    assert.strictEqual(compressible(type), undefined);
  });
});

describe("type extraction and fallback", () => {
  it.each([
    ["text/penguins", true],
    ["text/html", true],
    ["text/plain", true],
    ["text/jade", true],
    ["something/text", undefined],
    ["something/frog+TEXT", true],
    ["type/json;askjkl+json", undefined],
    ["type/+json", true],
    ['data/beans+xml ; charset="utf-8"', true],
    ["can/worms+xml;blaaaah", true],
    ["data/xml", undefined],
    ["asdf/nope", undefined],
    ["cats", undefined],
    ["TEXT/HTML", true],
    ['TEXT/plain; charset="utf-8"', true],
    ['application/json ; charset="utf-8"', true],
    ["application/epub+zip", false],
    [" APPLICATION/X-UNKNOWN+ZIP ; parameter=value", false],
    ["application/x-unknown+zip+json", true],
    ["application/x-unknown; parameter=+zip", undefined],
    ["text/x-unknown+zip", true],
  ])("classifies %s as %s", (type, expected) => {
    assert.strictEqual(compressible(type), expected);
  });
});

describe("invalid types", () => {
  it("returns false when called without arguments", () => {
    assert.strictEqual(compressible(), false);
  });

  it.each([undefined, null, 0, 1, false, true])(
    "returns false for %s",
    (type) => {
      assert.strictEqual(compressible(type), false);
    },
  );
});
