import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto",
        className
      )}
    >
      {children}
    </div>
  );
}

interface BentoCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  content?: ReactNode;
  className?: string;
  colSpan?: 1 | 2 | 3;
  rowSpan?: 1 | 2;
}

export function BentoCard({
  title,
  description,
  icon,
  content,
  className,
  colSpan = 1,
  rowSpan = 1,
}: BentoCardProps) {
  const colClass = {
    1: "",
    2: "md:col-span-2",
    3: "md:col-span-2 lg:col-span-3",
  }[colSpan];

  const rowClass = {
    1: "",
    2: "row-span-2",
  }[rowSpan];

  return (
    <div className={cn(colClass, rowClass, className)}>
      <div className="flex flex-col gap-3 h-full">
        {icon && (
          <div className="flex items-center gap-2 text-amber-400">{icon}</div>
        )}
        <h3 className="text-lg font-semibold text-white leading-tight">
          {title}
        </h3>
        <p className="text-sm text-zinc-400 leading-relaxed">{description}</p>
        {content && <div className="mt-auto">{content}</div>}
      </div>
    </div>
  );
}
