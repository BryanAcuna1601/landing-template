import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";
import SectionHeading from "../SectionHeading/SectionHeading";
import ServiceCard from "./ServiceCard";

function Services() {
  const { title, subtitle, items } = siteConfig.services;

  return (
    <section id="servicios" className="scroll-mt-[70px] py-20">
      <Container>
        <SectionHeading title={title} subtitle={subtitle} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ServiceCard key={item.title} {...item} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Services;