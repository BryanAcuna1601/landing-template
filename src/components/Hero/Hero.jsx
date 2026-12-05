import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";

function Hero() {
  const { title, subtitle, primaryCta, secondaryCta } = siteConfig.hero;

  return (
    <section
      id="inicio"
      className="flex min-h-[calc(100vh-70px)] scroll-mt-[70px] items-center bg-gray-50"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 text-lg text-gray-600 md:text-xl">{subtitle}</p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={primaryCta.href}
              className="rounded-md bg-primary px-6 py-3 font-medium text-white hover:bg-primary-dark"
            >
              {primaryCta.label}
            </a>
            <a
              href={secondaryCta.href}
              className="rounded-md border border-gray-300 bg-white px-6 py-3 font-medium text-gray-900 hover:border-primary hover:text-primary"
            >
              {secondaryCta.label}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;