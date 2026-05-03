import type { PickupServiceFeature } from "@/app/lib/data/pickup-service";

type PickupFeatureListProps = {
  features: PickupServiceFeature[];
};

export function PickupFeatureList({ features }: PickupFeatureListProps) {
  return (
    <ul className="space-y-6">
      {features.map((f) => (
        <li key={f.id}>
          <h3 className="text-[15px] font-bold tracking-tight text-foreground leading-snug">
            {f.title}
          </h3>
          <p className="mt-2 text-[13px] text-foreground/55 leading-[1.55]">
            {f.description}
          </p>
        </li>
      ))}
    </ul>
  );
}
