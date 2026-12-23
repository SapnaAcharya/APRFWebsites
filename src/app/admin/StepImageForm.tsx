import Image from "next/image";
import StepIconThumb from "./StepIconThumb";
import SaveForm from "./SaveForm";
import { saveStepImage } from "./step-image-actions";
import type { MediaItem } from "@/lib/admin/media";

/** Choose a photo for one "How APRF works" step, or keep the drawn icon. */
export default function StepImageForm({
  id,
  stepKey,
  library,
  chosenId,
}: {
  id: number;
  stepKey: string;
  library: MediaItem[];
  chosenId: number | null;
}) {
  const images = library.filter((m) => m.mimeType.startsWith("image/"));
  const chosen = images.find((m) => m.id === chosenId);

  return (
    <SaveForm action={saveStepImage} submitLabel="Save image">
      <input type="hidden" name="id" value={id} />
      <fieldset className="admin-picker">
        <legend>Step image</legend>
        <small className="admin-help">
          Shown in the step&apos;s circle instead of the drawn icon. Use a square photo or logo. Upload more under Media.
        </small>
        <div className="admin-picker-options">
          <label className="admin-picker-option">
            <input type="radio" name="media" value="icon" defaultChecked={!chosen} />
            <span className="admin-picker-none" aria-hidden="true">
              <StepIconThumb stepKey={stepKey} />
            </span>
            <span>Drawn icon (default)</span>
          </label>
          {images.map((item) => (
            <label key={item.id} className="admin-picker-option">
              <input type="radio" name="media" value={item.id} defaultChecked={item.id === chosen?.id} />
              <Image src={item.path} alt="" width={item.width ?? 320} height={item.height ?? 200} sizes="200px" />
              <span>{item.altText || item.originalName}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </SaveForm>
  );
}
