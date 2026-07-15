import { Link } from "react-router-dom";
import type { Cta } from "../content/content";

interface CtaLinkProps {
  cta: Cta;
  variant?: "solid" | "ghost" | "ghost-dark";
  className?: string;
}

const base =
  "inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium tracking-wide uppercase transition-colors duration-300 ease-cinematic";

const variants: Record<NonNullable<CtaLinkProps["variant"]>, string> = {
  solid: "bg-clay text-bone hover:bg-clay-dark",
  ghost: "border border-bone/60 text-bone hover:border-bone hover:bg-bone/10",
  "ghost-dark": "border border-ink/40 text-ink hover:border-ink hover:bg-ink/5",
};

/** A single call-to-action link. Internal routes use the router; external hrefs use <a>. */
export default function CtaLink({ cta, variant = "solid", className = "" }: CtaLinkProps): JSX.Element {
  const classes = `${base} ${variants[variant]} ${className}`.trim();
  const isInternal = cta.href.startsWith("/");

  if (isInternal) {
    return (
      <Link to={cta.href} className={classes}>
        {cta.label}
      </Link>
    );
  }

  return (
    <a href={cta.href} className={classes}>
      {cta.label}
    </a>
  );
}
