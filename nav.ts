import { CaspioEmbed } from "@/components/caspio-embed";
import type { EmbedSlot } from "@/lib/nav";

export function DataPageGrid({ embeds }: { embeds: EmbedSlot[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {embeds.map((slot) => (
        <div
          key={slot.title}
          className={[
            "flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card transition-shadow hover:shadow-card-hover",
            slot.span === 2 ? "lg:col-span-2" : "",
          ].join(" ")}
        >
          <div className="flex items-center justify-between border-b border-ink-100 px-5 py-3.5">
            <h3 className="text-[13.5px] font-semibold text-ink-800">{slot.title}</h3>
          </div>
          <div className="flex-1">
            <CaspioEmbed slot={slot} />
          </div>
        </div>
      ))}
    </div>
  );
}
