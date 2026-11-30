import { request, requestBlob, uploadForm } from "./client.ts";

function query(params: Record<string, string | number | undefined>) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") search.set(key, String(value));
  }
  const text = search.toString();
  return text ? `?${text}` : "";
}

const base = "/api/admin/website";

export const websiteAdminApi = {
  dashboard: () => request<Record<string, unknown>>(`${base}/dashboard`),
  settings: () => request<Record<string, unknown>>(`${base}/settings`),
  saveSettings: (body: unknown) => request(`${base}/settings`, { method: "PUT", body: JSON.stringify(body) }),
  publishSettings: () => request(`${base}/settings/publish`, { method: "POST" }),
  page: (slug: string) => request<Record<string, unknown>>(`${base}/pages/${slug}`),
  saveHome: (body: unknown) => request(`${base}/pages/home`, { method: "PUT", body: JSON.stringify(body) }),
  saveAbout: (body: unknown) => request(`${base}/pages/about`, { method: "PUT", body: JSON.stringify(body) }),
  saveLegal: (slug: string, body: unknown) => request(`${base}/pages/${slug}`, { method: "PUT", body: JSON.stringify(body) }),
  publishPage: (slug: string) => request(`${base}/pages/${slug}/publish`, { method: "POST" }),
  unpublishPage: (slug: string) => request(`${base}/pages/${slug}/unpublish`, { method: "POST" }),
  list: (resource: string, params: Record<string, string | number | undefined> = {}) =>
    request<{ items: Array<Record<string, unknown>>; total: number; page: number; pageSize: number }>(`${base}/${resource}${query(params)}`),
  get: (resource: string, id: string) => request<Record<string, unknown>>(`${base}/${resource}/${id}`),
  create: (resource: string, body: unknown) => request(`${base}/${resource}`, { method: "POST", body: JSON.stringify(body) }),
  update: (resource: string, id: string, body: unknown) => request(`${base}/${resource}/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  publish: (resource: string, id: string) => request(`${base}/${resource}/${id}/publish`, { method: "POST" }),
  archive: (resource: string, id: string) => request(`${base}/${resource}/${id}/archive`, { method: "POST" }),
  status: (resource: string, id: string, status: string) =>
    request(`${base}/${resource}/${id}/status`, { method: "POST", body: JSON.stringify({ status }) }),
  remove: (resource: string, id: string) => request(`${base}/${resource}/${id}`, { method: "DELETE" }),
  courses: () => request<{ items: Array<{ id: string; title: string; status: string }> }>(`${base}/courses`),
  categories: () => request<{ items: Array<Record<string, unknown>> }>(`${base}/blog-categories`),
  saveCategory: (body: unknown, id?: string) =>
    request(id ? `${base}/blog-categories/${id}` : `${base}/blog-categories`, {
      method: id ? "PATCH" : "POST",
      body: JSON.stringify(body),
    }),
  deleteCategory: (id: string) => request(`${base}/blog-categories/${id}`, { method: "DELETE" }),
  enquiries: (params: Record<string, string | number | undefined> = {}) =>
    request<{ items: Array<Record<string, unknown>>; total: number; page: number; pageSize: number }>(`${base}/enquiries${query(params)}`),
  updateEnquiry: (id: string, body: unknown) => request(`${base}/enquiries/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  exportEnquiries: (params: Record<string, string | undefined> = {}) =>
    requestBlob(`${base}/enquiries/export${query(params)}`),
  registrations: (params: Record<string, string | number | undefined> = {}) =>
    request<{ items: Array<Record<string, unknown>>; total: number; page: number; pageSize: number }>(`${base}/registrations${query(params)}`),
  updateRegistration: (id: string, status: string) =>
    request(`${base}/registrations/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),
  exportRegistrations: (params: Record<string, string | undefined> = {}) =>
    requestBlob(`${base}/registrations/export${query(params)}`),
  upload: (files: File[], folder: string) => {
    const body = new FormData();
    body.set("folder", folder);
    files.forEach((file) => body.append("images", file));
    return uploadForm<{ items: Array<{ path: string }> }>(`${base}/media`, body);
  },
};
