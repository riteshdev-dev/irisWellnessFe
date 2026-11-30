import { useEffect, useMemo, useState } from "react";
import { websiteAdminApi } from "../../api/website.ts";
import { ConfirmDialog, EmptyState, Notice } from "../../components/ui.tsx";
import { toast } from "../../components/Toast.tsx";
import { CmsShell, ImageField, ListPager, StatusPill, readableError } from "./CmsShared.tsx";

type Row = Record<string, unknown>;

function draftOf(row: Row): Row {
  return (row.draft as Row) ?? {};
}

function useList(resource: string, extra: Record<string, string> = {}) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<Row[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const response = await websiteAdminApi.list(resource, { q, status, page, ...extra });
      setItems(response.data?.items ?? []);
      setTotal(response.data?.total ?? 0);
    } catch (caught) {
      setError(readableError(caught, "Records could not be loaded."));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, [q, status, page, resource, JSON.stringify(extra)]);
  return { q, setQ, status, setStatus, page, setPage, items, total, error, loading, load };
}

export function ServiceManagement() {
  return (
    <EntityManager
      title="Service Management"
      resource="services"
      folder="services"
      fields={[
        { key: "title", label: "Title" },
        { key: "slug", label: "Slug" },
        { key: "shortDescription", label: "Short description", type: "textarea" },
        { key: "detailedDescription", label: "Detailed description", type: "textarea" },
        { key: "image", label: "Image", type: "image" },
        { key: "displayOrder", label: "Display order", type: "number" },
        { key: "isActive", label: "Active", type: "checkbox" },
      ]}
    />
  );
}

export function ProgramManagement() {
  const [courses, setCourses] = useState<Array<{ id: string; title: string }>>([]);
  useEffect(() => {
    websiteAdminApi.courses().then((response) => setCourses(response.data?.items ?? [])).catch(() => undefined);
  }, []);
  return (
    <EntityManager
      title="Training Program Management"
      resource="training-programs"
      folder="programs"
      fields={[
        { key: "title", label: "Program title" },
        { key: "slug", label: "Slug" },
        { key: "shortDescription", label: "Short description", type: "textarea" },
        { key: "detailedDescription", label: "Detailed description", type: "textarea" },
        { key: "coverImage", label: "Cover image", type: "image" },
        { key: "duration", label: "Duration" },
        { key: "learningObjectives", label: "Learning objectives", type: "textarea" },
        { key: "eligibility", label: "Eligibility", type: "textarea" },
        { key: "trainingMode", label: "Training mode" },
        { key: "fee", label: "Optional fee" },
        { key: "courseId", label: "Certification course", type: "select", options: [{ value: "", label: "None" }, ...courses.map((course) => ({ value: course.id, label: course.title }))] },
        { key: "displayOrder", label: "Display order", type: "number" },
      ]}
    />
  );
}

export function CampManagement() {
  return <EventManager title="Training Camp Management" kind="camp" />;
}

export function WorkshopManagement() {
  return <EventManager title="Workshop Management" kind="workshop" />;
}

function EventManager({ title, kind }: { title: string; kind: "camp" | "workshop" }) {
  return (
    <EntityManager
      title={title}
      resource="events"
      folder="events"
      extra={{ kind }}
      defaults={{ eventKind: kind, acceptsRegistration: true }}
      fields={[
        { key: "title", label: "Event title" },
        { key: "slug", label: "Slug" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "coverImage", label: "Cover image", type: "image" },
        { key: "location", label: "Location" },
        { key: "trainingMode", label: "Training mode" },
        { key: "startAt", label: "Start date", type: "datetime" },
        { key: "endAt", label: "End date", type: "datetime" },
        { key: "registrationDeadline", label: "Registration deadline", type: "datetime" },
        { key: "seatsCapacity", label: "Seat capacity", type: "number" },
        { key: "fee", label: "Optional fee" },
        { key: "acceptsRegistration", label: "Accept registrations", type: "checkbox" },
      ]}
    />
  );
}

export function BlogManagement() {
  const [categories, setCategories] = useState<Row[]>([]);
  useEffect(() => {
    websiteAdminApi.categories().then((response) => setCategories(response.data?.items ?? [])).catch(() => undefined);
  }, []);
  return (
    <EntityManager
      title="Blog Management"
      resource="blogs"
      folder="blogs"
      fields={[
        { key: "title", label: "Title" },
        { key: "slug", label: "Slug" },
        { key: "categoryId", label: "Category", type: "select", options: [{ value: "", label: "None" }, ...categories.map((cat) => ({ value: String(cat.id), label: String(cat.name) }))] },
        { key: "coverImage", label: "Cover image", type: "image" },
        { key: "shortDescription", label: "Short description", type: "textarea" },
        { key: "content", label: "Full article (HTML)", type: "textarea" },
        { key: "authorDisplayName", label: "Author display name" },
        { key: "seoTitle", label: "SEO title" },
        { key: "seoDescription", label: "SEO description", type: "textarea" },
      ]}
    />
  );
}

export function GalleryManagement() {
  return (
    <EntityManager
      title="Gallery Management"
      resource="gallery"
      folder="gallery"
      fields={[
        { key: "title", label: "Title" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "altText", label: "Alternative text" },
        { key: "category", label: "Category" },
        { key: "image", label: "Image", type: "image" },
        { key: "displayOrder", label: "Display order", type: "number" },
      ]}
    />
  );
}

export function TestimonialManagement() {
  return (
    <EntityManager
      title="Testimonial Management"
      resource="testimonials"
      folder="testimonials"
      fields={[
        { key: "name", label: "Person name" },
        { key: "designation", label: "Professional designation" },
        { key: "content", label: "Testimonial", type: "textarea" },
        { key: "image", label: "Profile image", type: "image" },
        { key: "rating", label: "Optional rating (1-5)", type: "number" },
        { key: "displayOrder", label: "Display order", type: "number" },
        { key: "isApproved", label: "Approved", type: "checkbox" },
      ]}
    />
  );
}

export function FaqManagement() {
  return (
    <EntityManager
      title="FAQ Management"
      resource="faqs"
      fields={[
        { key: "question", label: "Question" },
        { key: "answer", label: "Answer", type: "textarea" },
        { key: "category", label: "Category" },
        { key: "displayOrder", label: "Display order", type: "number" },
        { key: "isActive", label: "Active", type: "checkbox" },
      ]}
    />
  );
}

export function BlogCategoryManagement() {
  const [form, setForm] = useState<Row>({ name: "", slug: "", description: "", isActive: true });
  const [editing, setEditing] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [items, setItems] = useState<Row[]>([]);

  async function reload() {
    const response = await websiteAdminApi.categories();
    return response.data?.items ?? [];
  }

  useEffect(() => {
    reload().then(setItems).catch(() => undefined);
  }, []);

  async function save() {
    setBusy(true);
    try {
      await websiteAdminApi.saveCategory(form, editing ?? undefined);
      toast.success(editing ? "Category updated." : "Category created.");
      setForm({ name: "", slug: "", description: "", isActive: true });
      setEditing(null);
      setItems(await reload());
    } catch (caught) {
      toast.error(readableError(caught, "Save failed."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <CmsShell title="Blog Category Management">
      <div className="cms-panel">
        <div className="cms-body">
          <div className="cms-row">
            <label>Name<input className="cms-control" value={String(form.name ?? "")} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
            <label>Slug<input className="cms-control" value={String(form.slug ?? "")} onChange={(e) => setForm({ ...form, slug: e.target.value })} /></label>
          </div>
          <label>Description<textarea value={String(form.description ?? "")} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
          <label className="cms-check"><input type="checkbox" checked={form.isActive !== false} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} /> Active</label>
          <button className="cms-btn primary" disabled={busy} onClick={() => void save()}>{editing ? "Update category" : "Add category"}</button>
        </div>
      </div>
      <div className="cms-panel">
        <table>
          <thead><tr><th>Name</th><th>Slug</th><th>Blogs</th><th>Active</th><th></th></tr></thead>
          <tbody>
            {items.map((item) => (
              <tr key={String(item.id)}>
                <td>{String(item.name)}</td>
                <td>{String(item.slug)}</td>
                <td>{String(item.blog_count ?? 0)}</td>
                <td>{item.is_active ? "Yes" : "No"}</td>
                <td>
                  <button className="cms-btn" onClick={() => { setEditing(String(item.id)); setForm({ name: item.name, slug: item.slug, description: item.description, isActive: item.is_active }); }}>Edit</button>
                  <button className="cms-btn" onClick={() => setConfirmId(String(item.id))}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {confirmId ? (
        <ConfirmDialog
          title="Delete category"
          message="Categories referenced by articles cannot be deleted."
          confirmLabel="Delete"
          busy={busy}
          onClose={() => setConfirmId(null)}
          onConfirm={() => {
            setBusy(true);
            websiteAdminApi.deleteCategory(confirmId).then(async () => {
              toast.success("Category deleted.");
              setConfirmId(null);
              setItems(await reload());
            }).catch((caught) => toast.error(readableError(caught, "Delete failed."))).finally(() => setBusy(false));
          }}
        />
      ) : null}
    </CmsShell>
  );
}

type Field = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "number" | "checkbox" | "image" | "select" | "datetime";
  options?: Array<{ value: string; label: string }>;
};

function EntityManager({
  title,
  resource,
  folder,
  fields,
  extra,
  defaults = {},
}: {
  title: string;
  resource: string;
  folder?: string;
  fields: Field[];
  extra?: Record<string, string>;
  defaults?: Row;
}) {
  const [time, setTime] = useState("");
  const extraQuery = useMemo(() => ({ ...(extra ?? {}), ...(time ? { time } : {}) }), [extra, time]);
  const activeList = useList(resource, extraQuery);
  const [form, setForm] = useState<Row>({ ...defaults });
  const [editing, setEditing] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState<{ id: string; action: "archive" | "delete" } | null>(null);

  function openCreate() {
    setEditing(null);
    setForm({ ...defaults });
    setOpen(true);
  }

  function openEdit(row: Row) {
    const draft = draftOf(row);
    setEditing(String(row.id));
    setForm({
      ...defaults,
      ...draft,
      slug: row.slug ?? draft.slug,
      displayOrder: row.display_order ?? draft.displayOrder ?? 0,
      isActive: row.is_active ?? draft.isActive ?? true,
      isApproved: row.is_approved ?? draft.isApproved ?? false,
      courseId: row.course_id ?? "",
      categoryId: row.category_id ?? "",
      eventKind: row.event_kind ?? defaults.eventKind,
      startAt: toInput(row.start_at),
      endAt: toInput(row.end_at),
      registrationDeadline: toInput(row.registration_deadline),
      seatsCapacity: row.seats_capacity ?? "",
      acceptsRegistration: row.accepts_registration ?? true,
    });
    setOpen(true);
  }

  async function save() {
    setBusy(true);
    try {
      if (editing) {
        await websiteAdminApi.update(resource, editing, form);
        toast.success("Draft saved.");
      } else {
        await websiteAdminApi.create(resource, form);
        toast.success("Record created as draft.");
      }
      setOpen(false);
      await activeList.load();
    } catch (caught) {
      toast.error(readableError(caught, "Save failed."));
    } finally {
      setBusy(false);
    }
  }

  async function publish(id: string) {
    try {
      await websiteAdminApi.publish(resource, id);
      toast.success("Published.");
      await activeList.load();
    } catch (caught) {
      toast.error(readableError(caught, "Publish failed."));
    }
  }

  return (
    <CmsShell title={title} actions={<button className="cms-btn primary" onClick={openCreate}>Add new</button>}>
      {activeList.error ? <Notice tone="error">{activeList.error}</Notice> : null}
      <div className="cms-panel">
        <div className="cms-filters">
          <input className="cms-control" placeholder="Search" value={activeList.q} onChange={(e) => { activeList.setQ(e.target.value); activeList.setPage(1); }} />
          <select className="cms-control" value={activeList.status} onChange={(e) => { activeList.setStatus(e.target.value); activeList.setPage(1); }}>
            <option value="">All statuses</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
            {resource === "events" ? <option value="cancelled">Cancelled</option> : null}
          </select>
          {resource === "events" ? (
            <select className="cms-control" value={time} onChange={(e) => { setTime(e.target.value); activeList.setPage(1); }}>
              <option value="">All dates</option>
              <option value="upcoming">Upcoming</option>
              <option value="completed">Completed</option>
            </select>
          ) : <span />}
        </div>
        {activeList.loading ? <p style={{ padding: 16 }}>Loading…</p> : activeList.items.length === 0 ? (
          <EmptyState title="No records" text="Create a draft to get started." />
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Updated</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {activeList.items.map((row) => {
                const draft = draftOf(row);
                const label = draft.title ?? draft.name ?? draft.question ?? row.slug ?? row.id;
                return (
                  <tr key={String(row.id)}>
                    <td>{String(label)}</td>
                    <td><StatusPill status={row.status} /></td>
                    <td>{String(row.updated_at ?? "").slice(0, 16).replace("T", " ")}</td>
                    <td>
                      <button className="cms-btn" onClick={() => openEdit(row)}>Edit</button>
                      <button className="cms-btn" onClick={() => void publish(String(row.id))}>Publish</button>
                      <button className="cms-btn" onClick={() => setConfirm({ id: String(row.id), action: "archive" })}>Archive</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
        <ListPager page={activeList.page} total={activeList.total} pageSize={12} onPage={activeList.setPage} />
      </div>

      {open ? (
        <div className="cms-panel">
          <div className="cms-head">
            <h2>{editing ? "Edit draft" : "Create draft"}</h2>
            <button className="cms-btn" onClick={() => setOpen(false)}>Close</button>
          </div>
          <div className="cms-body">
            {fields.map((field) => (
              <FieldInput key={field.key} field={field} form={form} setForm={setForm} folder={folder} />
            ))}
            <button className="cms-btn primary" disabled={busy} onClick={() => void save()}>Save draft</button>
          </div>
        </div>
      ) : null}

      {confirm ? (
        <ConfirmDialog
          title="Archive record"
          message="Archived records are hidden from the public website."
          confirmLabel="Archive"
          onClose={() => setConfirm(null)}
          onConfirm={() => {
            const action = resource === "events" || resource === "blogs"
              ? websiteAdminApi.status(resource, confirm.id, "archived")
              : resource === "faqs"
                ? websiteAdminApi.remove(resource, confirm.id)
                : websiteAdminApi.archive(resource, confirm.id);
            action.then(() => {
              toast.success("Updated.");
              setConfirm(null);
              void activeList.load();
            }).catch((caught) => toast.error(readableError(caught, "Action failed.")));
          }}
        />
      ) : null}
    </CmsShell>
  );
}

function toInput(value: unknown) {
  if (!value) return "";
  return String(value).slice(0, 16);
}

function FieldInput({ field, form, setForm, folder }: { field: Field; form: Row; setForm: (row: Row) => void; folder?: string }) {
  const value = form[field.key];
  if (field.type === "textarea") {
    return <label>{field.label}<textarea value={String(value ?? "")} onChange={(e) => setForm({ ...form, [field.key]: e.target.value })} /></label>;
  }
  if (field.type === "checkbox") {
    return <label className="cms-check"><input type="checkbox" checked={Boolean(value)} onChange={(e) => setForm({ ...form, [field.key]: e.target.checked })} /> {field.label}</label>;
  }
  if (field.type === "image") {
    return <ImageField folder={folder ?? "banners"} label={field.label} value={String(value ?? "")} onChange={(path) => setForm({ ...form, [field.key]: path })} />;
  }
  if (field.type === "select") {
    return (
      <label>{field.label}
        <select className="cms-control" value={String(value ?? "")} onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}>
          {(field.options ?? []).map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </label>
    );
  }
  if (field.type === "datetime") {
    return <label>{field.label}<input className="cms-control" type="datetime-local" value={String(value ?? "")} onChange={(e) => setForm({ ...form, [field.key]: e.target.value })} /></label>;
  }
  return <label>{field.label}<input className="cms-control" type={field.type === "number" ? "number" : "text"} value={String(value ?? "")} onChange={(e) => setForm({ ...form, [field.key]: field.type === "number" ? Number(e.target.value) : e.target.value })} /></label>;
}
