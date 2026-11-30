import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { websiteAdminApi } from "../../api/website.ts";
import { Notice } from "../../components/ui.tsx";
import { CmsShell, readableError } from "./CmsShared.tsx";

export function WebsiteDashboardPage() {
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    websiteAdminApi.dashboard()
      .then((response) => setData((response.data ?? {}) as Record<string, unknown>))
      .catch((caught) => setError(readableError(caught, "Dashboard could not be loaded.")))
      .finally(() => setLoading(false));
  }, []);

  const cards = (data?.cards ?? {}) as Record<string, number>;
  const stats = [
    ["total_services", "Total services"],
    ["active_programs", "Active training programs"],
    ["upcoming_camps", "Upcoming training camps"],
    ["upcoming_workshops", "Upcoming workshops"],
    ["published_blogs", "Published blogs"],
    ["draft_blogs", "Draft blogs"],
    ["total_enquiries", "Total contact enquiries"],
    ["pending_enquiries", "Pending enquiries"],
    ["event_registrations", "Event registrations"],
    ["published_testimonials", "Published testimonials"],
    ["gallery_images", "Gallery images"],
  ] as const;

  return (
    <CmsShell title="Website Dashboard" sub="Live counts from PostgreSQL for public website content.">
      {error ? <Notice tone="error">{error}</Notice> : null}
      {loading ? <p>Loading website statistics…</p> : null}
      <div className="cms-grid">
        {stats.map(([key, label]) => (
          <article className="cms-card" key={key}>
            <span>{label}</span>
            <strong>{cards[key] ?? 0}</strong>
          </article>
        ))}
      </div>
      <div className="cms-panel">
        <div className="cms-head"><h2>Recent enquiries</h2><Link to="/admin/website/enquiries">View all</Link></div>
        <table>
          <thead><tr><th>Name</th><th>Subject</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>
            {((data?.recentEnquiries as Array<Record<string, unknown>>) ?? []).map((row) => (
              <tr key={String(row.id)}>
                <td>{String(row.full_name)}</td>
                <td>{String(row.subject)}</td>
                <td>{String(row.status)}</td>
                <td>{String(row.created_at).slice(0, 10)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="cms-panel">
        <div className="cms-head"><h2>Upcoming events</h2></div>
        <table>
          <thead><tr><th>Title</th><th>Kind</th><th>Start</th><th>Status</th></tr></thead>
          <tbody>
            {((data?.upcomingEvents as Array<Record<string, unknown>>) ?? []).map((row) => (
              <tr key={String(row.id)}>
                <td>{String(row.title ?? row.slug)}</td>
                <td>{String(row.event_kind)}</td>
                <td>{row.start_at ? String(row.start_at).slice(0, 10) : "—"}</td>
                <td>{String(row.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="cms-panel">
        <div className="cms-head"><h2>Recent content updates</h2></div>
        <table>
          <thead><tr><th>Type</th><th>Item</th><th>Updated</th></tr></thead>
          <tbody>
            {((data?.recentContent as Array<Record<string, unknown>>) ?? []).map((row, index) => (
              <tr key={`${row.kind}-${row.id}-${index}`}>
                <td>{String(row.kind)}</td>
                <td>{String(row.label)}</td>
                <td>{String(row.updated_at).slice(0, 16).replace("T", " ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </CmsShell>
  );
}
