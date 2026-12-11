export default function PagePlaceholder({ title }: { title: string }) {
  return (
    <div className="site-container flex flex-col items-start justify-center py-32">
      <h1 className="text-4xl font-bold text-white md:text-5xl">{title}</h1>
      <p className="mt-4 text-neutral-400">Content coming soon.</p>
    </div>
  );
}
