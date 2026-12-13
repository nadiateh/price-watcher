import { appendFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import type { PriceRecord } from "./types";

export async function loadHistory(path: string): Promise<PriceRecord[]> {
  try {
    return JSON.parse(await readFile(path, "utf8")) as PriceRecord[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

export async function saveRecord(path: string, record: PriceRecord): Promise<void> {
  const history = await loadHistory(path);
  history.push(record);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, JSON.stringify(history, null, 2) + "\n");
}

export async function writeAlert(path: string, line: string): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  await appendFile(path, line + "\n");
}