import useSWR from "swr";
import { fetcher, ENDPOINTS } from "../api";
import type { AccountData } from "../types";

export function useAccount() {
  return useSWR<AccountData>(ENDPOINTS.account, fetcher, {
    refreshInterval: 3000,
  });
}
