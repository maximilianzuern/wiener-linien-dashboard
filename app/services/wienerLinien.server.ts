import defaultDemoData from "data/defaultData.json";

import type { ParsedMonitorData } from "~/appTypes/output.types";
import type { WienerLinienResponse } from "~/appTypes/wienerLinien.types";

import { MAX_COUNTDOWN_MINUTES } from "../utils/constants";
import { parseData } from "./parseData";

const WIENER_LINIEN_API_URL = "https://www.wienerlinien.at/ogd_realtime/monitor";
const UNAVAILABLE = "Wiener Linien data is temporarily unavailable.";

type MonitorResult = { data: ParsedMonitorData } | { error: string };

function parseMonitorResponse(data: WienerLinienResponse, httpOk: boolean): MonitorResult {
  const message = data?.message;
  if (!httpOk || (message?.value !== "OK" && message?.messageCode !== 1)) {
    const value = typeof message?.value === "string" ? message.value.trim() : "";
    return { error: value && value !== "OK" ? value : UNAVAILABLE };
  }

  try {
    return { data: parseData(data, MAX_COUNTDOWN_MINUTES) };
  } catch (error) {
    if (!(error instanceof TypeError)) throw error;
    console.error("Could not parse Wiener Linien monitor data", error);
    return { error: UNAVAILABLE };
  }
}

export async function fetchMonitorData(stopIDs: string[], signal: AbortSignal) {
  const params = new URLSearchParams(stopIDs.map((id) => ["stopId", id]));
  params.set("activateTrafficInfo", "stoerunglang");

  let response: Response;
  let data: WienerLinienResponse;
  try {
    response = await fetch(`${WIENER_LINIEN_API_URL}?${params.toString()}`, {
      signal,
      headers: {
        "Accept-Language": "de,en-US;q=0.7,en;q=0.3",
        Accept: "application/json",
      },
    });
    data = await response.json();
  } catch (error) {
    if (signal.aborted) throw error;
    console.error("Could not load Wiener Linien monitor data", error);
    return { error: UNAVAILABLE };
  }

  console.info({ event: "wiener_linien.raw_response", rawResponse: data });

  return parseMonitorResponse(data, response.ok);
}

export async function fetchDefaultDemoData() {
  const data = defaultDemoData as WienerLinienResponse;
  return parseMonitorResponse(data, true);
}
