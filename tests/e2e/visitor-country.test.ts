import assert from "node:assert/strict";
import test from "node:test";
import { resolveVisitorCountry } from "../../landing_page/lib/visitor-country";

const supported = { GH: true, US: true, GB: true };

test("server country takes precedence over browser settings", () => {
  assert.equal(resolveVisitorCountry("gh", "America/New_York", "en-US", supported), "GH");
});

test("Ghana timezone wins over an en-US browser language when geolocation is unavailable", () => {
  assert.equal(resolveVisitorCountry(null, "Africa/Accra", "en-US", supported), "GH");
});

test("language region is used when no supported timezone or server country exists", () => {
  assert.equal(resolveVisitorCountry(null, "Etc/UTC", "en-GB", supported), "GB");
});

test("unsupported signals do not guess a country", () => {
  assert.equal(resolveVisitorCountry("ZZ", "Etc/UTC", "en-ZZ", supported), null);
});
