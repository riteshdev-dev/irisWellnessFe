export const cmsStyles = `
.cms { width:100%; min-width:0; color:#172e2b; font-family:Inter, ui-sans-serif, system-ui, sans-serif; font-size:14px; }
.cms * { box-sizing:border-box; }
.cms h1,.cms h2,.cms h3,.cms p { margin:0; font-family:inherit; }
.cms-top { display:flex; justify-content:space-between; gap:16px; align-items:flex-start; margin-bottom:22px; flex-wrap:wrap; }
.cms-eyebrow { color:#548078; font-size:11px; font-weight:750; letter-spacing:.11em; text-transform:uppercase; margin-bottom:7px; }
.cms-title { font-size:28px; font-weight:760; letter-spacing:-.04em; color:#142e29; }
.cms-sub { margin-top:6px; color:#788782; font-size:13px; max-width:62ch; }
.cms-actions { display:flex; gap:8px; flex-wrap:wrap; }
.cms-btn { border:1px solid #d9e5de; background:#fff; color:#275e4a; padding:9px 14px; border-radius:9px; font-size:12px; font-weight:750; cursor:pointer; }
.cms-btn:hover { background:#f0f7f2; }
.cms-btn.primary { border:0; background:#236c4f; color:#fff; }
.cms-btn.primary:hover { background:#1c5840; }
.cms-btn:disabled { opacity:.6; cursor:not-allowed; }
.cms-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:12px; margin-bottom:18px; }
.cms-card { background:#fff; border:1px solid #e3e9e5; border-radius:14px; padding:16px 18px; }
.cms-card span { display:block; font-size:12px; color:#71827c; }
.cms-card strong { display:block; margin-top:6px; font-size:24px; letter-spacing:-.03em; }
.cms-panel { background:#fff; border:1px solid #e3e9e5; border-radius:16px; overflow:hidden; }
.cms-panel + .cms-panel { margin-top:16px; }
.cms-head { padding:18px 20px; border-bottom:1px solid #edf0ee; display:flex; justify-content:space-between; gap:12px; align-items:center; }
.cms-head h2 { font-size:16px; font-weight:740; }
.cms-body { padding:18px 20px; display:grid; gap:14px; }
.cms-filters { display:grid; grid-template-columns:minmax(180px,1fr) 160px 160px auto; gap:10px; padding:14px 20px; border-bottom:1px solid #edf0ee; }
.cms-control, .cms textarea, .cms select { width:100%; min-height:42px; border:1px solid #dce5df; border-radius:9px; background:#fff; color:#24433a; padding:8px 12px; font:inherit; }
.cms textarea { min-height:120px; resize:vertical; }
.cms-control:focus, .cms textarea:focus, .cms select:focus { outline:none; border-color:#328165; box-shadow:0 0 0 3px #e5f3ec; }
.cms label { display:grid; gap:6px; font-size:12px; font-weight:700; color:#3f5a51; }
.cms-row { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
.cms table { width:100%; border-collapse:collapse; }
.cms th { text-align:left; font-size:10px; letter-spacing:.08em; text-transform:uppercase; color:#758780; padding:12px 16px; background:#f8faf9; }
.cms td { padding:12px 16px; border-top:1px solid #edf0ee; font-size:12px; vertical-align:middle; }
.cms .pill { display:inline-flex; border-radius:99px; padding:4px 9px; font-size:11px; font-weight:720; }
.cms .ok { background:#e7f6ec; color:#21754c; }
.cms .warn { background:#fff6e5; color:#8a5a12; }
.cms .muted { background:#eff3f7; color:#526d80; }
.cms-preview { border:1px dashed #d5e0da; border-radius:12px; padding:16px; background:#fafcfb; }
.cms-preview h3 { font-size:22px; font-family:"Cormorant Garamond", Georgia, serif; }
.cms-check { display:flex; align-items:center; gap:8px; font-weight:650; }
@media (max-width:800px) {
  .cms-row, .cms-filters { grid-template-columns:1fr; }
}
`;
