import { StorePage, storeMeta } from "../StorePage";

export const metadata = storeMeta("review");

export default function Page() {
  return <StorePage intent="review" />;
}
