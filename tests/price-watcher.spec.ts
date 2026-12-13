import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { expect, test } from "@playwright/test";
import { checkItem, shouldAlert } from "../src/check";
import { parsePrice } from "../src/parse";
import { loadHistory } from "../src/store";

const fixtureUrl = pathToFileURL(resolve("fixtures/product.html")).href;

function tempPaths(testInfo: { outputPath: (name: string) => string }) {
  return { history: testInfo.outputPath("history.json"), alerts: testInfo.outputPath("alerts.log") };
}

test("parsePrice reads currency text", () => {
  expect(parsePrice("£51.77")).toBe(51.77);
  expect(parsePrice("£1,234.50")).toBe(1234.5);
  expect(() => parsePrice("free")).toThrow();
});

test("shouldAlert is true at or below the target", () => {
  expect(shouldAlert(10, 12)).toBe(true);
  expect(shouldAlert(12, 12)).toBe(true);
  expect(shouldAlert(12.01, 12)).toBe(false);
});

test("an alert fires when the price is at or below the target", async ({}, testInfo) => {
  const paths = tempPaths(testInfo);
  const result = await checkItem({ name: "Test Gadget", url: fixtureUrl, target: 12 }, paths);

  expect(result.record.title).toBe("Test Gadget");
  expect(result.record.price).toBe(10);
  expect(result.alerted).toBe(true);
  expect(await readFile(paths.alerts, "utf8")).toContain("ALERT Test Gadget");
});

test("no alert fires when the price is above the target", async ({}, testInfo) => {
  const paths = tempPaths(testInfo);
  const result = await checkItem({ name: "Test Gadget", url: fixtureUrl, target: 5 }, paths);

  expect(result.alerted).toBe(false);
  await expect(readFile(paths.alerts, "utf8")).rejects.toThrow();
  expect(await loadHistory(paths.history)).toHaveLength(1);
});

test("each check adds a record to the history", async ({}, testInfo) => {
  const paths = tempPaths(testInfo);
  const item = { name: "Test Gadget", url: fixtureUrl, target: 5 };
  await checkItem(item, paths);
  await checkItem(item, paths);

  const history = await loadHistory(paths.history);
  expect(history).toHaveLength(2);
  expect(history.map((entry) => entry.price)).toEqual([10, 10]);
});