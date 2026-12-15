import Seo from "../components/ui/Seo";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" />
      <section className="relative isolate grid min-h-[80vh] place-items-center overflow-hidden bg-navy-900 px-5 pt-[72px] text-center text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-radial" />
        <div>
          <p className="font-display text-[clamp(4rem,12vw,8rem)] font-semibold leading-none text-white/10">404</p>
          <h1 className="mt-2 text-[clamp(1.8rem,4vw,2.6rem)] font-semibold">We couldn't find that page</h1>
          <p className="mx-auto mt-4 max-w-md text-[17px] text-slate-300">The page may have moved. Try one of these instead.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/" arrow>Go to homepage</Button>
            <Button to="/software" variant="outline-dark">Software</Button>
            <Button to="/it-products" variant="outline-dark">IT products</Button>
          </div>
        </div>
      </section>
    </>
  );
}
