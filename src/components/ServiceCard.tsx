interface ServiceCardProps {
  num: string;
  title: string;
  tagline: string;
  items: string[];
  id?: string;
}

export default function ServiceCard({
  num,
  title,
  tagline,
  items,
  id,
}: ServiceCardProps) {
  return (
    <div
      id={id}
      className="group bg-white border border-[rgba(10,36,99,0.06)] rounded-xl p-8 lg:p-10 hover:-translate-y-1 hover:border-bright-blue hover:shadow-[0_12px_32px_rgba(10,36,99,0.08)] transition-all duration-250 relative w-full scroll-mt-[77px]"
    >
      <span className="absolute top-4 right-4 font-jetbrains text-xs font-medium text-text-muted bg-[rgba(10,36,99,0.06)] px-2 py-1 rounded">
        {num}
      </span>
      <h3 className="font-inter font-bold text-xl text-text-primary mb-2">
        {title}
      </h3>
      <p className="text-text-secondary italic text-base mb-5">
        &ldquo;{tagline}&rdquo;
      </p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-text-secondary text-[15px] leading-relaxed"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-bright-blue mt-2 shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
