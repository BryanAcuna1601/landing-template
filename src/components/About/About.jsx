import { Check } from "lucide-react";
import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";
import Reveal from "../Reveal/Reveal";

function About() {
  const { eyebrow, title, description, image, highlights, stats } =
    siteConfig.about;

  return (
    <section id="nosotros" className="scroll-mt-[70px] bg-gray-50 py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-lg text-gray-600">{description}</p>

            <ul className="mt-8 space-y-3">
              {highlights.map((text) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Check aria-hidden="true" className="h-4 w-4 text-primary" />
                  </span>
                  <span className="text-gray-700">{text}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={150}>
            <img
              src={image.src}
              alt={image.alt}
              width="1200"
              height="675"
              loading="lazy"
              className="w-full rounded-2xl object-cover shadow-xl"
            />
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 100} className="h-full">
              <div className="h-full rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
                <p className="text-4xl font-bold text-primary">{stat.value}</p>
                <p className="mt-2 text-sm text-gray-600">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default About;