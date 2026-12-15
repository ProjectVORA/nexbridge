import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";
import IlloCard from "../ui/IlloCard";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { illoFor } from "../illustrations";
import { industries } from "../../data/company";

export default function IndustriesSection() {
  return (
    <section className="bg-white py-24 sm:py-28" aria-labelledby="industries-title">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Industries we serve"
            titleId="industries-title" title="Built around how your sector works"
            description="Different businesses have different priorities. We combine the right software and infrastructure for each."
          />
          <Reveal delay={0.1} className="shrink-0">
            <Button to="/industries" variant="outline" arrow>All industries</Button>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <StaggerItem key={ind.slug}>
              <IlloCard title={ind.name} text={ind.summary} tag={ind.tag} illo={illoFor[ind.slug]} to={`/industries#${ind.slug}`} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
