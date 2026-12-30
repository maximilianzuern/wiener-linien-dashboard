import { Banner, Text } from "@cloudflare/kumo";
import { Info } from "lucide-react";
import { Link } from "react-router";

const DefaultStopsMessage = () => (
  <Banner
    className="mb-4"
    icon={<Info className="h-5 w-5" />}
    variant="alert"
    title="No stops selected? No problem!"
    description={
      <Text DANGEROUS_className="space-y-1 text-inherit">
        <p>
          This dashboard shows real-time Wiener Linien departures using their{" "}
          <a
            href="https://www.data.gv.at/datasets/cfba4373-a654-3e0b-80f8-348738169f95"
            target="_blank"
            rel="noopener noreferrer"
            className="text-kumo-link hover:underline"
          >
            official API
          </a>
          .
        </p>
        <p>Flame and snowflake icons show whether a bus, tram, or metro is air-conditioned.</p>
        <p>Want to choose your own stops?</p>
        <ol className="list-inside list-decimal">
          <li>
            Find your stop IDs{" "}
            <a
              href="https://till.mabe.at/rbl/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-kumo-link hover:underline"
            >
              here
            </a>
          </li>
          <li>
            Add your stop ID to the URL, e.g.{" "}
            <code>
              <Link
                to="/?id=4111"
                target="_blank"
                rel="noopener noreferrer"
                className="text-kumo-link hover:underline"
                aria-label="View departures for stop 4111"
              >
                /?id=4111
              </Link>
            </code>
            <br /> For multiple stops, repeat <code>id</code> as in{" "}
            <code>
              <Link
                to="/?id=4111&id=4120"
                target="_blank"
                rel="noopener noreferrer"
                className="text-kumo-link hover:underline"
                aria-label="View departures for stops 4111 and 4120"
              >
                /?id=4111&amp;id=4120
              </Link>
            </code>
          </li>
        </ol>
      </Text>
    }
  />
);

export default DefaultStopsMessage;
