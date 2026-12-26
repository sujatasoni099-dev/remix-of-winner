type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
};

export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="flex max-w-3xl flex-col gap-2">
      <p className="font-mono text-xs font-semibold uppercase tracking-[.16em] text-gold">{eyebrow}</p>
      <h2 id={id} className="font-headline text-4xl font-medium leading-tight text-foreground sm:text-5xl">
        {title}
      </h2>
      {description ? <p className="max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p> : null}
    </div>
  );
}