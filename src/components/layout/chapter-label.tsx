export function ChapterLabel({ index, title }: { index: number; title: string }) {
  return (
    <p className="chapter-label">
      <span aria-hidden="true">{String(index).padStart(2, "0")} / 09</span>
      <span>{title}</span>
    </p>
  );
}
