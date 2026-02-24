import useSWR from "swr";
import { fetcher, ENDPOINTS } from "../api";
import type { BotStatus } from "../types";

export function useBotStatus() {
  return useSWR<BotStatus>(ENDPOINTS.botStatus, fetcher, {
    refreshInterval: 3000,
  });
}
