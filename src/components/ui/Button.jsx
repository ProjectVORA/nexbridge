import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const base =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[background-color,color,border-color,box-shadow,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60";

const sizes = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

const variants = {
  primary: "bg-brand-600 text-white shadow-[0_8px_24px_-8px_rgb(50_69_240/0.7)] hover:bg-brand-500 active:scale-[0.98]",
  dark: "bg-ink text-white hover:bg-navy-700 active:scale-[0.98]",
  light: "bg-white text-ink hover:bg-brand-50 active:scale-[0.98]",
  outline: "border border-ink/15 bg-white text-ink hover:border-ink/30 hover:bg-slate-50",
  "outline-dark": "border border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10",
  ghost: "px-0 h-auto text-brand-600 hover:text-brand-700",
  "ghost-dark": "px-0 h-auto text-signal-300 hover:text-white",
};

/**
 * Renders a router Link (`to`), an anchor (`href`) or a button.
 * `arrow` adds a trailing arrow that nudges on hover.
 */
export default function Button({ to, href, variant = "primary", size = "md", arrow = false, className = "", children, ...rest }) {
  const isGhost = variant.startsWith("ghost");
  const cls = `${base} ${isGhost ? "text-sm" : sizes[size]} ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden="true" size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />}
    </>
  );

  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{content}</a>;
  return <button type="button" className={cls} {...rest}>{content}</button>;
}
