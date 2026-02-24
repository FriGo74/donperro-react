import useSWR from "swr";
import { fetcher, ENDPOINTS } from "../api";
import type { TradeEntry } from "../types";

export function useTrades() {
  return useSWR<TradeEntry[]>(ENDPOINTS.trades, fetcher, {
    refreshInterval: 5000,
  });
}
