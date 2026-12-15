import { Reveal } from "./Reveal";
import { AnimatedText } from "./AnimatedText";

/**
 * Standard section heading block: eyebrow, title, optional description.
 * `tone="dark"` for use on navy backgrounds.
 */
export default function SectionHeader({ eyebrow, title, titleId, description, align = "left", tone = "light", accent = "brand", className = "", children }) {
  const dark = tone === "dark";
  const eyebrowColor = accent === "signal" ? (dark ? "text-signal-300" : "text-signal-600") : dark ? "text-brand-300" : "text-brand-600";
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${eyebrowColor}`}>
          <span aria-hidden="true" className={`h-px w-6 ${accent === "signal" ? "bg-signal-400" : "bg-brand-500"}`} />
          {eyebrow}
        </p>
      )}
      <h2 id={titleId} className={`mt-4 text-[clamp(1.85rem,3.6vw,2.9rem)] font-semibold leading-[1.1] ${dark ? "text-white" : "text-ink"}`}>
        {typeof title === "string" ? <AnimatedText text={title} delay={0.1} /> : title}
      </h2>
      {description && (
        <p className={`mt-5 text-[17px] leading-relaxed ${align === "center" ? "mx-auto" : ""} max-w-2xl ${dark ? "text-slate-300" : "text-slate-600"}`}>{description}</p>
      )}
      {children}
    </Reveal>
  );
}
