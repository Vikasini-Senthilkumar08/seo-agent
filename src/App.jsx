import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { BarChart, Bar, PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, AreaChart, Area, LineChart, Line, Legend } from "recharts";

/* ═══════════════════════════════════════════════════════════════
   DATA ENGINE — All mock data & analysis logic
   ═══════════════════════════════════════════════════════════════ */

const DEMO_PAGES = [
  { url: "/", title: "Home - Welcome to Our Site", hasMetaDesc: false, metaDesc: "", wordCount: 120, internalLinks: 2, hasSchema: false, hasH1: true, dupTitle: false, hasAuthorBio: false, hasCitations: false, hasOriginalData: false, structuredForLLM: false, faqSchema: false, hasVideo: false, productPage: false },
  { url: "/about", title: "About", hasMetaDesc: true, metaDesc: "About us", wordCount: 85, internalLinks: 0, hasSchema: false, hasH1: false, dupTitle: false, hasAuthorBio: true, hasCitations: false, hasOriginalData: false, structuredForLLM: false, faqSchema: false, hasVideo: false, productPage: false },
  { url: "/services", title: "Services - What We Do", hasMetaDesc: false, metaDesc: "", wordCount: 340, internalLinks: 1, hasSchema: false, hasH1: true, dupTitle: false, hasAuthorBio: false, hasCitations: true, hasOriginalData: false, structuredForLLM: true, faqSchema: false, hasVideo: false, productPage: false },
  { url: "/services/consulting", title: "Services - What We Do", hasMetaDesc: true, metaDesc: "We offer great consulting.", wordCount: 210, internalLinks: 0, hasSchema: false, hasH1: true, dupTitle: true, hasAuthorBio: false, hasCitations: false, hasOriginalData: false, structuredForLLM: false, faqSchema: false, hasVideo: false, productPage: false },
  { url: "/blog", title: "Blog", hasMetaDesc: false, metaDesc: "", wordCount: 60, internalLinks: 3, hasSchema: false, hasH1: true, dupTitle: false, hasAuthorBio: false, hasCitations: false, hasOriginalData: false, structuredForLLM: false, faqSchema: false, hasVideo: false, productPage: false },
  { url: "/blog/seo-tips", title: "10 SEO Tips for 2025", hasMetaDesc: true, metaDesc: "SEO tips", wordCount: 890, internalLinks: 1, hasSchema: true, hasH1: true, dupTitle: false, hasAuthorBio: true, hasCitations: true, hasOriginalData: true, structuredForLLM: true, faqSchema: true, hasVideo: false, productPage: false },
  { url: "/blog/web-design", title: "Web Design Trends", hasMetaDesc: false, metaDesc: "", wordCount: 650, internalLinks: 0, hasSchema: false, hasH1: true, dupTitle: false, hasAuthorBio: true, hasCitations: false, hasOriginalData: false, structuredForLLM: false, faqSchema: false, hasVideo: true, productPage: false },
  { url: "/blog/ai-marketing", title: "AI in Marketing 2026", hasMetaDesc: true, metaDesc: "How AI is changing marketing strategies in 2026.", wordCount: 1100, internalLinks: 2, hasSchema: true, hasH1: true, dupTitle: false, hasAuthorBio: true, hasCitations: true, hasOriginalData: true, structuredForLLM: true, faqSchema: true, hasVideo: true, productPage: false },
  { url: "/contact", title: "Contact Us", hasMetaDesc: true, metaDesc: "Contact our team.", wordCount: 45, internalLinks: 0, hasSchema: false, hasH1: true, dupTitle: false, hasAuthorBio: false, hasCitations: false, hasOriginalData: false, structuredForLLM: false, faqSchema: false, hasVideo: false, productPage: false },
  { url: "/pricing", title: "Pricing", hasMetaDesc: false, metaDesc: "", wordCount: 180, internalLinks: 1, hasSchema: false, hasH1: false, dupTitle: false, hasAuthorBio: false, hasCitations: false, hasOriginalData: false, structuredForLLM: false, faqSchema: false, hasVideo: false, productPage: true },
  { url: "/products/pro-plan", title: "Pro Plan - Enterprise Solution", hasMetaDesc: true, metaDesc: "Our pro plan for enterprises.", wordCount: 420, internalLinks: 2, hasSchema: true, hasH1: true, dupTitle: false, hasAuthorBio: false, hasCitations: false, hasOriginalData: false, structuredForLLM: true, faqSchema: false, hasVideo: false, productPage: true },
  { url: "/products/starter", title: "Starter Plan", hasMetaDesc: false, metaDesc: "", wordCount: 280, internalLinks: 1, hasSchema: false, hasH1: true, dupTitle: false, hasAuthorBio: false, hasCitations: false, hasOriginalData: false, structuredForLLM: false, faqSchema: false, hasVideo: false, productPage: true },
  { url: "/case-studies", title: "Case Studies", hasMetaDesc: true, metaDesc: "Read our success stories.", wordCount: 520, internalLinks: 3, hasSchema: false, hasH1: true, dupTitle: false, hasAuthorBio: false, hasCitations: true, hasOriginalData: true, structuredForLLM: false, faqSchema: false, hasVideo: false, productPage: false },
  { url: "/privacy-policy", title: "Privacy Policy", hasMetaDesc: false, metaDesc: "", wordCount: 1200, internalLinks: 0, hasSchema: false, hasH1: true, dupTitle: false, hasAuthorBio: false, hasCitations: false, hasOriginalData: false, structuredForLLM: false, faqSchema: false, hasVideo: false, productPage: false, isLegal: true },
  { url: "/terms", title: "Terms of Service", hasMetaDesc: false, metaDesc: "", wordCount: 1500, internalLinks: 0, hasSchema: false, hasH1: true, dupTitle: false, hasAuthorBio: false, hasCitations: false, hasOriginalData: false, structuredForLLM: false, faqSchema: false, hasVideo: false, productPage: false, isLegal: true },
];

const COMPETITORS = [
  { name: "Your Brand", color: "#2dd4bf" },
  { name: "CompetitorA", color: "#f59e0b" },
  { name: "CompetitorB", color: "#ef4444" },
  { name: "CompetitorC", color: "#8b5cf6" },
];

const TOPIC_CLUSTERS = [
  { pillar: "SEO Strategy", pages: ["/blog/seo-tips"], missing: ["Technical SEO Guide", "Local SEO Basics", "Link Building 101"], strength: 25 },
  { pillar: "AI & Marketing", pages: ["/blog/ai-marketing"], missing: ["AI Content Tools Review", "ChatGPT for Marketers", "GEO Optimization Guide"], strength: 30 },
  { pillar: "Web Design", pages: ["/blog/web-design"], missing: ["UX Best Practices", "Mobile-First Design", "Page Speed Optimization"], strength: 20 },
  { pillar: "Products & Pricing", pages: ["/pricing", "/products/pro-plan", "/products/starter"], missing: ["Comparison Page", "ROI Calculator"], strength: 55 },
];

const TREND_DATA = [
  { month: "Mar", seoTraffic: 12400, aiTraffic: 3200, projected: null },
  { month: "Apr", seoTraffic: 11800, aiTraffic: 4100, projected: null },
  { month: "May", seoTraffic: 11200, aiTraffic: 5300, projected: null },
  { month: "Jun", seoTraffic: 10900, aiTraffic: 6800, projected: null },
  { month: "Jul", seoTraffic: null, aiTraffic: null, projected: 8200 },
  { month: "Aug", seoTraffic: null, aiTraffic: null, projected: 9800 },
  { month: "Sep", seoTraffic: null, aiTraffic: null, projected: 11500 },
];

const RISING_KEYWORDS = [
  { keyword: "GEO optimization tools", trend: "+340%", volume: "8.1K", difficulty: "Medium" },
  { keyword: "AI brand monitoring", trend: "+280%", volume: "5.4K", difficulty: "Low" },
  { keyword: "zero-click SEO strategy", trend: "+190%", volume: "12K", difficulty: "High" },
  { keyword: "agentic commerce setup", trend: "+420%", volume: "3.2K", difficulty: "Low" },
  { keyword: "topic cluster strategy 2026", trend: "+150%", volume: "6.8K", difficulty: "Medium" },
  { keyword: "E-E-A-T optimization", trend: "+120%", volume: "9.1K", difficulty: "High" },
];

const PLATFORMS = [
  { name: "Google", icon: "G", presence: 72, sentiment: "Positive", citations: 18 },
  { name: "ChatGPT", icon: "◎", presence: 34, sentiment: "Neutral", citations: 5 },
  { name: "Perplexity", icon: "P", presence: 28, sentiment: "Neutral", citations: 3 },
  { name: "Gemini", icon: "✦", presence: 41, sentiment: "Positive", citations: 8 },
  { name: "YouTube", icon: "▶", presence: 15, sentiment: "N/A", citations: 0 },
  { name: "Reddit", icon: "R", presence: 22, sentiment: "Mixed", citations: 2 },
  { name: "TikTok", icon: "♪", presence: 8, sentiment: "N/A", citations: 0 },
];

// Analysis functions
function classicAudit(p) {
  const issues = [];
  if (!p.hasMetaDesc) issues.push({ type: "missing_meta", sev: "critical", msg: "Missing meta description", fix: true });
  else if (p.metaDesc.length < 50) issues.push({ type: "short_meta", sev: "warning", msg: `Meta description too short (${p.metaDesc.length} chars)`, fix: true });
  if (p.dupTitle) issues.push({ type: "dup_title", sev: "critical", msg: "Duplicate title tag", fix: true });
  if (!p.hasH1) issues.push({ type: "no_h1", sev: "critical", msg: "Missing H1", fix: true });
  if (p.wordCount < 100) issues.push({ type: "thin", sev: "warning", msg: `Thin content (${p.wordCount} words)`, fix: false });
  if (p.internalLinks === 0) issues.push({ type: "orphan", sev: "warning", msg: "Orphan page — no internal links", fix: true });
  if (!p.hasSchema) issues.push({ type: "no_schema", sev: "info", msg: "Missing schema markup", fix: true });
  if (p.isLegal) issues.push({ type: "legal", sev: "info", msg: "Legal page — requires human review", fix: false });
  return issues;
}

function geoAudit(p) {
  const issues = [];
  if (!p.structuredForLLM) issues.push({ type: "not_llm_ready", sev: "critical", msg: "Content not structured for LLM extraction", fix: true });
  if (!p.faqSchema) issues.push({ type: "no_faq", sev: "warning", msg: "No FAQ schema for zero-click answers", fix: true });
  if (!p.hasCitations) issues.push({ type: "no_citations", sev: "warning", msg: "No citations/sources — reduces AI trust", fix: true });
  if (p.wordCount < 300 && !p.isLegal) issues.push({ type: "low_depth", sev: "info", msg: "Insufficient depth for AI citation", fix: false });
  return issues;
}

function eeatAudit(p) {
  const issues = [];
  if (!p.hasAuthorBio) issues.push({ type: "no_author", sev: "warning", msg: "No author bio — weakens E-E-A-T", fix: true });
  if (!p.hasOriginalData) issues.push({ type: "no_data", sev: "info", msg: "No original data/research", fix: false });
  if (!p.hasCitations) issues.push({ type: "no_sources", sev: "warning", msg: "No external source citations", fix: true });
  return issues;
}

function contentQuality(p) {
  let score = 40;
  if (p.hasOriginalData) score += 20;
  if (p.hasAuthorBio) score += 10;
  if (p.hasCitations) score += 10;
  if (p.wordCount > 500) score += 10;
  if (p.structuredForLLM) score += 10;
  return Math.min(100, score);
}

function agenticCheck(p) {
  if (!p.productPage) return null;
  const issues = [];
  if (!p.hasSchema) issues.push("Missing Product schema for AI agents");
  if (!p.structuredForLLM) issues.push("Product info not structured for agent extraction");
  if (p.metaDesc.length < 50) issues.push("Insufficient product description for AI purchasing");
  return issues;
}

/* ═══════════════════════════════════════════════════════════════
   STYLES
   ═══════════════════════════════════════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@300;400;500;600&display=swap');
:root{
  --bg0:#060a10;--bg1:#0b1120;--bg2:#111b2e;--bg3:#182340;
  --bdr:#1a2744;--bdr2:#243456;
  --t0:#f1f5f9;--t1:#c8d5e3;--t2:#7a8ba3;--t3:#4a5e78;
  --acc:#2dd4bf;--acc2:#06b6d4;--accD:rgba(45,212,191,.12);
  --red:#f43f5e;--yellow:#eab308;--green:#22c55e;--blue:#3b82f6;
  --purple:#a78bfa;--orange:#f97316;
  --grd:linear-gradient(135deg,var(--acc),var(--acc2));
}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Instrument Sans',sans-serif;background:var(--bg0);color:var(--t0);overflow-x:hidden}
.app{display:flex;min-height:100vh}

/* Sidebar */
.sidebar{width:260px;background:var(--bg1);border-right:1px solid var(--bdr);display:flex;flex-direction:column;position:fixed;top:0;left:0;bottom:0;z-index:100;overflow-y:auto}
.sidebar-brand{padding:20px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--bdr)}
.brand-mark{width:34px;height:34px;border-radius:10px;background:var(--grd);display:grid;place-items:center;font-weight:800;font-size:14px;color:var(--bg0);box-shadow:0 0 20px var(--accD)}
.brand-text{font-size:17px;font-weight:700;letter-spacing:-.3px}
.brand-text em{font-style:normal;color:var(--acc)}
.sidebar-section{padding:16px 12px 8px;font-size:10px;font-weight:600;color:var(--t3);text-transform:uppercase;letter-spacing:1.2px}
.sidebar-item{display:flex;align-items:center;gap:10px;padding:9px 16px;margin:1px 8px;border-radius:8px;font-size:13px;font-weight:500;color:var(--t2);cursor:pointer;transition:all .2s;border:1px solid transparent;position:relative}
.sidebar-item:hover{background:var(--bg2);color:var(--t1)}
.sidebar-item.active{background:var(--accD);color:var(--acc);border-color:rgba(45,212,191,.15)}
.sidebar-item .si-icon{width:20px;text-align:center;font-size:14px;flex-shrink:0}
.sidebar-item .si-badge{margin-left:auto;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--bg3);color:var(--t3);font-family:'IBM Plex Mono',monospace;font-weight:600}
.sidebar-item.active .si-badge{background:rgba(45,212,191,.15);color:var(--acc)}

/* Main */
.main{margin-left:260px;flex:1;display:flex;flex-direction:column;min-height:100vh}
.topbar{padding:14px 28px;border-bottom:1px solid var(--bdr);display:flex;align-items:center;justify-content:space-between;background:rgba(6,10,16,.9);backdrop-filter:blur(12px);position:sticky;top:0;z-index:50}
.topbar-title{font-size:18px;font-weight:700;letter-spacing:-.3px}
.topbar-pills{display:flex;gap:6px}
.pill{padding:5px 12px;border-radius:7px;font-size:11px;font-weight:600;border:1px solid var(--bdr);background:var(--bg2);color:var(--t2);cursor:pointer;transition:all .2s;font-family:inherit}
.pill.active,.pill:hover{border-color:var(--acc);color:var(--acc);background:var(--accD)}
.content{padding:24px 28px;flex:1}

/* Cards */
.card{background:var(--bg1);border:1px solid var(--bdr);border-radius:14px;overflow:hidden;transition:border-color .3s}
.card:hover{border-color:var(--bdr2)}
.card-h{padding:16px 20px;border-bottom:1px solid var(--bdr);display:flex;justify-content:space-between;align-items:center}
.card-t{font-size:14px;font-weight:600}
.card-badge{font-family:'IBM Plex Mono',monospace;font-size:10px;padding:3px 8px;border-radius:5px;background:var(--bg3);color:var(--t3)}
.card-b{padding:20px}

/* Grids */
.g2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
@media(max-width:1100px){.g3,.g4{grid-template-columns:1fr 1fr}.g2{grid-template-columns:1fr}}
@media(max-width:700px){.g2,.g3,.g4{grid-template-columns:1fr}.sidebar{display:none}.main{margin-left:0}}

/* Stats */
.stat{background:var(--bg2);border:1px solid var(--bdr);border-radius:12px;padding:18px;transition:all .3s;cursor:default}
.stat:hover{border-color:var(--bdr2);transform:translateY(-2px)}
.stat-v{font-size:28px;font-weight:800;letter-spacing:-1px;line-height:1;margin-bottom:4px}
.stat-l{font-size:11px;color:var(--t3);font-weight:500}
.stat-c{font-size:11px;font-family:'IBM Plex Mono',monospace;font-weight:600;margin-top:6px}
.stat-c.up{color:var(--green)}.stat-c.down{color:var(--red)}

/* Tables */
.tbl{width:100%;border-collapse:separate;border-spacing:0}
.tbl th{text-align:left;padding:10px 14px;font-size:10px;font-weight:600;color:var(--t3);text-transform:uppercase;letter-spacing:.7px;border-bottom:1px solid var(--bdr)}
.tbl td{padding:10px 14px;font-size:12px;color:var(--t1);border-bottom:1px solid rgba(26,39,68,.4)}
.tbl tbody tr{transition:background .15s}.tbl tbody tr:hover{background:var(--bg2)}
.mono{font-family:'IBM Plex Mono',monospace}
.url{color:var(--acc);font-family:'IBM Plex Mono',monospace;font-size:11px}

/* Severity */
.sev{display:inline-flex;padding:2px 8px;border-radius:4px;font-size:10px;font-weight:600;font-family:'IBM Plex Mono',monospace}
.sev.critical{background:rgba(244,63,94,.12);color:var(--red)}.sev.warning{background:rgba(234,179,8,.12);color:var(--yellow)}.sev.info{background:rgba(59,130,246,.12);color:var(--blue)}

/* Buttons */
.btn{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:10px;font-size:13px;font-weight:600;cursor:pointer;border:none;transition:all .25s;font-family:inherit}
.btn-p{background:var(--grd);color:var(--bg0);box-shadow:0 0 24px var(--accD)}
.btn-p:hover{box-shadow:0 0 32px rgba(45,212,191,.25);transform:translateY(-1px)}
.btn-p:disabled{opacity:.4;cursor:not-allowed;transform:none;box-shadow:none}
.btn-o{background:transparent;color:var(--t1);border:1px solid var(--bdr);padding:9px 19px}
.btn-o:hover{border-color:var(--acc);color:var(--acc)}
.btn-s{padding:5px 10px;font-size:11px;border-radius:6px}
.btn-g{background:rgba(34,197,94,.1);color:var(--green);border:1px solid rgba(34,197,94,.2)}
.btn-r{background:rgba(244,63,94,.1);color:var(--red);border:1px solid rgba(244,63,94,.2)}

/* Input */
.input{padding:10px 14px;border-radius:8px;background:var(--bg2);border:1px solid var(--bdr);color:var(--t0);font-family:'IBM Plex Mono',monospace;font-size:13px;outline:none;width:100%;transition:border-color .2s}
.input:focus{border-color:var(--acc)}

/* Terminal */
.term{background:var(--bg0);border:1px solid var(--bdr);border-radius:10px;font-family:'IBM Plex Mono',monospace;font-size:11px;max-height:200px;overflow-y:auto;padding:14px}
.log{padding:2px 0;display:flex;gap:8px}.log-t{color:var(--t3);min-width:52px}.log-a{font-weight:600;min-width:62px}.log-m{color:var(--t1)}
.log.ok .log-m{color:var(--green)}.log.err .log-m{color:var(--red)}.log.wrn .log-m{color:var(--yellow)}

/* Progress */
.pbar{width:100%;height:4px;background:var(--bg3);border-radius:2px;overflow:hidden;margin:10px 0}
.pfill{height:100%;background:var(--grd);border-radius:2px;transition:width .4s}

/* Score Ring */
.ring-wrap{display:flex;flex-direction:column;align-items:center;gap:6px}
.ring-label{font-size:11px;color:var(--t3);font-weight:500}

/* Cluster */
.cluster{background:var(--bg2);border:1px solid var(--bdr);border-radius:12px;padding:16px;margin-bottom:12px;transition:all .3s}
.cluster:hover{border-color:var(--bdr2)}
.cluster-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.cluster-name{font-size:14px;font-weight:700}
.cluster-bar{height:6px;background:var(--bg3);border-radius:3px;overflow:hidden;margin-bottom:10px}
.cluster-fill{height:100%;border-radius:3px;transition:width .6s}
.cluster-pages{display:flex;flex-wrap:wrap;gap:6px}
.cluster-tag{padding:3px 8px;border-radius:5px;font-size:11px;font-family:'IBM Plex Mono',monospace}
.cluster-tag.exists{background:rgba(34,197,94,.1);color:var(--green);border:1px solid rgba(34,197,94,.15)}
.cluster-tag.missing{background:rgba(244,63,94,.08);color:var(--red);border:1px solid rgba(244,63,94,.12)}

/* Platform row */
.plat-row{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid rgba(26,39,68,.3)}
.plat-row:last-child{border-bottom:none}
.plat-icon{width:32px;height:32px;border-radius:8px;background:var(--bg3);display:grid;place-items:center;font-weight:700;font-size:13px}
.plat-name{font-size:13px;font-weight:600;min-width:80px}
.plat-bar-bg{flex:1;height:8px;background:var(--bg3);border-radius:4px;overflow:hidden}
.plat-bar-fill{height:100%;border-radius:4px;transition:width .8s}
.plat-val{font-family:'IBM Plex Mono',monospace;font-size:12px;font-weight:600;min-width:36px;text-align:right}
.plat-sent{font-size:11px;padding:2px 8px;border-radius:4px;font-weight:500}

/* Diff */
.diff{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}
.diff-side{padding:12px;border-radius:8px;font-family:'IBM Plex Mono',monospace;font-size:11px;line-height:1.6;word-break:break-all}
.diff-b{background:rgba(244,63,94,.05);border:1px solid rgba(244,63,94,.12);color:var(--red)}
.diff-a{background:rgba(34,197,94,.05);border:1px solid rgba(34,197,94,.12);color:var(--green)}
.diff-lbl{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;opacity:.6}

/* Escalation */
.esc{background:rgba(234,179,8,.04);border:1px solid rgba(234,179,8,.15);border-radius:12px;padding:16px;margin-bottom:10px}
.esc-head{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.esc-title{font-size:13px;font-weight:600;color:var(--yellow)}
.esc-reason{font-size:12px;color:var(--t1);line-height:1.6}
.esc-actions{display:flex;gap:8px;margin-top:10px}

/* Animations */
@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}
.fade{animation:fadeUp .4s ease forwards;opacity:0}
.d1{animation-delay:.05s}.d2{animation-delay:.1s}.d3{animation-delay:.15s}.d4{animation-delay:.2s}
.blink{animation:blink 1s ease infinite}

/* Section headers */
.sec-t{font-size:18px;font-weight:700;margin-bottom:4px;letter-spacing:-.3px}
.sec-s{font-size:12px;color:var(--t3);margin-bottom:18px}

/* Key message */
.keymsg{background:linear-gradient(135deg,rgba(45,212,191,.06),rgba(6,182,212,.04));border:1px solid var(--acc);border-radius:14px;padding:32px;text-align:center}
.keymsg-q{font-size:18px;font-weight:700;color:var(--acc);margin-bottom:6px}
.keymsg-sub{font-size:15px;font-weight:600;color:var(--t0)}
.keymsg-meta{font-size:12px;color:var(--t3);margin-top:10px}

.tooltip-custom{background:var(--bg1)!important;border:1px solid var(--bdr)!important;border-radius:8px!important;padding:10px 14px!important;box-shadow:0 8px 32px rgba(0,0,0,.4)!important}
.tooltip-custom .label{color:var(--t3);font-size:10px;text-transform:uppercase}
.tooltip-custom .value{font-size:13px;font-weight:600;font-family:'IBM Plex Mono',monospace}
`;

/* ═══════════════════════════════════════════════════════════════
   COMPONENTS
   ═══════════════════════════════════════════════════════════════ */

const Ring = ({ score, size = 72, sw = 5 }) => {
  const r = (size - sw) / 2, c = 2 * Math.PI * r;
  const clr = score >= 75 ? "var(--green)" : score >= 45 ? "var(--yellow)" : "var(--red)";
  return (
    <div className="ring-wrap">
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--bg3)" strokeWidth={sw} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={clr} strokeWidth={sw}
          strokeDasharray={c} strokeDashoffset={c - (score/100)*c} strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1s ease" }} />
        <text x={size/2} y={size/2} textAnchor="middle" dominantBaseline="central"
          fill={clr} fontSize={size*.28} fontWeight="800" fontFamily="'Instrument Sans'"
          style={{ transform: "rotate(90deg)", transformOrigin: "center" }}>{score}</text>
      </svg>
    </div>
  );
};

const CTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (<div className="tooltip-custom"><div className="label">{label}</div>
    {payload.map((p, i) => <div key={i} className="value" style={{ color: p.color }}>{p.name}: {typeof p.value === "number" ? p.value.toLocaleString() : p.value}</div>)}
  </div>);
};

/* ═══════════════════════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════════════════════ */

const NAV = [
  { section: "Agent Pipeline", items: [
    { id: "launch", label: "Launch & Crawl", icon: "▶" },
    { id: "audit", label: "SEO Audit", icon: "◉" },
    { id: "fix", label: "Fix & Decide", icon: "◆" },
    { id: "review", label: "Review", icon: "◇" },
  ]},
  { section: "2026 Modules", items: [
    { id: "geo", label: "GEO Optimization", icon: "◎", badge: "NEW" },
    { id: "brand", label: "AI Brand Monitor", icon: "⊕", badge: "NEW" },
    { id: "zeroclick", label: "Zero-Click SEO", icon: "⊘", badge: "NEW" },
    { id: "everywhere", label: "Search Everywhere", icon: "⊞", badge: "NEW" },
    { id: "clusters", label: "Topic Clusters", icon: "⊛", badge: "NEW" },
    { id: "eeat", label: "E-E-A-T Analyzer", icon: "⊙", badge: "NEW" },
    { id: "quality", label: "Content Quality", icon: "✧", badge: "NEW" },
    { id: "agentic", label: "Agentic Commerce", icon: "⚡", badge: "NEW" },
    { id: "compete", label: "Competitor Intel", icon: "⊜", badge: "NEW" },
    { id: "predict", label: "Predictive SEO", icon: "◈", badge: "NEW" },
  ]},
  { section: "Output", items: [
    { id: "report", label: "Final Report", icon: "⊡" },
  ]},
];

export default function App() {
  const [view, setView] = useState("launch");
  const [siteUrl, setSiteUrl] = useState("https://demo-brand.com");
  const [pages, setPages] = useState([]);
  const [logs, setLogs] = useState([]);
  const [isRun, setIsRun] = useState(false);
  const [prog, setProg] = useState(0);
  const [phase, setPhase] = useState("idle"); // idle|crawling|auditing|fixing|done
  const [fixes, setFixes] = useState([]);
  const [escalations, setEscalations] = useState([]);
  const [escDec, setEscDec] = useState({});
  const [allIssues, setAllIssues] = useState([]);
  const logRef = useRef(null);

  const addLog = useCallback((agent, msg, type = "") => {
    const t = new Date().toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setLogs(prev => [...prev, { t, agent, msg, type }]);
  }, []);

  useEffect(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight; }, [logs]);
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  // Run full pipeline
  const runPipeline = async () => {
    setIsRun(true); setPhase("crawling"); setLogs([]); setFixes([]); setEscalations([]); setAllIssues([]); setEscDec({});
    addLog("Planner", `Target: ${siteUrl} — ${DEMO_PAGES.length} pages`);
    await sleep(400);
    addLog("Planner", "Pipeline: Crawl → Audit → GEO Check → E-E-A-T → Fix → Review");
    await sleep(300);

    // Crawl
    const crawled = [];
    for (let i = 0; i < DEMO_PAGES.length; i++) {
      await sleep(150);
      crawled.push({ ...DEMO_PAGES[i], status: "crawled" });
      setPages([...crawled]);
      setProg(Math.round(((i+1)/DEMO_PAGES.length)*33));
      addLog("Auditor", `Crawled ${DEMO_PAGES[i].url}`);
    }
    addLog("Auditor", `${crawled.length} pages crawled`, "ok");
    setPhase("auditing");

    // Audit all dimensions
    const issues = [];
    for (let i = 0; i < crawled.length; i++) {
      await sleep(120);
      const classic = classicAudit(crawled[i]);
      const geo = geoAudit(crawled[i]);
      const eeat = eeatAudit(crawled[i]);
      const all = [...classic, ...geo, ...eeat];
      crawled[i] = { ...crawled[i], issues: all, status: all.length > 0 ? "issues" : "clean" };
      all.forEach(iss => issues.push({ url: crawled[i].url, ...iss }));
      setPages([...crawled]);
      setProg(33 + Math.round(((i+1)/crawled.length)*33));
      if (all.length > 0) addLog("Auditor", `${crawled[i].url} — ${all.length} issues`, "wrn");
    }
    setAllIssues(issues);
    addLog("Auditor", `Audit complete: ${issues.length} issues found`, "ok");
    setPhase("fixing");

    // Fix
    const fxs = [], escs = [];
    for (const iss of issues) {
      await sleep(80);
      if (iss.fix) {
        fxs.push(iss);
        addLog("Fixer", `Fixed: ${iss.msg} on ${iss.url}`, "ok");
      } else {
        escs.push(iss);
        addLog("Fixer", `Escalated: ${iss.msg} on ${iss.url}`, "wrn");
      }
      setProg(66 + Math.round((fxs.length+escs.length)/issues.length*34));
    }
    setFixes(fxs); setEscalations(escs);
    addLog("Reviewer", `Pipeline complete: ${fxs.length} fixed, ${escs.length} escalated`, "ok");
    setPhase("done"); setIsRun(false); setProg(100);
  };

  // Computed stats
  const stats = useMemo(() => {
    const total = allIssues.length;
    const crit = allIssues.filter(i => i.sev === "critical").length;
    const warn = allIssues.filter(i => i.sev === "warning").length;
    const geoIssues = allIssues.filter(i => ["not_llm_ready","no_faq","no_citations","low_depth"].includes(i.type)).length;
    const eeatIssues = allIssues.filter(i => ["no_author","no_data","no_sources"].includes(i.type)).length;
    const seoScore = pages.length ? Math.max(18, Math.round(100 - (total/pages.length)*8)) : 0;
    const geoScore = pages.length ? Math.max(15, Math.round(100 - (geoIssues/pages.length)*18)) : 0;
    const eeatScore = pages.length ? Math.max(20, Math.round(100 - (eeatIssues/pages.length)*15)) : 0;
    const qualityAvg = pages.length ? Math.round(pages.reduce((s,p)=>s+contentQuality(p),0)/pages.length) : 0;
    const afterSeo = Math.min(96, seoScore + fixes.length * 2);
    const afterGeo = Math.min(94, geoScore + fixes.filter(f=>["not_llm_ready","no_faq","no_citations"].includes(f.type)).length * 6);
    return { total, crit, warn, geoIssues, eeatIssues, seoScore, geoScore, eeatScore, qualityAvg, afterSeo, afterGeo };
  }, [allIssues, pages, fixes]);

  // Competitor radar data
  const radarData = [
    { metric: "SEO", "Your Brand": stats.seoScore, CompetitorA: 68, CompetitorB: 55, CompetitorC: 72 },
    { metric: "GEO", "Your Brand": stats.geoScore, CompetitorA: 52, CompetitorB: 35, CompetitorC: 61 },
    { metric: "E-E-A-T", "Your Brand": stats.eeatScore, CompetitorA: 70, CompetitorB: 45, CompetitorC: 58 },
    { metric: "Content", "Your Brand": stats.qualityAvg, CompetitorA: 60, CompetitorB: 50, CompetitorC: 55 },
    { metric: "Brand AI", "Your Brand": 38, CompetitorA: 55, CompetitorB: 30, CompetitorC: 48 },
    { metric: "Zero-Click", "Your Brand": 25, CompetitorA: 45, CompetitorB: 20, CompetitorC: 38 },
  ];

  const aiShareData = COMPETITORS.map(c => ({
    name: c.name, value: c.name === "Your Brand" ? 22 : Math.floor(Math.random()*30+10), color: c.color
  }));

  // Render views
  const renderView = () => {
    switch(view) {

    // ── LAUNCH ──
    case "launch": return (
      <div className="fade">
        <div className="sec-t">Launch SEO Agent</div>
        <div className="sec-s">Enter a website URL to start the autonomous multi-dimensional audit.</div>
        <div style={{ display:"flex", gap:10, marginBottom:16 }}>
          <input className="input" value={siteUrl} onChange={e=>setSiteUrl(e.target.value)} style={{ maxWidth:400 }} />
          <button className="btn btn-p" onClick={runPipeline} disabled={isRun}>
            {isRun ? <><span className="blink">●</span> Running...</> : "▶ Launch Full Pipeline"}
          </button>
        </div>
        {phase !== "idle" && (
          <>
            <div className="pbar"><div className="pfill" style={{ width:`${prog}%` }} /></div>
            <div style={{ fontSize:11, color:"var(--t3)", marginBottom:14 }}>{prog}% — Phase: {phase}</div>
            <div className="term" ref={logRef}>
              {logs.map((l,i) => <div key={i} className={`log ${l.type}`}><span className="log-t">{l.t}</span><span className="log-a" style={{color:l.agent==="Planner"?"#22d3ee":l.agent==="Auditor"?"#f59e0b":l.agent==="Fixer"?"#22c55e":"#a78bfa"}}>{l.agent}</span><span className="log-m">{l.msg}</span></div>)}
            </div>
          </>
        )}
        {phase === "done" && (
          <div className="g4 fade d2" style={{ marginTop:18 }}>
            <div className="stat"><div className="stat-v" style={{color:"var(--acc)"}}>{pages.length}</div><div className="stat-l">Pages Crawled</div></div>
            <div className="stat"><div className="stat-v" style={{color:"var(--red)"}}>{stats.total}</div><div className="stat-l">Issues Found</div></div>
            <div className="stat"><div className="stat-v" style={{color:"var(--green)"}}>{fixes.length}</div><div className="stat-l">Auto-Fixed</div></div>
            <div className="stat"><div className="stat-v" style={{color:"var(--yellow)"}}>{escalations.length}</div><div className="stat-l">Escalated</div></div>
          </div>
        )}
      </div>
    );

    // ── AUDIT ──
    case "audit": return (
      <div className="fade">
        <div className="sec-t">Multi-Dimensional SEO Audit</div>
        <div className="sec-s">Classic SEO + GEO + E-E-A-T combined audit results across {pages.length} pages.</div>
        {!pages.length ? <div style={{color:"var(--t3)",padding:40,textAlign:"center"}}>Run the pipeline first from Launch.</div> : <>
        <div className="g4" style={{ marginBottom:18 }}>
          <div className="stat"><div className="stat-v" style={{color:"var(--red)"}}>{stats.crit}</div><div className="stat-l">Critical</div></div>
          <div className="stat"><div className="stat-v" style={{color:"var(--yellow)"}}>{stats.warn}</div><div className="stat-l">Warnings</div></div>
          <div className="stat"><div className="stat-v" style={{color:"var(--blue)"}}>{allIssues.filter(i=>i.sev==="info").length}</div><div className="stat-l">Info</div></div>
          <div className="stat"><div className="stat-v" style={{color:"var(--green)"}}>{pages.filter(p=>p.issues?.length===0).length}</div><div className="stat-l">Clean Pages</div></div>
        </div>
        <div className="card">
          <div className="card-h"><span className="card-t">All Issues</span><span className="card-badge">{stats.total} total</span></div>
          <div style={{overflowX:"auto"}}><table className="tbl"><thead><tr><th>Page</th><th>Issue</th><th>Severity</th><th>Category</th><th>Auto-fix</th></tr></thead><tbody>
            {allIssues.slice(0,30).map((iss,i)=>{
              const cat = ["not_llm_ready","no_faq","no_citations","low_depth"].includes(iss.type)?"GEO":["no_author","no_data","no_sources"].includes(iss.type)?"E-E-A-T":"Classic SEO";
              return <tr key={i}><td className="url">{iss.url}</td><td>{iss.msg}</td><td><span className={`sev ${iss.sev}`}>{iss.sev}</span></td><td style={{fontSize:11,color:"var(--t2)"}}>{cat}</td><td style={{color:iss.fix?"var(--green)":"var(--yellow)"}}>{iss.fix?"✓":"✗"}</td></tr>;
            })}
          </tbody></table></div>
        </div></>}
      </div>
    );

    // ── FIX ──
    case "fix": return (
      <div className="fade">
        <div className="sec-t">Fix & Decide</div>
        <div className="sec-s">{fixes.length} auto-fixed, {escalations.length} escalated for human review.</div>
        {fixes.length === 0 ? <div style={{color:"var(--t3)",padding:40,textAlign:"center"}}>Run the pipeline first.</div> : <>
        <div className="card" style={{marginBottom:14}}>
          <div className="card-h"><span className="card-t">Auto-Fixed Changes</span><span className="card-badge">{fixes.length}</span></div>
          <div style={{overflowX:"auto"}}><table className="tbl"><thead><tr><th>Page</th><th>Issue Fixed</th><th>Severity</th></tr></thead><tbody>
            {fixes.slice(0,20).map((f,i)=><tr key={i}><td className="url">{f.url}</td><td>{f.msg}</td><td><span className={`sev ${f.sev}`}>{f.sev}</span></td></tr>)}
          </tbody></table></div>
        </div></>}
      </div>
    );

    // ── REVIEW ──
    case "review": return (
      <div className="fade">
        <div className="sec-t">Review & Escalations</div>
        <div className="sec-s">Items the agent could not fix autonomously — your decision required.</div>
        {escalations.length === 0 ? <div style={{color:"var(--t3)",padding:40,textAlign:"center"}}>{fixes.length?"No escalations — all fixed!":"Run the pipeline first."}</div> :
        escalations.map((esc,i)=>(
          <div key={i} className="esc fade">
            <div className="esc-head"><span style={{fontSize:16}}>⚠</span><span className="esc-title">{esc.msg}</span><span className="url" style={{marginLeft:"auto"}}>{esc.url}</span></div>
            <div className="esc-reason">{esc.type==="legal"?"Legal content — changes require human approval":esc.type==="thin"?"Thin content — agent cannot generate quality content without context":esc.type==="no_data"?"No original data — requires human expertise to create":"Requires strategic human decision"}</div>
            <div className="esc-actions">
              {escDec[i] ? <span style={{fontSize:12,fontWeight:600,color:escDec[i]==="approve"?"var(--green)":"var(--t3)"}}>{escDec[i]==="approve"?"✓ Approved":"✗ Dismissed"}</span> : <>
                <button className="btn btn-s btn-g" onClick={()=>setEscDec(p=>({...p,[i]:"approve"}))}>Approve</button>
                <button className="btn btn-s btn-r" onClick={()=>setEscDec(p=>({...p,[i]:"dismiss"}))}>Dismiss</button>
              </>}
            </div>
          </div>
        ))}
      </div>
    );

    // ── GEO ──
    case "geo": return (
      <div className="fade">
        <div className="sec-t">GEO — Generative Engine Optimization</div>
        <div className="sec-s">How well your content is structured for AI search engines (ChatGPT, Perplexity, Gemini, Claude).</div>
        <div className="g2" style={{marginBottom:18}}>
          <div className="card"><div className="card-h"><span className="card-t">GEO Readiness Score</span></div>
            <div className="card-b" style={{display:"flex",justifyContent:"space-around",alignItems:"center"}}>
              <Ring score={stats.geoScore} size={90} />
              {phase==="done"&&<><div style={{fontSize:24,color:"var(--t3)"}}>→</div><Ring score={stats.afterGeo} size={90} /></>}
            </div>
          </div>
          <div className="card"><div className="card-h"><span className="card-t">GEO Issues Breakdown</span></div>
            <div className="card-b">
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={[
                  {name:"Not LLM-ready",count:allIssues.filter(i=>i.type==="not_llm_ready").length},
                  {name:"No FAQ Schema",count:allIssues.filter(i=>i.type==="no_faq").length},
                  {name:"No Citations",count:allIssues.filter(i=>i.type==="no_citations").length},
                  {name:"Low Depth",count:allIssues.filter(i=>i.type==="low_depth").length},
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a2744" vertical={false} />
                  <XAxis dataKey="name" stroke="#4a5e78" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#4a5e78" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip content={<CTooltip />} />
                  <Bar dataKey="count" fill="#2dd4bf" radius={[5,5,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="card"><div className="card-h"><span className="card-t">Page-Level GEO Analysis</span></div>
          <div style={{overflowX:"auto"}}><table className="tbl"><thead><tr><th>Page</th><th>LLM-Structured</th><th>FAQ Schema</th><th>Citations</th><th>Depth</th></tr></thead><tbody>
            {pages.map((p,i)=><tr key={i}><td className="url">{p.url}</td>
              <td style={{color:p.structuredForLLM?"var(--green)":"var(--red)"}}>{p.structuredForLLM?"✓":"✗"}</td>
              <td style={{color:p.faqSchema?"var(--green)":"var(--red)"}}>{p.faqSchema?"✓":"✗"}</td>
              <td style={{color:p.hasCitations?"var(--green)":"var(--red)"}}>{p.hasCitations?"✓":"✗"}</td>
              <td className="mono" style={{color:p.wordCount>=300?"var(--green)":"var(--yellow)"}}>{p.wordCount}w</td>
            </tr>)}
          </tbody></table></div>
        </div>
      </div>
    );

    // ── BRAND MONITOR ──
    case "brand": return (
      <div className="fade">
        <div className="sec-t">AI Brand Reputation Monitor</div>
        <div className="sec-s">How AI engines perceive and describe your brand across platforms.</div>
        <div className="card" style={{marginBottom:14}}>
          <div className="card-h"><span className="card-t">AI Presence by Platform</span></div>
          <div className="card-b">
            {PLATFORMS.map((p,i)=>(
              <div key={i} className="plat-row">
                <div className="plat-icon">{p.icon}</div>
                <div className="plat-name">{p.name}</div>
                <div className="plat-bar-bg"><div className="plat-bar-fill" style={{width:`${p.presence}%`,background:p.presence>50?"var(--green)":p.presence>30?"var(--yellow)":"var(--red)"}} /></div>
                <div className="plat-val" style={{color:p.presence>50?"var(--green)":p.presence>30?"var(--yellow)":"var(--red)"}}>{p.presence}%</div>
                <div className="plat-sent" style={{background:p.sentiment==="Positive"?"rgba(34,197,94,.1)":p.sentiment==="Mixed"?"rgba(234,179,8,.1)":"rgba(122,139,163,.1)",color:p.sentiment==="Positive"?"var(--green)":p.sentiment==="Mixed"?"var(--yellow)":"var(--t2)"}}>{p.sentiment}</div>
                <div className="mono" style={{fontSize:11,color:"var(--t3)",minWidth:40}}>{p.citations} cit.</div>
              </div>
            ))}
          </div>
        </div>
        <div className="g2">
          <div className="card"><div className="card-h"><span className="card-t">AI Presence Rate</span></div>
            <div className="card-b" style={{textAlign:"center"}}><div style={{fontSize:48,fontWeight:800,color:"var(--yellow)"}}>34%</div><div style={{fontSize:12,color:"var(--t3)"}}>of target queries mention your brand</div></div></div>
          <div className="card"><div className="card-h"><span className="card-t">Citation Authority</span></div>
            <div className="card-b" style={{textAlign:"center"}}><div style={{fontSize:48,fontWeight:800,color:"var(--acc)"}}>36</div><div style={{fontSize:12,color:"var(--t3)"}}>total citations across AI engines</div></div></div>
        </div>
      </div>
    );

    // ── ZERO-CLICK ──
    case "zeroclick": return (
      <div className="fade">
        <div className="sec-t">Zero-Click Search Optimization</div>
        <div className="sec-s">Optimize for queries answered directly on the SERP without a click-through.</div>
        <div className="g3" style={{marginBottom:18}}>
          <div className="stat"><div className="stat-v" style={{color:"var(--yellow)"}}>{pages.filter(p=>p.faqSchema).length}/{pages.length}</div><div className="stat-l">FAQ Schema Ready</div></div>
          <div className="stat"><div className="stat-v" style={{color:"var(--acc)"}}>{pages.filter(p=>p.structuredForLLM).length}/{pages.length}</div><div className="stat-l">Featured Snippet Ready</div></div>
          <div className="stat"><div className="stat-v" style={{color:"var(--red)"}}>{pages.filter(p=>!p.faqSchema && !p.structuredForLLM).length}</div><div className="stat-l">Not Optimized</div></div>
        </div>
        <div className="card"><div className="card-h"><span className="card-t">Zero-Click Readiness by Page</span></div>
          <div style={{overflowX:"auto"}}><table className="tbl"><thead><tr><th>Page</th><th>FAQ Schema</th><th>Direct Answer Format</th><th>Concise Blocks</th><th>Status</th></tr></thead><tbody>
            {pages.map((p,i)=>{
              const ready = p.faqSchema && p.structuredForLLM;
              return <tr key={i}><td className="url">{p.url}</td>
                <td style={{color:p.faqSchema?"var(--green)":"var(--red)"}}>{p.faqSchema?"✓":"✗"}</td>
                <td style={{color:p.structuredForLLM?"var(--green)":"var(--red)"}}>{p.structuredForLLM?"✓":"✗"}</td>
                <td style={{color:p.wordCount>200&&p.wordCount<800?"var(--green)":"var(--yellow)"}}>{p.wordCount>200&&p.wordCount<800?"✓":"—"}</td>
                <td style={{color:ready?"var(--green)":"var(--red)",fontWeight:600,fontSize:11}}>{ready?"Ready":"Needs Work"}</td>
              </tr>;
            })}
          </tbody></table></div>
        </div>
      </div>
    );

    // ── SEARCH EVERYWHERE ──
    case "everywhere": return (
      <div className="fade">
        <div className="sec-t">Search Everywhere Optimization</div>
        <div className="sec-s">Your cross-platform discoverability beyond Google — TikTok, YouTube, Reddit, AI engines.</div>
        <div className="card" style={{marginBottom:14}}>
          <div className="card-h"><span className="card-t">Platform Presence Map</span></div>
          <div className="card-b">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={PLATFORMS} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1a2744" horizontal={false} />
                <XAxis type="number" stroke="#4a5e78" fontSize={10} domain={[0,100]} />
                <YAxis dataKey="name" type="category" stroke="#4a5e78" fontSize={11} width={80} />
                <Tooltip content={<CTooltip />} />
                <Bar dataKey="presence" fill="#2dd4bf" radius={[0,5,5,0]} name="Presence %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="g2">
          <div className="card"><div className="card-h"><span className="card-t">Missing Opportunities</span></div><div className="card-b" style={{fontSize:13,color:"var(--t1)",lineHeight:2}}>
            <div>⚠ No YouTube content — <span style={{color:"var(--yellow)"}}>85% of pages lack video</span></div>
            <div>⚠ TikTok presence at 8% — <span style={{color:"var(--red)"}}>well below competitors</span></div>
            <div>⚠ Reddit mentions are passive — <span style={{color:"var(--yellow)"}}>no active engagement</span></div>
            <div>✓ Google presence is strong at 72%</div>
            <div>✓ Gemini shows positive sentiment</div>
          </div></div>
          <div className="card"><div className="card-h"><span className="card-t">Recommendations</span></div><div className="card-b" style={{fontSize:13,color:"var(--t1)",lineHeight:2}}>
            <div>1. Create short-form video for top 5 blog posts</div>
            <div>2. Engage in relevant Reddit communities</div>
            <div>3. Optimize product pages for Amazon/AI shopping</div>
            <div>4. Submit content to Perplexity sources</div>
            <div>5. Build YouTube channel with how-to content</div>
          </div></div>
        </div>
      </div>
    );

    // ── TOPIC CLUSTERS ──
    case "clusters": return (
      <div className="fade">
        <div className="sec-t">Topic Cluster & Authority Map</div>
        <div className="sec-s">Content networking strategy — pillar pages with supporting content.</div>
        {TOPIC_CLUSTERS.map((c,i) => (
          <div key={i} className="cluster fade" style={{animationDelay:`${i*.08}s`}}>
            <div className="cluster-head">
              <div className="cluster-name">{c.pillar}</div>
              <div className="mono" style={{fontSize:12,color:c.strength>50?"var(--green)":c.strength>30?"var(--yellow)":"var(--red)"}}>{c.strength}% Authority</div>
            </div>
            <div className="cluster-bar"><div className="cluster-fill" style={{width:`${c.strength}%`,background:c.strength>50?"var(--green)":c.strength>30?"var(--yellow)":"var(--red)"}} /></div>
            <div style={{fontSize:11,color:"var(--t3)",marginBottom:6}}>Existing pages:</div>
            <div className="cluster-pages" style={{marginBottom:10}}>
              {c.pages.map((p,j)=><span key={j} className="cluster-tag exists">{p}</span>)}
            </div>
            <div style={{fontSize:11,color:"var(--t3)",marginBottom:6}}>Missing content (recommended):</div>
            <div className="cluster-pages">
              {c.missing.map((m,j)=><span key={j} className="cluster-tag missing">+ {m}</span>)}
            </div>
          </div>
        ))}
      </div>
    );

    // ── E-E-A-T ──
    case "eeat": return (
      <div className="fade">
        <div className="sec-t">E-E-A-T Signal Analyzer</div>
        <div className="sec-s">Experience, Expertise, Authoritativeness, Trustworthiness signals per page.</div>
        <div className="g3" style={{marginBottom:18}}>
          <div className="stat"><Ring score={stats.eeatScore} /><div className="stat-l" style={{textAlign:"center",marginTop:6}}>Overall E-E-A-T</div></div>
          <div className="stat"><div className="stat-v" style={{color:"var(--green)"}}>{pages.filter(p=>p.hasAuthorBio).length}</div><div className="stat-l">Pages with Author Bio</div></div>
          <div className="stat"><div className="stat-v" style={{color:"var(--yellow)"}}>{pages.filter(p=>p.hasOriginalData).length}</div><div className="stat-l">Pages with Original Data</div></div>
        </div>
        <div className="card"><div className="card-h"><span className="card-t">E-E-A-T Signals by Page</span></div>
          <div style={{overflowX:"auto"}}><table className="tbl"><thead><tr><th>Page</th><th>Author Bio</th><th>Citations</th><th>Original Data</th><th>Schema</th></tr></thead><tbody>
            {pages.map((p,i)=><tr key={i}><td className="url">{p.url}</td>
              <td style={{color:p.hasAuthorBio?"var(--green)":"var(--red)"}}>{p.hasAuthorBio?"✓":"✗"}</td>
              <td style={{color:p.hasCitations?"var(--green)":"var(--red)"}}>{p.hasCitations?"✓":"✗"}</td>
              <td style={{color:p.hasOriginalData?"var(--green)":"var(--red)"}}>{p.hasOriginalData?"✓":"✗"}</td>
              <td style={{color:p.hasSchema?"var(--green)":"var(--red)"}}>{p.hasSchema?"✓":"✗"}</td>
            </tr>)}
          </tbody></table></div>
        </div>
      </div>
    );

    // ── CONTENT QUALITY ──
    case "quality": return (
      <div className="fade">
        <div className="sec-t">Content Quality Scorer</div>
        <div className="sec-s">Evaluates originality, depth, expertise signals — flags potential AI slop.</div>
        <div className="g2" style={{marginBottom:18}}>
          <div className="card"><div className="card-h"><span className="card-t">Average Quality</span></div>
            <div className="card-b" style={{display:"flex",justifyContent:"center"}}><Ring score={stats.qualityAvg} size={100} sw={6} /></div></div>
          <div className="card"><div className="card-h"><span className="card-t">Quality Distribution</span></div>
            <div className="card-b">
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={pages.map(p=>({url:p.url.replace(/^\//,"/")||"/",score:contentQuality(p)}))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a2744" vertical={false} />
                  <XAxis dataKey="url" stroke="#4a5e78" fontSize={9} tickLine={false} axisLine={false} angle={-30} textAnchor="end" height={50} />
                  <YAxis stroke="#4a5e78" fontSize={10} tickLine={false} axisLine={false} domain={[0,100]} />
                  <Tooltip content={<CTooltip />} />
                  <Bar dataKey="score" name="Quality" radius={[4,4,0,0]}>
                    {pages.map((p,i)=>{const s=contentQuality(p);return <Cell key={i} fill={s>=75?"#22c55e":s>=45?"#eab308":"#f43f5e"} />})}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="card"><div className="card-h"><span className="card-t">Page Quality Details</span></div>
          <div style={{overflowX:"auto"}}><table className="tbl"><thead><tr><th>Page</th><th>Score</th><th>Original Data</th><th>Author</th><th>Citations</th><th>Depth</th><th>Verdict</th></tr></thead><tbody>
            {pages.map((p,i)=>{const s=contentQuality(p);return <tr key={i}><td className="url">{p.url}</td>
              <td className="mono" style={{fontWeight:700,color:s>=75?"var(--green)":s>=45?"var(--yellow)":"var(--red)"}}>{s}</td>
              <td style={{color:p.hasOriginalData?"var(--green)":"var(--red)"}}>{p.hasOriginalData?"✓":"✗"}</td>
              <td style={{color:p.hasAuthorBio?"var(--green)":"var(--red)"}}>{p.hasAuthorBio?"✓":"✗"}</td>
              <td style={{color:p.hasCitations?"var(--green)":"var(--red)"}}>{p.hasCitations?"✓":"✗"}</td>
              <td className="mono">{p.wordCount}w</td>
              <td style={{fontSize:11,fontWeight:600,color:s>=75?"var(--green)":s>=45?"var(--yellow)":"var(--red)"}}>{s>=75?"High Quality":s>=45?"Needs Improvement":"Low / AI Slop Risk"}</td>
            </tr>})}
          </tbody></table></div>
        </div>
      </div>
    );

    // ── AGENTIC COMMERCE ──
    case "agentic": return (
      <div className="fade">
        <div className="sec-t">Agentic Commerce Readiness</div>
        <div className="sec-s">Are your product pages structured for AI agents that make purchasing decisions?</div>
        <div className="g3" style={{marginBottom:18}}>
          <div className="stat"><div className="stat-v" style={{color:"var(--acc)"}}>{pages.filter(p=>p.productPage).length}</div><div className="stat-l">Product Pages</div></div>
          <div className="stat"><div className="stat-v" style={{color:"var(--green)"}}>{pages.filter(p=>p.productPage&&p.hasSchema&&p.structuredForLLM).length}</div><div className="stat-l">Agent-Ready</div></div>
          <div className="stat"><div className="stat-v" style={{color:"var(--red)"}}>{pages.filter(p=>p.productPage&&(!p.hasSchema||!p.structuredForLLM)).length}</div><div className="stat-l">Need Optimization</div></div>
        </div>
        {pages.filter(p=>p.productPage).map((p,i)=>{
          const issues = agenticCheck(p) || [];
          return (
            <div key={i} className="card" style={{marginBottom:12}}>
              <div className="card-h"><span className="card-t url">{p.url}</span><span className={`card-badge`} style={{color:issues.length?"var(--red)":"var(--green)"}}>{issues.length?"Needs Work":"Ready"}</span></div>
              <div className="card-b">
                {issues.length ? issues.map((iss,j)=><div key={j} style={{fontSize:12,color:"var(--yellow)",marginBottom:4}}>⚠ {iss}</div>) :
                <div style={{fontSize:12,color:"var(--green)"}}>✓ Product page is structured for AI agent extraction and purchasing</div>}
              </div>
            </div>
          );
        })}
        {!pages.filter(p=>p.productPage).length && <div style={{color:"var(--t3)",padding:40,textAlign:"center"}}>Run pipeline first to analyze product pages.</div>}
      </div>
    );

    // ── COMPETITOR INTEL ──
    case "compete": return (
      <div className="fade">
        <div className="sec-t">Competitor AI Visibility Benchmarking</div>
        <div className="sec-s">How you compare against competitors across SEO, GEO, E-E-A-T, and AI presence.</div>
        <div className="g2" style={{marginBottom:18}}>
          <div className="card"><div className="card-h"><span className="card-t">Multi-Dimension Comparison</span></div>
            <div className="card-b">
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#1a2744" />
                  <PolarAngleAxis dataKey="metric" stroke="#4a5e78" fontSize={11} />
                  <PolarRadiusAxis stroke="#1a2744" fontSize={9} domain={[0,100]} />
                  {COMPETITORS.map(c=><Radar key={c.name} name={c.name} dataKey={c.name} stroke={c.color} fill={c.color} fillOpacity={c.name==="Your Brand"?.2:.05} strokeWidth={c.name==="Your Brand"?2.5:1.5} />)}
                  <Legend wrapperStyle={{fontSize:11}} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="card"><div className="card-h"><span className="card-t">Share of AI Conversation</span></div>
            <div className="card-b">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={aiShareData} cx="50%" cy="50%" innerRadius={60} outerRadius={95} paddingAngle={3} dataKey="value" stroke="none">
                    {aiShareData.map((e,i)=><Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Tooltip content={<CTooltip />} />
                  <Legend wrapperStyle={{fontSize:11}} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    );

    // ── PREDICTIVE SEO ──
    case "predict": return (
      <div className="fade">
        <div className="sec-t">Predictive SEO & Trend Forecasting</div>
        <div className="sec-s">AI traffic projections and rising keyword opportunities.</div>
        <div className="card" style={{marginBottom:18}}>
          <div className="card-h"><span className="card-t">Traffic Shift Forecast — Traditional SEO vs AI-Driven</span></div>
          <div className="card-b">
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={TREND_DATA}>
                <defs>
                  <linearGradient id="gSeo" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3b82f6" stopOpacity={.3}/><stop offset="100%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient>
                  <linearGradient id="gAi" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2dd4bf" stopOpacity={.3}/><stop offset="100%" stopColor="#2dd4bf" stopOpacity={0}/></linearGradient>
                  <linearGradient id="gP" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#a78bfa" stopOpacity={.3}/><stop offset="100%" stopColor="#a78bfa" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a2744" vertical={false} />
                <XAxis dataKey="month" stroke="#4a5e78" fontSize={11} />
                <YAxis stroke="#4a5e78" fontSize={10} tickFormatter={v=>`${v/1000}K`} />
                <Tooltip content={<CTooltip />} />
                <Area type="monotone" dataKey="seoTraffic" stroke="#3b82f6" fill="url(#gSeo)" strokeWidth={2} name="SEO Traffic" />
                <Area type="monotone" dataKey="aiTraffic" stroke="#2dd4bf" fill="url(#gAi)" strokeWidth={2} name="AI Traffic" />
                <Area type="monotone" dataKey="projected" stroke="#a78bfa" fill="url(#gP)" strokeWidth={2} strokeDasharray="6 3" name="Projected AI Traffic" />
                <Legend wrapperStyle={{fontSize:11}} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card"><div className="card-h"><span className="card-t">Rising Keywords — Invest Now</span><span className="card-badge">Top Opportunities</span></div>
          <div style={{overflowX:"auto"}}><table className="tbl"><thead><tr><th>Keyword</th><th>Trend</th><th>Monthly Volume</th><th>Difficulty</th></tr></thead><tbody>
            {RISING_KEYWORDS.map((k,i)=><tr key={i}>
              <td style={{fontWeight:600}}>{k.keyword}</td>
              <td className="mono" style={{color:"var(--green)",fontWeight:600}}>{k.trend}</td>
              <td className="mono">{k.volume}</td>
              <td><span className="sev" style={{background:k.difficulty==="High"?"rgba(244,63,94,.12)":k.difficulty==="Medium"?"rgba(234,179,8,.12)":"rgba(34,197,94,.12)",color:k.difficulty==="High"?"var(--red)":k.difficulty==="Medium"?"var(--yellow)":"var(--green)"}}>{k.difficulty}</span></td>
            </tr>)}
          </tbody></table></div>
        </div>
      </div>
    );

    // ── FINAL REPORT ──
    case "report": return (
      <div className="fade">
        <div className="sec-t">Final Report — Autonomous SEO Agent</div>
        <div className="sec-s">Comprehensive summary across all dimensions.</div>
        {!pages.length ? <div style={{color:"var(--t3)",padding:40,textAlign:"center"}}>Run the full pipeline first.</div> : <>
        <div className="g4" style={{marginBottom:18}}>
          <div className="stat"><div className="stat-v" style={{color:"var(--acc)"}}>{pages.length}</div><div className="stat-l">Pages Audited</div></div>
          <div className="stat"><div className="stat-v" style={{color:"var(--green)"}}>{fixes.length}</div><div className="stat-l">Auto-Fixed</div></div>
          <div className="stat"><div className="stat-v" style={{color:"var(--yellow)"}}>{escalations.length}</div><div className="stat-l">Escalated</div></div>
          <div className="stat"><div className="stat-v" style={{color:"var(--purple)"}}>{stats.total}</div><div className="stat-l">Total Issues</div></div>
        </div>
        <div className="g3" style={{marginBottom:18}}>
          <div className="card"><div className="card-h"><span className="card-t">SEO Score</span></div><div className="card-b" style={{display:"flex",justifyContent:"space-around",alignItems:"center"}}>
            <Ring score={stats.seoScore} /><div style={{color:"var(--t3)"}}>→</div><Ring score={stats.afterSeo} /></div></div>
          <div className="card"><div className="card-h"><span className="card-t">GEO Score</span></div><div className="card-b" style={{display:"flex",justifyContent:"space-around",alignItems:"center"}}>
            <Ring score={stats.geoScore} /><div style={{color:"var(--t3)"}}>→</div><Ring score={stats.afterGeo} /></div></div>
          <div className="card"><div className="card-h"><span className="card-t">E-E-A-T Score</span></div><div className="card-b" style={{display:"flex",justifyContent:"center"}}>
            <Ring score={stats.eeatScore} size={90} /></div></div>
        </div>
        <div className="card" style={{marginBottom:18}}>
          <div className="card-h"><span className="card-t">Agent Actions Log</span><span className="card-badge">{fixes.length + escalations.length} decisions</span></div>
          <div style={{overflowX:"auto"}}><table className="tbl"><thead><tr><th>Page</th><th>Issue</th><th>Action</th><th>Status</th></tr></thead><tbody>
            {fixes.slice(0,15).map((f,i)=><tr key={i}><td className="url">{f.url}</td><td>{f.msg}</td><td style={{fontSize:11}}>Auto-fixed</td><td style={{color:"var(--green)",fontWeight:600,fontSize:11}}>✓ Fixed</td></tr>)}
            {escalations.map((e,i)=><tr key={`e${i}`}><td className="url">{e.url}</td><td>{e.msg}</td><td style={{fontSize:11}}>Escalated</td><td style={{color:"var(--yellow)",fontWeight:600,fontSize:11}}>⚠ Human</td></tr>)}
          </tbody></table></div>
        </div>
        <div className="keymsg">
          <div className="keymsg-q">"This agent doesn't just generate SEO suggestions."</div>
          <div className="keymsg-sub">It decides, executes, and knows when to stop.</div>
          <div className="keymsg-meta">{fixes.length} autonomous decisions · {escalations.length} smart escalations · {pages.length} pages · 10 analysis dimensions</div>
        </div>
        </>}
      </div>
    );

    default: return null;
    }
  };

  return (
    <>
      <style>{CSS}</style>
      <div className="app">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-brand">
            <div className="brand-mark">S</div>
            <div className="brand-text"><em>SEO</em> Agent</div>
          </div>
          {NAV.map(sec => (
            <div key={sec.section}>
              <div className="sidebar-section">{sec.section}</div>
              {sec.items.map(item => (
                <div key={item.id} className={`sidebar-item ${view===item.id?"active":""}`} onClick={()=>setView(item.id)}>
                  <span className="si-icon">{item.icon}</span>
                  {item.label}
                  {item.badge && <span className="si-badge">{item.badge}</span>}
                </div>
              ))}
            </div>
          ))}
        </aside>

        {/* Main */}
        <div className="main">
          <header className="topbar">
            <div className="topbar-title">{NAV.flatMap(s=>s.items).find(i=>i.id===view)?.label || "SEO Agent"}</div>
            <div className="topbar-pills">
              {phase !== "idle" && <span className="pill" style={{color:phase==="done"?"var(--green)":"var(--yellow)",borderColor:phase==="done"?"var(--green)":"var(--yellow)"}}>
                {phase === "done" ? "✓ Complete" : <><span className="blink">●</span> {phase}</>}
              </span>}
              <span className="pill">{pages.length} pages</span>
              <span className="pill">{stats.total} issues</span>
            </div>
          </header>
          <div className="content">{renderView()}</div>
        </div>
      </div>
    </>
  );
}
