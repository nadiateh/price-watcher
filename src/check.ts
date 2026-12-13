import { fetchProduct } from "./scrape";
import { saveRecord, writeAlert } from "./store";
import type { PriceRecord, WatchItem } from "./types";

export type CheckResult = { record: PriceRecord; alerted: boolean };

export function shouldAlert(price: number, target: number): boolean {
  return price <= target;
}

export async function checkItem(
  item: WatchItem,
  paths: { history: string; alerts: string },
): Promise<CheckResult> {
  const { title, price } = await fetchProduct(item.url);
  const record: PriceRecord = {
    name: item.name,
    url: item.url,
    title,
    price,
    checkedAt: new Date().toISOString(),
  };
  await saveRecord(paths.history, record);

  const alerted = shouldAlert(price, item.target);
  if (alerted) {
    const line = `${record.checkedAt} ALERT ${item.name}: ${price} is at or below your target ${item.target} (${item.url})`;
    await writeAlert(paths.alerts, line);
    console.log(line);
  }
  return { record, alerted };
}