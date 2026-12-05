import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";
import SectionHeading from "../SectionHeading/SectionHeading";
import TestimonialCard from "./TestimonialCard";

function Testimonials() {
  const { title, subtitle, items } = siteConfig.testimonials;

  return (
    <section id="testimonios" className="scroll-mt-[70px] py-20">
      <Container>
        <SectionHeading title={title} subtitle={subtitle} />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <TestimonialCard key={index} {...item} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Testimonials;