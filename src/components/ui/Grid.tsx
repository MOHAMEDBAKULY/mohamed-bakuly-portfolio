import { cn } from "@/lib/utils";

type GridProps = {
  children: React.ReactNode;
  className?: string;
};

export function Grid({ children, className }: GridProps) {
  return <div className={cn("editorial-grid", className)}>{children}</div>;
}
