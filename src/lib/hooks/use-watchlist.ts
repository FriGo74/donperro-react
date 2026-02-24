import useSWR from "swr";
import { fetcher, ENDPOINTS } from "../api";
import type { WatchlistItem } from "../types";

export function useWatchlist() {
  return useSWR<WatchlistItem[]>(ENDPOINTS.watchlistFull, fetcher, {
    refreshInterval: 5000,
  });
}
