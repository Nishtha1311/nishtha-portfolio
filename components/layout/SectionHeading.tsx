export default function SectionHeading({
  title,
  subtitle,
  emoji,
}: {
  title: string;
  subtitle?: string;
  emoji?: string;
}) {
  return (
    <div className="mb-10">
      <h2 className="text-4xl font-normal md:text-[52px] md:leading-tight">
        {title}
        {emoji && (
          <span aria-hidden="true" className="ml-3">
            {emoji}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm uppercase tracking-wide text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}
