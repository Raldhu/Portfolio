export default function ScreenTitle({ name, note }: { name: string; note: string }) {
  return (
    <div>
      <p className="text-xl font-semibold tracking-tight">{name}</p>
      <p className="mt-1 text-sm leading-snug text-muted">{note}</p>
    </div>
  );
}
