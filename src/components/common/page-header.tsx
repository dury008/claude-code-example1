import { cn } from "@/lib/utils";

interface PageHeaderProps {
  heading: string;
  subheading?: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageHeader({
  heading,
  subheading,
  className,
  children,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        "flex flex-col gap-2 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-16",
        className
      )}
    >
      <h1 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:text-6xl">
        {heading}
      </h1>
      {subheading && (
        <p className="max-w-[750px] text-lg text-muted-foreground sm:text-xl">
          {subheading}
        </p>
      )}
      {children}
    </section>
  );
}
