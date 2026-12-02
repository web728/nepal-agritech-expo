import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  as?: "h2" | "h3";
  size?: "lg" | "md";
  className?: string;
  dark?: boolean;
};

export function SectionHeader({ eyebrow, title, intro, id, as: Tag = "h2", size = "lg", className = "", dark }: Props) {
  return (
    <div className={className} data-reveal>
      <p className={`eyebrow ${dark ? "[--eyebrow-color:var(--color-gold)]" : ""}`}>{eyebrow}</p>
      <Tag id={id} className={`${size === "lg" ? "headline" : "headline-sm"} mt-5 max-w-[18ch]`}>
        {title}
      </Tag>
      {intro && <div className={`lead mt-6 max-w-[40rem] ${dark ? "text-white/78" : "text-muted"}`}>{intro}</div>}
    </div>
  );
}
