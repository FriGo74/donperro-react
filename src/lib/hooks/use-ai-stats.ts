import useSWR from "swr";
import { fetcher, ENDPOINTS } from "../api";
import type { AIStats } from "../types";

export function useAIStats() {
  return useSWR<AIStats>(ENDPOINTS.aiStats, fetcher, {
    refreshInterval: 3000,
  });
}
