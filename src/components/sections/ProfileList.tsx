type Props = { items: string[]; accent?: string; columns?: 1 | 2; dark?: boolean };

export function ProfileList({ items, accent, columns = 1, dark }: Props) {
  return (
    <ul
      className={`ticks ${columns === 2 ? "sm:grid-cols-2 sm:gap-x-10" : ""} ${dark ? "text-white/90" : "text-ink"}`}
      style={
        {
          "--tick-color": accent ?? (dark ? "var(--color-gold)" : "var(--color-green)"),
          "--tick-line": dark ? "rgb(255 255 255 / 0.14)" : "var(--color-line)",
        } as React.CSSProperties
      }
    >
      {items.map((item) => (
        <li key={item} className="text-[0.9375rem] sm:text-base">
          {item}
        </li>
      ))}
    </ul>
  );
}
