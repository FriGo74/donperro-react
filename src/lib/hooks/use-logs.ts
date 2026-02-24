import useSWR from "swr";
import { fetcher, ENDPOINTS } from "../api";
import type { LogEntry } from "../types";

export function useLogs(limit = 100) {
  return useSWR<LogEntry[]>(
    `${ENDPOINTS.logs}?limit=${limit}`,
    fetcher,
    { refreshInterval: 2000 }
  );
}
