import Image from "next/image";
import { WorkIcon } from "@/components/home/HowWeWork";
import { stepIconName } from "@/lib/admin/step-images";

/** What a "How APRF works" step shows now: its chosen photo, or the drawn icon. */
export default function StepIconThumb({ stepKey, image }: { stepKey: string; image?: string }) {
  return (
    <span className="admin-step-thumb" aria-hidden="true">
      {image ? (
        <Image src={image} alt="" width={96} height={96} sizes="48px" />
      ) : (
        <svg viewBox="0 0 48 48">
          <WorkIcon name={stepIconName(stepKey)} />
        </svg>
      )}
    </span>
  );
}
