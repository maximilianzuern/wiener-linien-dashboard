import { Banner } from "@cloudflare/kumo";
import { WarningCircleIcon } from "@phosphor-icons/react";

const ErrorMessage = ({ message }: { message: string }) => (
  <Banner
    role="alert"
    variant="error"
    icon={<WarningCircleIcon weight="fill" />}
    title="Wiener Linien API error"
    description={message}
  />
);

export default ErrorMessage;
