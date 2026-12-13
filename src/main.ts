import { readFile } from "node:fs/promises";
import { checkItem } from "./check";
import type { WatchItem } from "./types";

async function main() {
  const items = JSON.parse(await readFile("watchlist.json", "utf8")) as WatchItem[];
  const paths = { history: "data/history.json", alerts: "data/alerts.log" };

  for (const item of items) {
    try {
      const { record, alerted } = await checkItem(item, paths);
      console.log(`${item.name}: ${record.price} (target ${item.target})${alerted ? "  <-- ALERT" : ""}`);
    } catch (error) {
      console.error(`Could not check "${item.name}":`, (error as Error).message);
    }
  }
}

main();