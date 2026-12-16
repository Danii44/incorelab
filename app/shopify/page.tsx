import { StorePage, storeMeta } from "./StorePage";

export const metadata = storeMeta("build");

export default function Page() {
  return <StorePage intent="build" />;
}
