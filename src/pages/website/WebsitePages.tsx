import { useEffect, useState } from "react";
import { websiteAdminApi } from "../../api/website.ts";
import { Notice } from "../../components/ui.tsx";
import { toast } from "../../components/Toast.tsx";
import { CmsShell, ImageField, readableError } from "./CmsShared.tsx";

type Json = Record<string, unknown>;

function usePage(slug: string) {
  const [draft, setDraft] = useState<Json>({});
  const [meta, setMeta] = useState<Json>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const response = await websiteAdminApi.page(slug);
      const data = (response.data ?? {}) as Json;
      setMeta(data);
      setDraft((data.draft as Json) ?? {});
    } catch (caught) {
      setError(readableError(caught, "Page could not be loaded."));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, [slug]);
  return { draft, setDraft, meta, error, loading, busy, setBusy, setError, load };
}

export function HomePageManagement() {
  const state = usePage("home");
  const hero = (state.draft.hero as Json) ?? {};
  const about = (state.draft.about as Json) ?? {};
  const why = (state.draft.whyChoose as Json) ?? {};
  const cta = (state.draft.contactCta as Json) ?? {};
  const visibility = (state.draft.sectionVisibility as Json) ?? {};

  function setHero(patch: Json) { state.setDraft({ ...state.draft, hero: { ...hero, ...patch } }); }
  function setAbout(patch: Json) { state.setDraft({ ...state.draft, about: { ...about, ...patch } }); }
  function setCta(patch: Json) { state.setDraft({ ...state.draft, contactCta: { ...cta, ...patch } }); }

  async function save() {
    state.setBusy(true);
    try {
      await websiteAdminApi.saveHome(state.draft);
      toast.success("Home draft saved.");
      await state.load();
    } catch (caught) {
      state.setError(readableError(caught, "Save failed."));
    } finally {
      state.setBusy(false);
    }
  }

  async function publish() {
    state.setBusy(true);
    try {
      await websiteAdminApi.saveHome(state.draft);
      await websiteAdminApi.publishPage("home");
      toast.success("Home page published.");
      await state.load();
    } catch (caught) {
      state.setError(readableError(caught, "Publish failed."));
    } finally {
      state.setBusy(false);
    }
  }

  const items = Array.isArray(why.items) ? why.items as Array<Json> : [];

  return (
    <CmsShell title="Home Page Management" sub="Edit the published homepage without replacing it until you publish."
      actions={
        <>
          <button className="cms-btn" disabled={state.busy} onClick={() => void save()}>Save draft</button>
          <button className="cms-btn primary" disabled={state.busy} onClick={() => void publish()}>Publish</button>
        </>
      }
    >
      {state.error ? <Notice tone="error">{state.error}</Notice> : null}
      {state.loading ? <p>Loading…</p> : (
        <>
          <div className="cms-panel">
            <div className="cms-head"><h2>Hero</h2></div>
            <div className="cms-body">
              <label>Heading<input className="cms-control" value={String(hero.heading ?? "")} onChange={(e) => setHero({ heading: e.target.value })} /></label>
              <label>Description<textarea value={String(hero.description ?? "")} onChange={(e) => setHero({ description: e.target.value })} /></label>
              <div className="cms-row">
                <label>Explore button<input className="cms-control" value={String(hero.exploreLabel ?? "")} onChange={(e) => setHero({ exploreLabel: e.target.value })} /></label>
                <label>Certify button<input className="cms-control" value={String(hero.certifyLabel ?? "")} onChange={(e) => setHero({ certifyLabel: e.target.value })} /></label>
              </div>
              <ImageField folder="banners" label="Hero banner image" value={String(hero.image ?? "")} onChange={(image) => setHero({ image })} />
            </div>
          </div>
          <div className="cms-panel">
            <div className="cms-head"><h2>About summary</h2></div>
            <div className="cms-body">
              <label>Summary<textarea value={String(about.summary ?? "")} onChange={(e) => setAbout({ summary: e.target.value })} /></label>
              <label>Button label<input className="cms-control" value={String(about.buttonLabel ?? "")} onChange={(e) => setAbout({ buttonLabel: e.target.value })} /></label>
              <ImageField folder="banners" label="About image" value={String(about.image ?? "")} onChange={(image) => setAbout({ image })} />
            </div>
          </div>
          <div className="cms-panel">
            <div className="cms-head"><h2>Why Choose Us</h2></div>
            <div className="cms-body">
              <label>Heading<input className="cms-control" value={String(why.heading ?? "")} onChange={(e) => state.setDraft({ ...state.draft, whyChoose: { ...why, heading: e.target.value } })} /></label>
              {items.map((item, index) => (
                <div className="cms-row" key={index}>
                  <input className="cms-control" value={String(item.title ?? "")} onChange={(e) => {
                    const next = items.slice();
                    next[index] = { ...item, title: e.target.value };
                    state.setDraft({ ...state.draft, whyChoose: { ...why, items: next } });
                  }} />
                  <input className="cms-control" value={String(item.description ?? "")} onChange={(e) => {
                    const next = items.slice();
                    next[index] = { ...item, description: e.target.value };
                    state.setDraft({ ...state.draft, whyChoose: { ...why, items: next } });
                  }} />
                </div>
              ))}
            </div>
          </div>
          <div className="cms-panel">
            <div className="cms-head"><h2>Contact CTA</h2></div>
            <div className="cms-body">
              <label>Heading<input className="cms-control" value={String(cta.heading ?? "")} onChange={(e) => setCta({ heading: e.target.value })} /></label>
              <label>Description<textarea value={String(cta.description ?? "")} onChange={(e) => setCta({ description: e.target.value })} /></label>
              <label>Button label<input className="cms-control" value={String(cta.buttonLabel ?? "")} onChange={(e) => setCta({ buttonLabel: e.target.value })} /></label>
            </div>
          </div>
          <div className="cms-panel">
            <div className="cms-head"><h2>Section visibility</h2></div>
            <div className="cms-body">
              {Object.keys(visibility).map((key) => (
                <label className="cms-check" key={key}>
                  <input type="checkbox" checked={Boolean(visibility[key])} onChange={(e) => state.setDraft({
                    ...state.draft,
                    sectionVisibility: { ...visibility, [key]: e.target.checked },
                  })} />
                  {key}
                </label>
              ))}
            </div>
          </div>
          <div className="cms-preview">
            <p className="cms-eyebrow">Preview</p>
            <h3>{String(hero.heading ?? "")}</h3>
            <p>{String(hero.description ?? "")}</p>
          </div>
          <p className="cms-sub">Status: {String(state.meta.status ?? "draft")}{state.meta.hasUnpublishedChanges ? " · unpublished changes" : ""}</p>
        </>
      )}
    </CmsShell>
  );
}

export function AboutPageManagement() {
  const state = usePage("about");
  const values = Array.isArray(state.draft.values) ? state.draft.values as Array<Json> : [];

  async function save(publish = false) {
    state.setBusy(true);
    try {
      await websiteAdminApi.saveAbout(state.draft);
      if (publish) await websiteAdminApi.publishPage("about");
      toast.success(publish ? "About page published." : "About draft saved.");
      await state.load();
    } catch (caught) {
      state.setError(readableError(caught, "Save failed."));
    } finally {
      state.setBusy(false);
    }
  }

  return (
    <CmsShell title="About Us Management" actions={
      <>
        <button className="cms-btn" disabled={state.busy} onClick={() => void save(false)}>Save draft</button>
        <button className="cms-btn primary" disabled={state.busy} onClick={() => void save(true)}>Publish</button>
      </>
    }>
      {state.error ? <Notice tone="error">{state.error}</Notice> : null}
      <div className="cms-panel"><div className="cms-body">
        <label>Introduction<textarea value={String(state.draft.introduction ?? "")} onChange={(e) => state.setDraft({ ...state.draft, introduction: e.target.value })} /></label>
        <label>Mission<textarea value={String(state.draft.mission ?? "")} onChange={(e) => state.setDraft({ ...state.draft, mission: e.target.value })} /></label>
        <label>Vision<textarea value={String(state.draft.vision ?? "")} onChange={(e) => state.setDraft({ ...state.draft, vision: e.target.value })} /></label>
        <label>Company history<textarea value={String(state.draft.history ?? "")} onChange={(e) => state.setDraft({ ...state.draft, history: e.target.value })} /></label>
        <ImageField folder="banners" label="Company image" value={String(state.draft.image ?? "")} onChange={(image) => state.setDraft({ ...state.draft, image })} />
        {values.map((item, index) => (
          <div className="cms-row" key={index}>
            <input className="cms-control" value={String(item.title ?? "")} onChange={(e) => {
              const next = values.slice(); next[index] = { ...item, title: e.target.value }; state.setDraft({ ...state.draft, values: next });
            }} />
            <input className="cms-control" value={String(item.description ?? "")} onChange={(e) => {
              const next = values.slice(); next[index] = { ...item, description: e.target.value }; state.setDraft({ ...state.draft, values: next });
            }} />
          </div>
        ))}
      </div></div>
    </CmsShell>
  );
}

export function LegalPageManagement() {
  const [slug, setSlug] = useState("privacy");
  const state = usePage(slug);

  async function save(publish = false) {
    state.setBusy(true);
    try {
      await websiteAdminApi.saveLegal(slug, { ...state.draft, title: state.draft.title ?? (slug === "privacy" ? "Privacy Policy" : "Terms and Conditions") });
      if (publish) await websiteAdminApi.publishPage(slug);
      toast.success(publish ? "Legal page published." : "Legal draft saved.");
      await state.load();
    } catch (caught) {
      state.setError(readableError(caught, "Save failed."));
    } finally {
      state.setBusy(false);
    }
  }

  return (
    <CmsShell title="Legal Page Management" sub="Placeholder legal text is not a legally binding policy until approved content is published."
      actions={
        <>
          <button className="cms-btn" disabled={state.busy} onClick={() => void save(false)}>Save draft</button>
          <button className="cms-btn primary" disabled={state.busy} onClick={() => void save(true)}>Publish</button>
        </>
      }
    >
      <select className="cms-control" style={{ maxWidth: 280 }} value={slug} onChange={(e) => setSlug(e.target.value)}>
        <option value="privacy">Privacy Policy</option>
        <option value="terms">Terms and Conditions</option>
      </select>
      {state.error ? <Notice tone="error">{state.error}</Notice> : null}
      <div className="cms-panel"><div className="cms-body">
        <label>SEO title<input className="cms-control" value={String(state.draft.seoTitle ?? "")} onChange={(e) => state.setDraft({ ...state.draft, seoTitle: e.target.value })} /></label>
        <label>SEO description<textarea value={String(state.draft.seoDescription ?? "")} onChange={(e) => state.setDraft({ ...state.draft, seoDescription: e.target.value })} /></label>
        <label>Body (HTML)<textarea style={{ minHeight: 280 }} value={String(state.draft.body ?? "")} onChange={(e) => state.setDraft({ ...state.draft, body: e.target.value })} /></label>
        <div className="cms-preview" dangerouslySetInnerHTML={{ __html: String(state.draft.body ?? "") }} />
      </div></div>
    </CmsShell>
  );
}

export function WebsiteSettingsPage() {
  const [draft, setDraft] = useState<Json>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const response = await websiteAdminApi.settings();
      const data = (response.data ?? {}) as Json;
      setDraft((data.draft_json as Json) ?? {});
    } catch (caught) {
      setError(readableError(caught, "Settings could not be loaded."));
    }
  }
  useEffect(() => { void load(); }, []);

  const social = (draft.social as Json) ?? {};
  function set(key: string, value: unknown) { setDraft({ ...draft, [key]: value }); }

  async function save(publish = false) {
    setBusy(true);
    try {
      await websiteAdminApi.saveSettings(draft);
      if (publish) await websiteAdminApi.publishSettings();
      toast.success(publish ? "Settings published." : "Settings draft saved.");
      await load();
    } catch (caught) {
      setError(readableError(caught, "Save failed."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <CmsShell title="Website Settings" sub="Public branding, contact details, and default SEO. Do not store secrets here."
      actions={
        <>
          <button className="cms-btn" disabled={busy} onClick={() => void save(false)}>Save draft</button>
          <button className="cms-btn primary" disabled={busy} onClick={() => void save(true)}>Publish</button>
        </>
      }
    >
      {error ? <Notice tone="error">{error}</Notice> : null}
      <div className="cms-panel"><div className="cms-body">
        <div className="cms-row">
          <label>Website name<input className="cms-control" value={String(draft.websiteName ?? "")} onChange={(e) => set("websiteName", e.target.value)} /></label>
          <label>Copyright text<input className="cms-control" value={String(draft.copyrightText ?? "")} onChange={(e) => set("copyrightText", e.target.value)} /></label>
        </div>
        <ImageField folder="branding" label="Logo" value={String(draft.logo ?? "")} onChange={(logo) => set("logo", logo)} />
        <ImageField folder="branding" label="Favicon" value={String(draft.favicon ?? "")} onChange={(favicon) => set("favicon", favicon)} />
        <div className="cms-row">
          <label>Email<input className="cms-control" value={String(draft.email ?? "")} onChange={(e) => set("email", e.target.value)} /></label>
          <label>Phone<input className="cms-control" value={String(draft.phone ?? "")} onChange={(e) => set("phone", e.target.value)} /></label>
        </div>
        <label>Address<input className="cms-control" value={String(draft.address ?? "")} onChange={(e) => set("address", e.target.value)} /></label>
        <label>Business hours<input className="cms-control" value={String(draft.businessHours ?? "")} onChange={(e) => set("businessHours", e.target.value)} /></label>
        <label>Footer description<textarea value={String(draft.footerDescription ?? "")} onChange={(e) => set("footerDescription", e.target.value)} /></label>
        {(["facebook", "instagram", "linkedin", "youtube"] as const).map((key) => (
          <label key={key}>{key}<input className="cms-control" value={String(social[key] ?? "")} onChange={(e) => set("social", { ...social, [key]: e.target.value })} /></label>
        ))}
        <label>Default SEO title<input className="cms-control" value={String(draft.seoTitle ?? "")} onChange={(e) => set("seoTitle", e.target.value)} /></label>
        <label>Default SEO description<textarea value={String(draft.seoDescription ?? "")} onChange={(e) => set("seoDescription", e.target.value)} /></label>
        <ImageField folder="branding" label="Default social sharing image" value={String(draft.defaultShareImage ?? "")} onChange={(defaultShareImage) => set("defaultShareImage", defaultShareImage)} />
      </div></div>
    </CmsShell>
  );
}
