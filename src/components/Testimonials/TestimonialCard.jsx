import { Star } from "lucide-react";

function TestimonialCard({ quote, name, role, rating, avatar }) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

  return (
    <figure className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex gap-1">
        <span className="sr-only">{`${rating} de 5 estrellas`}</span>
        {Array.from({ length: rating }).map((_, i) => (
          <Star
            key={i}
            aria-hidden="true"
            className="h-5 w-5 fill-amber-400 text-amber-400"
          />
        ))}
      </div>

      <blockquote className="mt-4 flex-1 text-gray-700">“{quote}”</blockquote>

      <figcaption className="mt-6 flex items-center gap-3">
        {avatar ? (
          <img
            src={avatar}
            alt=""
            width="200"
            height="200"
            loading="lazy"
            className="h-11 w-11 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary"
          >
            {initials}
          </span>
        )}
        <div>
          <p className="font-semibold text-gray-900">{name}</p>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export default TestimonialCard;