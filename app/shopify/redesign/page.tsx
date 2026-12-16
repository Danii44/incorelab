import { StorePage, storeMeta } from "../StorePage";

export const metadata = storeMeta("redesign");

export default function Page() {
  return <StorePage intent="redesign" />;
}
