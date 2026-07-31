import { PageHeader } from "@/components/page-header";
import { DataPageGrid } from "@/components/data-page-grid";
import { getNavItem } from "@/lib/nav";

export default function HomePage() {
  const item = getNavItem("")!;
  return (
    <>
      <PageHeader title={item.label} blurb={item.blurb} />
      <DataPageGrid embeds={item.embeds} />
    </>
  );
}
