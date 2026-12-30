import { Text } from "@cloudflare/kumo";

import cookie from "../assets/cookie.png";

const Footer = () => (
  <footer className="my-10 text-center">
    <div>
      <Text variant="secondary" size="sm" DANGEROUS_className="text-gray-400">
        <a
          href="https://till.mabe.at/rbl/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400/80 hover:underline"
        >
          Find stop IDs
        </a>{" "}
        and add them to the URL, e.g.{" "}
        <code className="rounded bg-kumo-fill px-1">/?id=4111&amp;id=4118</code>.
      </Text>
    </div>
    <div className="mt-2">
      <Text variant="secondary" size="sm" DANGEROUS_className="text-gray-400">
        <img src={cookie} alt="Cookie" className="inline-block h-5 w-5" />
        This website is cookie-free and{" "}
        <a
          href="https://github.com/maximilianzuern/wiener-linien-dashboard"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400/80 hover:underline"
          aria-label="View the open-source project on GitHub"
        >
          open-source
        </a>
        .
      </Text>
      <Text variant="secondary" size="sm" DANGEROUS_className="text-gray-400">
        Built by{" "}
        <a
          href="https://maximilianzuern.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400/80 hover:underline"
          aria-label="Visit Maximilian's website"
        >
          Maximilian
        </a>
        .
      </Text>
    </div>
  </footer>
);

export default Footer;
