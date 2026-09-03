import type { ImpactStat as ImpactStatType } from "@/data/impact";

type ImpactStatProps = {
  stat: ImpactStatType;
};

export function ImpactStat({ stat }: ImpactStatProps) {
  return (
    <div className="border-t border-border pt-6">
      <p className="t-h1">{stat.value}</p>
      <p className="t-small mt-3 max-w-[16rem] text-muted">{stat.context}</p>
    </div>
  );
}
