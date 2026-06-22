import { type ReactNode, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

interface Props {
  to?: string;
  href?: string;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "ghost";
}

export function MagneticButton({ to, href, children, className, variant = "primary" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = "translate(0,0)"; };

  const styles = cn(
    "group relative inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 font-mono text-[11px] uppercase tracking-[0.22em] transition-all duration-500",
    variant === "primary"
      ? "bg-accent text-accent-foreground hover:shadow-[0_0_40px_-5px_var(--accent)]"
      : "border border-foreground/20 text-foreground hover:border-accent hover:text-accent",
    className,
  );

  const inner = (
    <span ref={ref} className="inline-flex items-center gap-3 transition-transform duration-300 will-change-transform">
      {children}
    </span>
  );

  if (to) return <Link to={to} onMouseMove={onMove} onMouseLeave={onLeave} className={styles}>{inner}</Link>;
  return <a href={href} target="_blank" rel="noopener noreferrer" onMouseMove={onMove} onMouseLeave={onLeave} className={styles}>{inner}</a>;
}
