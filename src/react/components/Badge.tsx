import type { ReactNode } from "react";

// One name per badge colour. Each one has a .badge-... class in styles.css.
export type BadgeVariant = "reviewed" | "unreviewed" | "flagged" | "critical" | "relevant";

type BadgeProps = {
  variant: BadgeVariant;
  children: ReactNode;
};

// A small coloured label. It knows the colours, but not what they mean:
// the place that uses it decides which variant fits its data.
function Badge(props: BadgeProps) {
  return <span className={"badge badge-" + props.variant}>{props.children}</span>;
}

export default Badge;
