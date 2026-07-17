import { getInventoryProvider } from "@/lib/inventory";
import { HomeContent } from "@/components/pages/HomeContent";

export default async function HomePage() {
  const provider = getInventoryProvider();
  const all = await provider.getAll();
  const featured = all.slice(0, 6);
  return <HomeContent featured={featured} all={all} />;
}
