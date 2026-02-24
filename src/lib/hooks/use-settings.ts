import useSWR from "swr";
import { fetcher, ENDPOINTS } from "../api";
import type { SettingsSnapshot } from "../types";

export function useSettings() {
  return useSWR<SettingsSnapshot>(ENDPOINTS.settingsSnapshot, fetcher, {
    refreshInterval: 5000,
  });
}
