import useSWR from "swr";
import { fetcher, ENDPOINTS } from "../api";
import type { SignalEntry } from "../types";

export function useSignals(limit = 50) {
  return useSWR<SignalEntry[]>(
    `${ENDPOINTS.signals}?limit=${limit}`,
    fetcher,
    { refreshInterval: 3000 }
  );
}
