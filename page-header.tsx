import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { DataPageGrid } from "@/components/data-page-grid";
import { NAV_ITEMS, getNavItem } from "@/lib/nav";

export function generateStaticParams() {
  return NAV_ITEMS.filter((item) => item.slug !== "").map((item) => ({
    slug: item.slug,
  }));
}

export default function NavPage({ params }: { params: { slug: string } }) {
  const item = getNavItem(params.slug);
  if (!item) notFound();

  return (
    <>
      <PageHeader title={item.label} blurb={item.blurb} />
      <DataPageGrid embeds={item.embeds} />
    </>
  );
}
