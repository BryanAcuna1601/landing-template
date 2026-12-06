import Reveal from "../Reveal/Reveal";

function SectionHeading({ title, subtitle }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lg text-gray-600">{subtitle}</p>}
    </Reveal>
  );
}

export default SectionHeading;