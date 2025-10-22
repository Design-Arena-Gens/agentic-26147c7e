export default function SectionHeading({
  overline,
  title,
  subtitle,
}: {
  overline?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10">
      {overline && (
        <div className="text-xs font-semibold uppercase tracking-wider text-brand-700 mb-2">
          {overline}
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">{title}</h2>
      {subtitle && (
        <p className="mt-2 text-gray-600 max-w-2xl">{subtitle}</p>
      )}
    </div>
  );
}
