import { useEffect, useState } from "react";
import { websiteAdminApi } from "../../api/website.ts";
import { Notice } from "../../components/ui.tsx";
import { toast } from "../../components/Toast.tsx";
import { CmsShell, ListPager, StatusPill, readableError } from "./CmsShared.tsx";

type Row = Record<string, unknown>;

export function ContactEnquiriesPage() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<Row[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<Row | null>(null);

  async function load() {
    setError("");
    try {
      const response = await websiteAdminApi.enquiries({ q, status, page });
      setItems(response.data?.items ?? []);
      setTotal(response.data?.total ?? 0);
    } catch (caught) {
      setError(readableError(caught, "Enquiries could not be loaded."));
    }
  }

  useEffect(() => { void load(); }, [q, status, page]);

  async function save() {
    if (!selected?.id) return;
    try {
      await websiteAdminApi.updateEnquiry(String(selected.id), {
        status: selected.status,
        adminNotes: selected.admin_notes,
      });
      toast.success("Enquiry updated.");
      await load();
    } catch (caught) {
      toast.error(readableError(caught, "Update failed."));
    }
  }

  return (
    <CmsShell title="Contact Enquiries" actions={
      <button className="cms-btn" type="button" onClick={() => {
        websiteAdminApi.exportEnquiries({ q, status }).then((blob) => {
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = "contact-enquiries.csv";
          link.click();
          URL.revokeObjectURL(url);
        }).catch((caught) => toast.error(readableError(caught, "Export failed.")));
      }}>Export CSV</button>
    }>
      {error ? <Notice tone="error">{error}</Notice> : null}
      <div className="cms-panel">
        <div className="cms-filters">
          <input className="cms-control" placeholder="Search name, email, subject" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
          <select className="cms-control" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            <option value="">All statuses</option>
            <option value="new">New</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Subject</th><th>Status</th><th>Date</th><th></th></tr></thead>
          <tbody>
            {items.map((row) => (
              <tr key={String(row.id)}>
                <td>{String(row.full_name)}</td>
                <td>{String(row.email)}</td>
                <td>{String(row.subject)}</td>
                <td><StatusPill status={row.status} /></td>
                <td>{String(row.created_at).slice(0, 10)}</td>
                <td><button className="cms-btn" onClick={() => setSelected(row)}>View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <ListPager page={page} total={total} pageSize={12} onPage={setPage} />
      </div>
      {selected ? (
        <div className="cms-panel">
          <div className="cms-head"><h2>{String(selected.full_name)}</h2><button className="cms-btn" onClick={() => setSelected(null)}>Close</button></div>
          <div className="cms-body">
            <p>{String(selected.email)} · {String(selected.phone || "No phone")}</p>
            <p>{String(selected.message)}</p>
            <label>Status
              <select className="cms-control" value={String(selected.status)} onChange={(e) => setSelected({ ...selected, status: e.target.value })}>
                <option value="new">New</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </label>
            <label>Internal notes<textarea value={String(selected.admin_notes ?? "")} onChange={(e) => setSelected({ ...selected, admin_notes: e.target.value })} /></label>
            <button className="cms-btn primary" onClick={() => void save()}>Save</button>
          </div>
        </div>
      ) : null}
    </CmsShell>
  );
}

export function EventRegistrationsPage() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [eventId, setEventId] = useState("");
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<Row[]>([]);
  const [total, setTotal] = useState(0);
  const [events, setEvents] = useState<Row[]>([]);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<Row | null>(null);

  useEffect(() => {
    websiteAdminApi.list("events", { pageSize: 50 }).then((response) => setEvents(response.data?.items ?? [])).catch(() => undefined);
  }, []);

  async function load() {
    try {
      const response = await websiteAdminApi.registrations({ q, status, eventId, page });
      setItems(response.data?.items ?? []);
      setTotal(response.data?.total ?? 0);
    } catch (caught) {
      setError(readableError(caught, "Registrations could not be loaded."));
    }
  }
  useEffect(() => { void load(); }, [q, status, eventId, page]);

  return (
    <CmsShell title="Event Registrations" actions={
      <button className="cms-btn" type="button" onClick={() => {
        websiteAdminApi.exportRegistrations({ q, status, eventId }).then((blob) => {
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = "event-registrations.csv";
          link.click();
          URL.revokeObjectURL(url);
        }).catch((caught) => toast.error(readableError(caught, "Export failed.")));
      }}>Export CSV</button>
    }>
      {error ? <Notice tone="error">{error}</Notice> : null}
      <div className="cms-panel">
        <div className="cms-filters">
          <input className="cms-control" placeholder="Search participants" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
          <select className="cms-control" value={eventId} onChange={(e) => { setEventId(e.target.value); setPage(1); }}>
            <option value="">All events</option>
            {events.map((event) => (
              <option key={String(event.id)} value={String(event.id)}>
                {String((event.draft as Row)?.title ?? event.slug)}
              </option>
            ))}
          </select>
          <select className="cms-control" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Event</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {items.map((row) => (
              <tr key={String(row.id)}>
                <td>{String(row.full_name)}</td>
                <td>{String(row.email)}</td>
                <td>{String(row.event_title)}</td>
                <td><StatusPill status={row.status} /></td>
                <td>
                  <button className="cms-btn" onClick={() => setSelected(row)}>View</button>
                  <button className="cms-btn" onClick={() => websiteAdminApi.updateRegistration(String(row.id), "confirmed").then(() => { toast.success("Confirmed"); void load(); })}>Confirm</button>
                  <button className="cms-btn" onClick={() => websiteAdminApi.updateRegistration(String(row.id), "cancelled").then(() => { toast.success("Cancelled"); void load(); })}>Cancel</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <ListPager page={page} total={total} pageSize={12} onPage={setPage} />
      </div>
      {selected ? (
        <div className="cms-panel">
          <div className="cms-head"><h2>Registration details</h2><button className="cms-btn" onClick={() => setSelected(null)}>Close</button></div>
          <div className="cms-body">
            <p>{String(selected.full_name)} · {String(selected.email)} · {String(selected.phone || "No phone")}</p>
            <p>{String(selected.notes || "No notes")}</p>
          </div>
        </div>
      ) : null}
    </CmsShell>
  );
}
