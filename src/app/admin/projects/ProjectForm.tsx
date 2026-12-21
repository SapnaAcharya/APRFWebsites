import Field from "../Field";
import SaveForm from "../SaveForm";
import ImagePicker from "../ImagePicker";
import type { SaveState } from "../content-actions";
import { PROJECT_STAGE_NAMES, type ProjectStatus } from "@/lib/admin/projects";
import { getResearchAreaTitles } from "@/lib/admin/research-areas";
import { PUBLICATION_DOMAINS } from "@/data/publications";

type ProjectRecord = {
  id: number;
  title: string;
  slug: string;
  description: string;
  summary: string | null;
  objectives: string | null;
  domain: string | null;
  topic: string | null;
  stage: number | null;
  partners: string | null;
  coverId: number | null;
  status: string;
  startDate: Date | null;
  endDate: Date | null;
  isPublished: boolean;
};

/** The fields of one project, for adding and editing. Checked again on the server (project-actions.ts). */
export default async function ProjectForm({
  action,
  project,
  images,
}: {
  action: (state: SaveState, formData: FormData) => Promise<SaveState>;
  project: ProjectRecord | null;
  images: { id: number; path: string; originalName: string; altText: string | null }[];
}) {
  // research areas from Admin → Policy Research (plus this project's, if now hidden)
  const topics = await getResearchAreaTitles(project?.topic);
  const prefix = project ? `project-${project.id}` : "project-new";
  const dateValue = (date: Date | null) => date?.toISOString().slice(0, 10) ?? "";

  return (
    <SaveForm action={action} submitLabel={project ? "Save project" : "Create project"} className="admin-editor-form">
      {project && <input type="hidden" name="id" value={project.id} />}

      <fieldset className="admin-fieldset">
        <legend>About the project</legend>
        <Field id={`${prefix}-title`} name="title" label="Project title" kind="text" value={project?.title ?? ""} required />
        <Field
          id={`${prefix}-slug`}
          name="slug"
          label="Page address"
          kind="text"
          value={project?.slug ?? ""}
          help="The end of the project's page address: /projects/page-address. Lowercase letters, numbers and hyphens. Leave blank to create one from the title."
        />
        <Field id={`${prefix}-summary`} name="summary" label="Short summary" kind="textarea" value={project?.summary ?? ""} />
        <Field id={`${prefix}-description`} name="description" label="Description" kind="textarea" value={project?.description ?? ""} required />
        <Field
          id={`${prefix}-objectives`}
          name="objectives"
          label="Objectives or additional details"
          kind="textarea"
          value={project?.objectives ?? ""}
        />
        <Field id={`${prefix}-partners`} name="partners" label="Partners" kind="lines" value={project?.partners ?? ""} help="One partner per line, exactly as credited." />
      </fieldset>

      <fieldset className="admin-fieldset">
        <legend>Research area</legend>
        <div className="admin-field-row">
          <div className="admin-field">
            <label htmlFor={`${prefix}-domain`}>Research domain</label>
            <select id={`${prefix}-domain`} name="domain" defaultValue={project?.domain ?? ""}>
              <option value="">Not assigned</option>
              <option value="Economic">Economic</option>
              <option value="Social">Social</option>
              <option value="Environmental">Environmental</option>
            </select>
          </div>
          <div className="admin-field">
            <label htmlFor={`${prefix}-topic`}>Research area</label>
            <select id={`${prefix}-topic`} name="topic" defaultValue={project?.topic ?? ""} aria-describedby={`${prefix}-topic-help`}>
              <option value="">None</option>
              {PUBLICATION_DOMAINS.map((domain) => (
                <optgroup key={domain} label={domain}>
                  {topics[domain].map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <small id={`${prefix}-topic-help`} className="admin-help">
              Must belong to the research domain chosen beside it.
            </small>
          </div>
        </div>
      </fieldset>

      <fieldset className="admin-fieldset">
        <legend>Progress and dates</legend>
        <div className="admin-field-row">
          <div className="admin-field">
            <label htmlFor={`${prefix}-status`}>Project status</label>
            <select id={`${prefix}-status`} name="status" defaultValue={(project?.status as ProjectStatus | undefined) ?? "ONGOING"}>
              <option value="ONGOING">Ongoing</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>
          <div className="admin-field">
            <label htmlFor={`${prefix}-stage`}>Stage reached (ongoing projects)</label>
            <select id={`${prefix}-stage`} name="stage" defaultValue={project?.stage?.toString() ?? ""} aria-describedby={`${prefix}-stage-help`}>
              <option value="">Not specified</option>
              {PROJECT_STAGE_NAMES.map((name, i) => (
                <option key={name} value={i + 1}>
                  Stage {i + 1}: {name}
                </option>
              ))}
            </select>
            <small id={`${prefix}-stage-help`} className="admin-help">
              The step of “How we work” shown on the Ongoing Projects page. Ignored for completed projects.
            </small>
          </div>
        </div>
        <div className="admin-field-row">
          <div className="admin-field">
            <label htmlFor={`${prefix}-start`}>Start date</label>
            <input id={`${prefix}-start`} name="startDate" type="date" defaultValue={dateValue(project?.startDate ?? null)} />
          </div>
          <div className="admin-field">
            <label htmlFor={`${prefix}-end`}>End date</label>
            <input id={`${prefix}-end`} name="endDate" type="date" defaultValue={dateValue(project?.endDate ?? null)} />
          </div>
        </div>
      </fieldset>

      <ImagePicker
        id={`${prefix}-cover`}
        name="coverId"
        legend="Cover image"
        help="Shown on the project card and page. Choose from the gallery, or upload a new photo here."
        noneTile="No image"
        noneLabel="No cover image"
        images={images}
        chosen={project?.coverId ?? null}
      />

      <fieldset className="admin-fieldset">
        <legend>On the website</legend>
        <label className="admin-check">
          <input type="checkbox" name="isPublished" defaultChecked={project?.isPublished ?? false} />
          Publish on the website
        </label>
        <small className="admin-help">Leave unticked to keep it as a draft while the content is prepared.</small>
      </fieldset>
    </SaveForm>
  );
}
