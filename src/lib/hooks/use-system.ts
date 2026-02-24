import useSWR from "swr";
import { fetcher, ENDPOINTS } from "../api";
import type { SystemInfo } from "../types";

export function useSystem() {
  return useSWR<SystemInfo>(ENDPOINTS.system, fetcher, {
    refreshInterval: 10000,
  });
}
