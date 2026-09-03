import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ProjectImage } from "@/types/project";

type ProjectVisualProps = {
  image: ProjectImage;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fit?: "cover" | "contain";
};

export function ProjectVisual({
  image,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 70vw, 100vw",
  fit,
}: ProjectVisualProps) {
  const objectFit = fit ?? image.fit ?? "cover";

  return (
    <div className={cn("relative overflow-hidden bg-surface-strong", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes={sizes}
        className={
          objectFit === "contain"
            ? "h-auto w-full object-contain"
            : "h-full w-full object-cover transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.03]"
        }
      />
    </div>
  );
}
