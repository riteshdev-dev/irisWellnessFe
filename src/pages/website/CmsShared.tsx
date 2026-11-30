import { useState, type ReactNode } from "react";
import { API_URL, ApiError } from "../../api/client.ts";
import { websiteAdminApi } from "../../api/website.ts";
import { Notice, Pager } from "../../components/ui.tsx";
import { cmsStyles } from "./cmsStyles.ts";

export function CmsShell({ title, eyebrow, sub, actions, children }: {
  title: string;
  eyebrow?: string;
  sub?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="cms">
      <style>{cmsStyles}</style>
      <div className="cms-top">
        <div>
          <p className="cms-eyebrow">{eyebrow ?? "Website Management"}</p>
          <h1 className="cms-title">{title}</h1>
          {sub ? <p className="cms-sub">{sub}</p> : null}
        </div>
        {actions ? <div className="cms-actions">{actions}</div> : null}
      </div>
      {children}
    </section>
  );
}

export function readableError(caught: unknown, fallback: string) {
  return caught instanceof ApiError ? caught.message : fallback;
}

export function mediaSrc(path?: string | null) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${API_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function ImageField({ folder, value, onChange, label }: {
  folder: string;
  value: string;
  onChange: (path: string) => void;
  label: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onFile(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setError("");
    try {
      const response = await websiteAdminApi.upload([...files], folder);
      const path = response.data?.items?.[0]?.path ?? "";
      if (path) onChange(path);
    } catch (caught) {
      setError(readableError(caught, "Upload failed."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <label>
      {label}
      <input className="cms-control" value={value} onChange={(event) => onChange(event.target.value)} placeholder="/website/..." />
      <input type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={(event) => void onFile(event.target.files)} />
      {busy ? <span>Uploading…</span> : null}
      {error ? <Notice tone="error">{error}</Notice> : null}
      {value ? <img src={mediaSrc(value)} alt="" style={{ marginTop: 8, maxWidth: 220, borderRadius: 10 }} /> : null}
    </label>
  );
}

export function StatusPill({ status }: { status?: unknown }) {
  const value = String(status ?? "draft");
  const cls = value === "published" ? "ok" : value === "archived" || value === "cancelled" ? "muted" : "warn";
  return <span className={`pill ${cls}`}>{value.replace("_", " ")}</span>;
}

export function ListPager({ page, total, pageSize, onPage }: { page: number; total: number; pageSize: number; onPage: (page: number) => void }) {
  return (
    <div style={{ padding: "12px 16px" }}>
      <Pager page={page} total={total} pageSize={pageSize} onPage={onPage} />
    </div>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label>{label}{children}</label>;
}
