import { cn } from "@/lib/utils";

interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  id?: string;
}

export function SectionContainer({
  children,
  className,
  as: Component = "section",
  id,
}: SectionContainerProps) {
  return (
    <Component id={id} className={cn("container mx-auto px-4 md:px-6", className)}>
      {children}
    </Component>
  );
}
