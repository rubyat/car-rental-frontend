import { PICKUP_SERVICE_FEATURES } from "@/app/lib/data/pickup-service";

export function PickupFeatureList() {
  return (
    <ul className="space-y-6">
      {PICKUP_SERVICE_FEATURES.map((f) => (
        <li key={f.title}>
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
