import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";

function Hero() {
  const { title, subtitle, primaryCta, secondaryCta, image } = siteConfig.hero;

  return (
    <section id="inicio" className="scroll-mt-[70px] bg-gray-50">
      <Container className="grid items-center gap-12 py-16 lg:min-h-[calc(100vh-70px)] lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 text-lg text-gray-600 md:text-xl">{subtitle}</p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <a
              href={primaryCta.href}
              className="rounded-md bg-primary px-6 py-3 text-center font-medium text-white hover:bg-primary-dark"
            >
              {primaryCta.label}
            </a>
            <a
              href={secondaryCta.href}
              className="rounded-md border border-gray-300 bg-white px-6 py-3 text-center font-medium text-gray-900 hover:border-primary hover:text-primary"
            >
              {secondaryCta.label}
            </a>
          </div>
        </div>

        <img
          src={image.src}
          alt={image.alt}
          width="1200"
          height="900"
          fetchPriority="high"
          className="mx-auto w-full max-w-xl rounded-2xl object-cover shadow-xl"
        />
      </Container>
    </section>
  );
}

export default Hero;