import { Grid, GridItem } from "@cloudflare/kumo";
import { Suspense } from "react";
import { Await } from "react-router";

import { LoadingSkeleton } from "~/components/LoadingSkeleton";
import { NoMonitorDataMessage } from "~/components/NoMonitorDataMessage";

import DefaultStopsMessage from "../components/DefaultStopsMessage";
import ErrorMessage from "../components/ErrorMessage";
import StopCard from "../components/StopCard";
import { fetchDefaultDemoData, fetchMonitorData } from "../services/wienerLinien.server";
import { MAX_CUSTOM_STOP_IDS } from "../utils/constants";
import type { Route } from "./+types/home";

function getUnresolvedStopIds(requestedStopIds: string[], returnedStopIds: number[]) {
  const requestedStopIdNumbers = [...new Set(requestedStopIds.map(Number))];
  const returnedStopIdSet = new Set(returnedStopIds);

  return requestedStopIdNumbers.filter((stopId) => !returnedStopIdSet.has(stopId));
}

export function meta(_args: Route.MetaArgs) {
  return [
    { title: "Public Transport" },
    { name: "description", content: "Real-time public transport departures in Vienna." },
  ];
}

export function headers() {
  return {
    "Cache-Control": "public, max-age=0, s-maxage=5",
  };
}

export async function loader({ request, url }: Route.LoaderArgs) {
  const searchParams = url.searchParams;

  const hasInvalidKey = Array.from(searchParams.keys()).some(
    (key) => key !== "id" && key !== "stopID",
  );
  if (hasInvalidKey) {
    throw new Response("Invalid URL parameter. Please use 'id' or 'stopID' to specify stops.", {
      status: 400,
    });
  }

  const requestedStopIds = [...searchParams.getAll("stopID"), ...searchParams.getAll("id")];
  const hasCustomStops = requestedStopIds.length > 0;

  if (hasCustomStops && requestedStopIds.length > MAX_CUSTOM_STOP_IDS) {
    throw new Response("Too many stopIDs provided. Please limit to 10.", { status: 414 });
  }

  const hasInvalidStopId = requestedStopIds.some((stopId) => Number.isNaN(Number(stopId)));
  if (hasInvalidStopId) {
    throw new Response("Invalid stopID provided. Please use numbers only.", { status: 400 });
  }

  const monitors = hasCustomStops
    ? fetchMonitorData(requestedStopIds, request.signal)
    : fetchDefaultDemoData();

  const monitorData = monitors.then((result) => {
    if ("error" in result) return result;

    return {
      data: result.data,
      // An unresolved stop may be invalid or have no real-time data.
      unresolvedStopIds: getUnresolvedStopIds(requestedStopIds, result.data.returnedStopIds),
    };
  });

  return { monitorData, hasCustomStops };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { monitorData, hasCustomStops } = loaderData;

  return (
    <div className="container mx-auto p-2">
      <h1 className="mb-1 text-center text-xl font-bold">Vienna Public Transport</h1>
      {!hasCustomStops && <DefaultStopsMessage />}

      <Suspense fallback={<LoadingSkeleton />}>
        <Await resolve={monitorData}>
          {(result) => {
            if ("error" in result) return <ErrorMessage message={result.error} />;

            const { data, unresolvedStopIds } = result;
            return (
              <>
                {unresolvedStopIds.length > 0 && (
                  <NoMonitorDataMessage stopIds={unresolvedStopIds} />
                )}

                <Grid variant="3up" gap="sm">
                  {data.stops.map((stop) => (
                    <GridItem key={stop.title}>
                      <StopCard stop={stop} />
                    </GridItem>
                  ))}
                </Grid>
              </>
            );
          }}
        </Await>
      </Suspense>
    </div>
  );
}
