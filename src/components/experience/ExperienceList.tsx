import { ExperienceItem } from "@/components/experience/ExperienceItem";
import type { ExperienceItem as ExperienceItemType } from "@/types/experience";

type ExperienceListProps = {
  items: ExperienceItemType[];
};

export function ExperienceList({ items }: ExperienceListProps) {
  return (
    <div>
      {items.map((item) => (
        <ExperienceItem key={item.id} item={item} />
      ))}
    </div>
  );
}
