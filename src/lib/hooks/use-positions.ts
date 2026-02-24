import useSWR from "swr";
import { fetcher, ENDPOINTS } from "../api";

export function usePositions() {
  return useSWR(ENDPOINTS.positions, fetcher, {
    refreshInterval: 2000,
  });
}
