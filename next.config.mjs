export function PageHeader({ title, blurb }: { title: string; blurb?: string }) {
  return (
    <div className="mb-6 flex flex-col gap-1">
      <h1 className="text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">{title}</h1>
      {blurb && <p className="text-sm text-ink-500">{blurb}</p>}
    </div>
  );
}
