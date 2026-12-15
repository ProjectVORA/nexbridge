import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const surface =
  "relative isolate overflow-hidden rounded-[22px] bg-[linear-gradient(150deg,#6683ff_0%,#4762fb_45%,#2f47e6_100%)] text-white ring-1 ring-white/15 shadow-[0_28px_60px_-28px_rgb(50_69_240/0.7)]";

function Atmosphere() {
  return (
    <>
      <span aria-hidden="true" className="absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
      <span aria-hidden="true" className="absolute -bottom-24 -left-16 -z-10 h-56 w-56 rounded-full bg-[#2338d6]/60 blur-3xl" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle,rgb(255_255_255/0.09)_1px,transparent_1.3px)] bg-[length:18px_18px] [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
    </>
  );
}

/**
 * Blue gradient feature card with a 3D illustration behind the copy.
 * The whole card is one link; the pill is a short descriptive tag.
 */
export default function IlloCard({ title, text, tag, to, illo: Illo, as: Heading = "h3", size = "md", className = "" }) {
  const big = size === "lg";
  return (
    <article className={`${surface} group flex h-full flex-col p-6 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_36px_70px_-28px_rgb(50_69_240/0.85)] sm:p-7 ${big ? "min-h-[400px]" : "min-h-[360px]"} ${className}`}>
      <Atmosphere />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -z-10 transition-transform duration-700 ease-out group-hover:-translate-y-3 group-hover:scale-[1.05] ${
          big ? "bottom-[6%] right-[-2%] h-[62%] w-[62%]" : "bottom-[10%] right-[-6%] h-[56%] w-[84%]"
        }`}
      >
        <Illo />
      </div>
      {/* keeps the copy readable where the artwork rises behind it */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 -z-[5] h-[46%] bg-gradient-to-b from-[#5d78ff] via-[#5470fd]/85 to-transparent" />

      <Heading className={`max-w-[15ch] font-semibold leading-[1.08] [text-wrap:balance] ${big ? "text-[clamp(1.6rem,2.6vw,2.15rem)]" : "text-[clamp(1.4rem,2vw,1.7rem)]"}`}>
        <Link to={to} className="outline-none after:absolute after:inset-0 after:rounded-[22px] after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-white">
          {title}
        </Link>
      </Heading>
      <p className={`mt-3 text-[14px] leading-relaxed text-white/85 ${big ? "max-w-[36ch]" : "max-w-[30ch]"}`}>{text}</p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-10">
        <span className="rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-ink shadow-sm">{tag}</span>
        <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-brand-600 shadow-md transition-transform duration-300 group-hover:-rotate-45">
          <ArrowRight size={17} />
        </span>
      </div>
    </article>
  );
}

/** Same surface without a link: a decorative stage for an illustration. */
export function IlloPanel({ illo: Illo, className = "", children, illoClassName = "w-[62%] max-w-[360px]" }) {
  return (
    <div className={`${surface} grid place-items-center ${className}`}>
      <Atmosphere />
      <div aria-hidden="true" className={`animate-float-slow aspect-square ${illoClassName}`}>
        <Illo />
      </div>
      {children}
    </div>
  );
}
