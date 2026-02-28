import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const GH = {
  bg: "#0d1117", surface: "#161b22", border: "#30363d", borderMuted: "#21262d",
  text: "#e6edf3", textMuted: "#8b949e", textFaint: "#484f58",
  green: "#3fb950", blue: "#58a6ff", purple: "#bc8cff",
  orange: "#ffa657", red: "#f85149", yellow: "#e3b341",
  accent: "#238636", accentHover: "#2ea043",
};

const LANG_COLORS = {
  JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5",
  Go: "#00ADD8", Rust: "#dea584", "C++": "#f34b7d",
  Java: "#b07219", Ruby: "#701516", Swift: "#F05138", Kotlin: "#A97BFF",
};

const SAMPLE_REPOS = [
  { id: 1, full_name: "vercel/next.js", name: "next.js", owner: { login: "vercel", avatar_url: "https://avatars.githubusercontent.com/u/14985020?v=4" }, description: "The React Framework for the Web. Used by some of the world's largest companies, Next.js enables you to create high-quality web applications.", stargazers_count: 122000, forks_count: 26500, open_issues_count: 2100, watchers_count: 122000, language: "TypeScript", updated_at: "2024-01-15T10:00:00Z", created_at: "2016-10-05T00:00:00Z", topics: ["react", "nextjs", "framework", "ssr"], html_url: "https://github.com/vercel/next.js", license: { spdx_id: "MIT" }, default_branch: "canary", size: 512000, allow_forking: true },
  { id: 2, full_name: "facebook/react", name: "react", owner: { login: "facebook", avatar_url: "https://avatars.githubusercontent.com/u/69631?v=4" }, description: "The library for web and native user interfaces. Build user interfaces out of individual pieces called components written in JavaScript.", stargazers_count: 221000, forks_count: 45200, open_issues_count: 900, watchers_count: 6700, language: "JavaScript", updated_at: "2024-01-14T08:00:00Z", created_at: "2013-05-24T00:00:00Z", topics: ["javascript", "library", "ui", "frontend"], html_url: "https://github.com/facebook/react", license: { spdx_id: "MIT" }, default_branch: "main", size: 228000, allow_forking: true },
  { id: 3, full_name: "microsoft/vscode", name: "vscode", owner: { login: "microsoft", avatar_url: "https://avatars.githubusercontent.com/u/6154722?v=4" }, description: "Visual Studio Code - Open Source. Code editing redefined. Built with Electron and TypeScript for web and desktop.", stargazers_count: 160000, forks_count: 28000, open_issues_count: 5800, watchers_count: 3300, language: "TypeScript", updated_at: "2024-01-16T12:00:00Z", created_at: "2015-09-03T00:00:00Z", topics: ["editor", "ide", "typescript", "electron"], html_url: "https://github.com/microsoft/vscode", license: { spdx_id: "MIT" }, default_branch: "main", size: 710000, allow_forking: true },
  { id: 4, full_name: "torvalds/linux", name: "linux", owner: { login: "torvalds", avatar_url: "https://avatars.githubusercontent.com/u/1024025?v=4" }, description: "Linux kernel source tree. The foundation of modern operating systems — powering servers, phones, and everything in between.", stargazers_count: 170000, forks_count: 52000, open_issues_count: 410, watchers_count: 8100, language: "C++", updated_at: "2024-01-16T06:00:00Z", created_at: "2011-09-04T00:00:00Z", topics: ["linux", "kernel", "operating-system"], html_url: "https://github.com/torvalds/linux", license: { spdx_id: "GPL-2.0" }, default_branch: "master", size: 4200000, allow_forking: true },
  { id: 5, full_name: "golang/go", name: "go", owner: { login: "golang", avatar_url: "https://avatars.githubusercontent.com/u/4314092?v=4" }, description: "The Go programming language — an open source language that makes it easy to build simple, reliable, and efficient software.", stargazers_count: 120000, forks_count: 17000, open_issues_count: 8200, watchers_count: 3500, language: "Go", updated_at: "2024-01-15T14:00:00Z", created_at: "2014-08-19T00:00:00Z", topics: ["go", "golang", "compiler", "language"], html_url: "https://github.com/golang/go", license: { spdx_id: "BSD-3-Clause" }, default_branch: "master", size: 390000, allow_forking: true },
  { id: 6, full_name: "rust-lang/rust", name: "rust", owner: { login: "rust-lang", avatar_url: "https://avatars.githubusercontent.com/u/5430905?v=4" }, description: "Empowering everyone to build reliable and efficient software. A language empowering everyone to build reliable and efficient software.", stargazers_count: 94000, forks_count: 12100, open_issues_count: 9600, watchers_count: 1500, language: "Rust", updated_at: "2024-01-16T09:00:00Z", created_at: "2010-06-16T00:00:00Z", topics: ["rust", "systems-programming", "memory-safety"], html_url: "https://github.com/rust-lang/rust", license: { spdx_id: "MIT" }, default_branch: "master", size: 940000, allow_forking: true },
  { id: 7, full_name: "openai/whisper", name: "whisper", owner: { login: "openai", avatar_url: "https://avatars.githubusercontent.com/u/14957082?v=4" }, description: "Robust Speech Recognition via Large-Scale Weak Supervision. A general-purpose speech recognition model trained on 680,000 hours of data.", stargazers_count: 66000, forks_count: 7800, open_issues_count: 1400, watchers_count: 820, language: "Python", updated_at: "2024-01-13T11:00:00Z", created_at: "2022-09-16T00:00:00Z", topics: ["speech-recognition", "ai", "machine-learning", "transformer"], html_url: "https://github.com/openai/whisper", license: { spdx_id: "MIT" }, default_branch: "main", size: 12000, allow_forking: true },
  { id: 8, full_name: "denoland/deno", name: "deno", owner: { login: "denoland", avatar_url: "https://avatars.githubusercontent.com/u/42048915?v=4" }, description: "A modern runtime for JavaScript and TypeScript. Uses V8 and is built in Rust. Secure by default.", stargazers_count: 92000, forks_count: 5100, open_issues_count: 1700, watchers_count: 1200, language: "Rust", updated_at: "2024-01-14T15:00:00Z", created_at: "2018-05-14T00:00:00Z", topics: ["deno", "typescript", "javascript", "rust"], html_url: "https://github.com/denoland/deno", license: { spdx_id: "MIT" }, default_branch: "main", size: 78000, allow_forking: true },
  { id: 9, full_name: "django/django", name: "django", owner: { login: "django", avatar_url: "https://avatars.githubusercontent.com/u/27804?v=4" }, description: "The Web framework for perfectionists with deadlines. Django makes it easier to build better web apps more quickly and with less code.", stargazers_count: 77000, forks_count: 31000, open_issues_count: 190, watchers_count: 2300, language: "Python", updated_at: "2024-01-15T18:00:00Z", created_at: "2012-04-28T00:00:00Z", topics: ["python", "django", "web-framework", "orm"], html_url: "https://github.com/django/django", license: { spdx_id: "BSD-3-Clause" }, default_branch: "main", size: 230000, allow_forking: true },
  { id: 10, full_name: "kubernetes/kubernetes", name: "kubernetes", owner: { login: "kubernetes", avatar_url: "https://avatars.githubusercontent.com/u/13629408?v=4" }, description: "Production-Grade Container Scheduling and Management. Automate deployment, scaling, and management of containerized applications.", stargazers_count: 108000, forks_count: 38000, open_issues_count: 2400, watchers_count: 3300, language: "Go", updated_at: "2024-01-16T07:00:00Z", created_at: "2014-06-06T00:00:00Z", topics: ["kubernetes", "containers", "devops", "cloud-native"], html_url: "https://github.com/kubernetes/kubernetes", license: { spdx_id: "Apache-2.0" }, default_branch: "master", size: 1960000, allow_forking: true },
  { id: 11, full_name: "sveltejs/svelte", name: "svelte", owner: { login: "sveltejs", avatar_url: "https://avatars.githubusercontent.com/u/23617963?v=4" }, description: "Cybernetically enhanced web apps. Svelte is compiled away with zero runtime overhead — write less code, get better results.", stargazers_count: 77000, forks_count: 4100, open_issues_count: 760, watchers_count: 890, language: "TypeScript", updated_at: "2024-01-14T20:00:00Z", created_at: "2016-11-20T00:00:00Z", topics: ["svelte", "frontend", "compiler", "reactive"], html_url: "https://github.com/sveltejs/svelte", license: { spdx_id: "MIT" }, default_branch: "main", size: 52000, allow_forking: true },
  { id: 12, full_name: "tiangolo/fastapi", name: "fastapi", owner: { login: "tiangolo", avatar_url: "https://avatars.githubusercontent.com/u/1326112?v=4" }, description: "FastAPI framework, high performance, easy to learn, fast to code, ready for production. Built on Starlette and Pydantic.", stargazers_count: 72000, forks_count: 6200, open_issues_count: 220, watchers_count: 730, language: "Python", updated_at: "2024-01-13T09:00:00Z", created_at: "2018-12-08T00:00:00Z", topics: ["python", "fastapi", "api", "openapi"], html_url: "https://github.com/tiangolo/fastapi", license: { spdx_id: "MIT" }, default_branch: "master", size: 14000, allow_forking: true },
];

const fmt = (n) => n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n);
const timeAgo = (d) => {
  const s = (Date.now() - new Date(d)) / 1000;
  if (s < 3600) return Math.floor(s / 60) + "m ago";
  if (s < 86400) return Math.floor(s / 3600) + "h ago";
  if (s < 2592000) return Math.floor(s / 86400) + "d ago";
  return Math.floor(s / 2592000) + "mo ago";
};

const PIE_BAR_COLORS = ["#3fb950","#58a6ff","#bc8cff","#ffa657","#f85149","#e3b341","#39d353"];

// SVG Icons
const StarIcon = () => <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.873 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/></svg>;
const ForkIcon = () => <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z"/></svg>;
const IssueIcon = () => <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"/></svg>;
const RepoIcon = () => <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8Z"/></svg>;
const GHLogo = () => <svg height="28" viewBox="0 0 16 16" fill="#e6edf3"><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>;

function RepoCard({ repo, bookmarked, onBookmark, onOpenModal }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: GH.surface, border: `1px solid ${hov ? "#444c56" : GH.border}`, borderRadius: 6, padding: 16, transition: "border-color 0.15s", position: "relative" }}
    >
      {/* Language top bar */}
      {repo.language && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, borderRadius: "6px 6px 0 0", background: LANG_COLORS[repo.language] || "#ccc" }} />}

      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginTop: 4 }}>
        <img
          src={repo.owner.avatar_url} alt=""
          style={{ width: 22, height: 22, borderRadius: "50%", border: `1px solid ${GH.border}`, flexShrink: 0, cursor: "pointer" }}
          onClick={() => onOpenModal(repo)}
          onError={e => { e.target.onerror = null; e.target.src = `https://ui-avatars.com/api/?name=${repo.owner.login}&background=21262d&color=8b949e&size=40`; }}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 4, flexWrap: "wrap" }}>
            <span style={{ color: GH.textMuted, fontSize: 14, cursor: "pointer" }} onClick={() => onOpenModal(repo)}>{repo.owner.login}</span>
            <span style={{ color: GH.textFaint, fontSize: 14 }}>/</span>
            <span style={{ color: GH.blue, fontSize: 14, fontWeight: 700, cursor: "pointer", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} onClick={() => onOpenModal(repo)}>{repo.name}</span>
            <span style={{ fontSize: 10, padding: "1px 7px", border: `1px solid ${GH.border}`, borderRadius: 20, color: GH.textFaint, marginLeft: 4 }}>Public</span>
          </div>
          <p style={{ fontSize: 12, color: GH.textMuted, margin: "0 0 10px", lineHeight: 1.6, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
            {repo.description}
          </p>
          {/* Topics */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 10 }}>
            {repo.topics.slice(0, 4).map(t => (
              <span key={t} style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20, background: "rgba(56,139,253,0.1)", color: GH.blue, border: "1px solid rgba(56,139,253,0.2)" }}>{t}</span>
            ))}
          </div>
          {/* Stats */}
          <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
            {repo.language && (
              <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: GH.textMuted }}>
                <span style={{ width: 11, height: 11, borderRadius: "50%", background: LANG_COLORS[repo.language] }} />{repo.language}
              </span>
            )}
            <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: GH.textMuted }}><StarIcon /> {fmt(repo.stargazers_count)}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: GH.textMuted }}><ForkIcon /> {fmt(repo.forks_count)}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: GH.textMuted }}><IssueIcon /> {repo.open_issues_count}</span>
            <span style={{ marginLeft: "auto", fontSize: 11, color: GH.textFaint }}>Updated {timeAgo(repo.updated_at)}</span>
          </div>
        </div>
        {/* Star button */}
        <button
          onClick={() => onBookmark(repo)}
          style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 5, background: "none", border: `1px solid ${GH.border}`, borderRadius: 6, padding: "4px 12px", color: bookmarked ? GH.yellow : GH.textMuted, cursor: "pointer", fontSize: 12, fontWeight: 500, transition: "all 0.15s", background: bookmarked ? "rgba(227,179,65,0.1)" : "transparent" }}
        >
          <StarIcon /> {bookmarked ? "Starred" : "Star"}
        </button>
      </div>
    </div>
  );
}

function Modal({ repo, onClose, note, onSaveNote }) {
  const [localNote, setLocalNote] = useState(note || "");
  const starHistory = Array.from({ length: 8 }, (_, i) => ({
    month: ["Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan"][i],
    stars: Math.floor(repo.stargazers_count * (0.55 + i * 0.065)),
  }));
  const issueData = Array.from({ length: 6 }, (_, i) => ({
    week: `W${i+1}`,
    open: Math.floor(repo.open_issues_count * (0.3 + Math.random() * 0.4)),
    closed: Math.floor(repo.open_issues_count * (0.4 + Math.random() * 0.5)),
  }));
  const langDist = [{ name: repo.language || "Other", pct: 62 },{ name: "Markdown", pct: 18 },{ name: "Shell", pct: 12 },{ name: "Other", pct: 8 }];

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(1,4,9,0.82)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: GH.surface, border: `1px solid ${GH.border}`, borderRadius: 8, width: "100%", maxWidth: 900, maxHeight: "92vh", overflowY: "auto" }}>
        {/* Header */}
        <div style={{ padding: "14px 20px", borderBottom: `1px solid ${GH.border}`, display: "flex", alignItems: "center", gap: 12, position: "sticky", top: 0, background: GH.surface, zIndex: 10 }}>
          <img src={repo.owner.avatar_url} alt="" style={{ width: 30, height: 30, borderRadius: "50%", border: `1px solid ${GH.border}` }} onError={e => { e.target.onerror=null; e.target.src=`https://ui-avatars.com/api/?name=${repo.owner.login}&background=21262d&color=8b949e`; }} />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              <span style={{ color: GH.textMuted, fontSize: 15 }}>{repo.owner.login}</span>
              <span style={{ color: GH.textFaint }}>/</span>
              <span style={{ color: GH.blue, fontWeight: 700, fontSize: 15 }}>{repo.name}</span>
              <span style={{ fontSize: 10, padding: "1px 7px", border: `1px solid ${GH.border}`, borderRadius: 20, color: GH.textFaint }}>Public</span>
              {repo.license && <span style={{ fontSize: 10, padding: "1px 7px", border: `1px solid ${GH.border}`, borderRadius: 20, color: GH.textFaint }}>{repo.license.spdx_id}</span>}
            </div>
            <div style={{ fontSize: 12, color: GH.textMuted, marginTop: 3 }}>{repo.description}</div>
          </div>
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            <a href={repo.html_url} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 5, padding: "5px 14px", background: GH.accent, border: `1px solid ${GH.accentHover}`, borderRadius: 6, color: "#fff", fontSize: 12, fontWeight: 600, textDecoration: "none" }}>
              <RepoIcon /> Open on GitHub
            </a>
            <button onClick={onClose} style={{ background: "none", border: `1px solid ${GH.border}`, borderRadius: 6, width: 32, height: 32, color: GH.textMuted, cursor: "pointer", fontSize: 16 }}>✕</button>
          </div>
        </div>

        <div style={{ padding: 20 }}>
          {/* Stat pills - GitHub style */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
            {[
              ["Watch", fmt(repo.watchers_count), GH.textMuted],
              ["Star", fmt(repo.stargazers_count), GH.yellow],
              ["Fork", fmt(repo.forks_count), GH.blue],
              ["Issues", fmt(repo.open_issues_count), GH.green],
            ].map(([label, val, col]) => (
              <div key={label} style={{ display: "flex", border: `1px solid ${GH.border}`, borderRadius: 6, overflow: "hidden" }}>
                <div style={{ padding: "5px 12px", background: GH.bg, fontSize: 12, color: GH.textMuted, borderRight: `1px solid ${GH.border}`, display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ color: col }}>{label === "Star" ? <StarIcon/> : label === "Fork" ? <ForkIcon/> : label === "Issues" ? <IssueIcon/> : "👁"}</span> {label}
                </div>
                <div style={{ padding: "5px 12px", fontSize: 12, fontWeight: 600, color: GH.text }}>{val}</div>
              </div>
            ))}
          </div>

          {/* Charts row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            <div style={{ background: GH.bg, border: `1px solid ${GH.border}`, borderRadius: 6, padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: GH.text, marginBottom: 14 }}>⭐ Star History</div>
              <ResponsiveContainer width="100%" height={150}>
                <LineChart data={starHistory}>
                  <XAxis dataKey="month" tick={{ fill: GH.textFaint, fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip contentStyle={{ background: "#1c2128", border: `1px solid ${GH.border}`, borderRadius: 6, color: GH.text, fontSize: 11 }} formatter={v => [fmt(v), "Stars"]} />
                  <Line type="monotone" dataKey="stars" stroke={GH.green} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div style={{ background: GH.bg, border: `1px solid ${GH.border}`, borderRadius: 6, padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: GH.text, marginBottom: 14 }}>🐛 Issue Activity</div>
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={issueData} barGap={2}>
                  <XAxis dataKey="week" tick={{ fill: GH.textFaint, fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip contentStyle={{ background: "#1c2128", border: `1px solid ${GH.border}`, borderRadius: 6, color: GH.text, fontSize: 11 }} />
                  <Bar dataKey="closed" fill={GH.green} radius={[3,3,0,0]} />
                  <Bar dataKey="open" fill={GH.red} radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", gap: 12, marginTop: 6, fontSize: 11, color: GH.textFaint }}>
                <span><span style={{ color: GH.green }}>■</span> Closed</span>
                <span><span style={{ color: GH.red }}>■</span> Open</span>
              </div>
            </div>
          </div>

          {/* Language + Info */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            <div style={{ background: GH.bg, border: `1px solid ${GH.border}`, borderRadius: 6, padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: GH.text, marginBottom: 12 }}>Languages</div>
              <div style={{ height: 8, borderRadius: 4, overflow: "hidden", display: "flex", marginBottom: 14 }}>
                {langDist.map((d,i) => <div key={i} style={{ width: d.pct+"%", background: PIE_BAR_COLORS[i] }} />)}
              </div>
              {langDist.map((d,i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8, fontSize: 12 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 6, color: GH.textMuted }}>
                    <span style={{ width: 10, height: 10, borderRadius: "50%", background: PIE_BAR_COLORS[i] }} />{d.name}
                  </span>
                  <span style={{ color: GH.textFaint }}>{d.pct}%</span>
                </div>
              ))}
            </div>
            <div style={{ background: GH.bg, border: `1px solid ${GH.border}`, borderRadius: 6, padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: GH.text, marginBottom: 12 }}>About</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  ["🌿 Default branch", repo.default_branch],
                  ["📄 License", repo.license?.spdx_id || "No license"],
                  ["📅 Created", new Date(repo.created_at).getFullYear()],
                  ["📦 Size", repo.size > 1024 ? (repo.size/1024).toFixed(1)+"MB" : repo.size+"KB"],
                  ["🍴 Forking", repo.allow_forking ? "Allowed" : "Disabled"],
                ].map(([k,v]) => (
                  <div key={k} style={{ fontSize: 12, display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: GH.textFaint }}>{k}</span>
                    <span style={{ color: GH.textMuted, fontWeight: 500 }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${GH.borderMuted}` }}>
                <div style={{ fontSize: 12, color: GH.textFaint, marginBottom: 8 }}>Topics</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {repo.topics.map(t => (
                    <span key={t} style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20, background: "rgba(56,139,253,0.1)", color: GH.blue, border: "1px solid rgba(56,139,253,0.2)" }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div style={{ background: GH.bg, border: `1px solid ${GH.border}`, borderRadius: 6, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: GH.text, marginBottom: 10 }}>📝 My Notes</div>
            <textarea
              value={localNote} onChange={e => setLocalNote(e.target.value)}
              placeholder="Add notes about this repository..."
              rows={3}
              style={{ width: "100%", background: GH.surface, border: `1px solid ${GH.border}`, borderRadius: 6, color: GH.text, padding: "8px 12px", fontSize: 13, outline: "none", resize: "vertical", fontFamily: "inherit", lineHeight: 1.6, boxSizing: "border-box" }}
              onFocus={e => e.target.style.borderColor = GH.blue} onBlur={e => e.target.style.borderColor = GH.border}
            />
            <button onClick={() => onSaveNote(repo.id, localNote)} style={{ marginTop: 8, padding: "5px 16px", background: GH.accent, border: `1px solid ${GH.accentHover}`, borderRadius: 6, color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              Save note
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [lang, setLang] = useState("All");
  const [sort, setSort] = useState("stars");
  const [tab, setTab] = useState("repos");
  const [modal, setModal] = useState(null);
  const [bookmarks, setBookmarks] = useState({});
  const [notes, setNotes] = useState({});
  const [notif, setNotif] = useState("");

  const notify = msg => { setNotif(msg); setTimeout(() => setNotif(""), 2200); };
  const toggleBookmark = repo => {
    setBookmarks(p => {
      const next = { ...p, [repo.id]: !p[repo.id] };
      notify(next[repo.id] ? `★ Starred ${repo.name}` : `Unstarred ${repo.name}`);
      return next;
    });
  };

  const LANGUAGES = ["All", ...Array.from(new Set(SAMPLE_REPOS.map(r => r.language).filter(Boolean))).sort()];

  const filtered = SAMPLE_REPOS.filter(r => {
    const q = search.toLowerCase();
    return (!q || r.full_name.toLowerCase().includes(q) || r.description?.toLowerCase().includes(q) || r.topics.some(t => t.includes(q)))
      && (lang === "All" || r.language === lang)
      && (tab !== "bookmarks" || bookmarks[r.id]);
  }).sort((a, b) =>
    sort === "stars" ? b.stargazers_count - a.stargazers_count
    : sort === "forks" ? b.forks_count - a.forks_count
    : new Date(b.updated_at) - new Date(a.updated_at)
  );

  const langDist = Object.entries(SAMPLE_REPOS.reduce((a, r) => { if (r.language) a[r.language] = (a[r.language]||0)+1; return a; }, {}))
    .map(([name, value]) => ({ name, value })).sort((a,b) => b.value - a.value);
  const total = langDist.reduce((s, d) => s + d.value, 0);

  const topChart = [...SAMPLE_REPOS].sort((a,b) => b.stargazers_count - a.stargazers_count).slice(0, 8)
    .map(r => ({ name: r.name.slice(0, 8), stars: r.stargazers_count, forks: r.forks_count }));

  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif", background: GH.bg, minHeight: "100vh", color: GH.text }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} ::-webkit-scrollbar{width:6px} ::-webkit-scrollbar-track{background:${GH.bg}} ::-webkit-scrollbar-thumb{background:${GH.border};border-radius:3px} a{color:${GH.blue};text-decoration:none}`}</style>

      {/* HEADER */}
      <header style={{ background: "#161b22", borderBottom: `1px solid ${GH.border}`, padding: "0 24px", position: "sticky", top: 0, zIndex: 200 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", gap: 16, height: 62 }}>
          <GHLogo />
          {/* Search bar */}
          <div style={{ position: "relative", flex: 1, maxWidth: 380 }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill={GH.textFaint} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z"/></svg>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search repositories..."
              style={{ width: "100%", background: GH.bg, border: `1px solid ${GH.border}`, borderRadius: 6, padding: "6px 12px 6px 32px", color: GH.text, fontSize: 13, outline: "none" }}
              onFocus={e => e.target.style.borderColor = GH.blue} onBlur={e => e.target.style.borderColor = GH.border}
            />
          </div>
          {/* Nav */}
          <nav style={{ display: "flex", gap: 2 }}>
            {[["repos","📦 Explore"],["analytics","📊 Analytics"],["bookmarks","⭐ Starred"]].map(([v, label]) => (
              <button key={v} onClick={() => setTab(v)} style={{ background: tab===v ? "rgba(255,255,255,0.05)" : "none", border: "none", padding: "8px 14px", borderRadius: 6, color: tab===v ? GH.text : GH.textMuted, fontSize: 13, cursor: "pointer", fontWeight: tab===v ? 600 : 400 }}>
                {label}{v==="bookmarks" && Object.values(bookmarks).filter(Boolean).length > 0 && <span style={{ marginLeft: 5, background: GH.accent, borderRadius: 20, padding: "1px 6px", fontSize: 10, color: "#fff" }}>{Object.values(bookmarks).filter(Boolean).length}</span>}
              </button>
            ))}
          </nav>
          {/* Avatar */}
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#21262d", border: `1px solid ${GH.border}`, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", marginLeft: "auto" }}>
            <svg viewBox="0 0 16 16" fill={GH.textMuted} width="20" height="20"><path d="M10.561 8.073a6.005 6.005 0 0 1 3.432 5.142.75.75 0 1 1-1.498.07 4.5 4.5 0 0 0-8.99 0 .75.75 0 0 1-1.498-.07 6.004 6.004 0 0 1 3.431-5.142 3.999 3.999 0 1 1 5.123 0ZM10.5 5a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z"/></svg>
          </div>
        </div>
      </header>

      {/* NOTIFICATION */}
      {notif && (
        <div style={{ position: "fixed", bottom: 20, right: 20, background: "#1f2937", border: `1px solid ${GH.green}`, borderRadius: 6, padding: "10px 16px", fontSize: 13, color: GH.text, zIndex: 2000, boxShadow: "0 8px 24px rgba(0,0,0,0.5)", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ color: GH.green, fontWeight: 700 }}>✓</span> {notif}
        </div>
      )}

      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "24px" }}>

        {/* REPOS / BOOKMARKS TAB */}
        {(tab === "repos" || tab === "bookmarks") && (
          <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 24 }}>
            {/* Sidebar */}
            <aside style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Language filter */}
              <div style={{ background: GH.surface, border: `1px solid ${GH.border}`, borderRadius: 6, overflow: "hidden" }}>
                <div style={{ padding: "12px 16px", borderBottom: `1px solid ${GH.border}`, fontSize: 13, fontWeight: 600 }}>Language</div>
                {LANGUAGES.map(l => (
                  <button key={l} onClick={() => setLang(l)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", background: lang===l ? "rgba(56,139,253,0.08)" : "none", border: "none", borderLeft: `3px solid ${lang===l ? GH.blue : "transparent"}`, padding: "8px 14px", color: lang===l ? GH.text : GH.textMuted, fontSize: 13, cursor: "pointer", textAlign: "left" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      {l !== "All" && <span style={{ width: 10, height: 10, borderRadius: "50%", background: LANG_COLORS[l]||"#ccc" }} />}{l}
                    </span>
                    <span style={{ fontSize: 11, color: GH.textFaint, background: GH.bg, borderRadius: 20, padding: "1px 7px", border: `1px solid ${GH.border}` }}>
                      {l === "All" ? SAMPLE_REPOS.length : SAMPLE_REPOS.filter(r => r.language===l).length}
                    </span>
                  </button>
                ))}
              </div>
              {/* Sort */}
              <div style={{ background: GH.surface, border: `1px solid ${GH.border}`, borderRadius: 6, overflow: "hidden" }}>
                <div style={{ padding: "12px 16px", borderBottom: `1px solid ${GH.border}`, fontSize: 13, fontWeight: 600 }}>Sort by</div>
                {[["stars","⭐ Most Stars"],["forks","🍴 Most Forks"],["updated","🕐 Recent"]].map(([v,label]) => (
                  <button key={v} onClick={() => setSort(v)} style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", background: sort===v?"rgba(56,139,253,0.08)":"none", border:"none", borderLeft:`3px solid ${sort===v?GH.blue:"transparent"}`, padding:"8px 14px", color:sort===v?GH.text:GH.textMuted, fontSize:13, cursor:"pointer" }}>
                    {label}
                  </button>
                ))}
              </div>
            </aside>

            {/* Repo list */}
            <div>
              <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
                <span style={{ fontSize: 14, color: GH.textMuted }}><b style={{ color: GH.text }}>{filtered.length}</b> repositories</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {filtered.length === 0 ? (
                  <div style={{ textAlign: "center", padding: 60, color: GH.textFaint, border: `1px solid ${GH.border}`, borderRadius: 6 }}>
                    <div style={{ fontSize: 36, marginBottom: 10 }}>🔍</div>
                    <div style={{ fontSize: 16, marginBottom: 6 }}>No repositories match your search</div>
                    <div style={{ fontSize: 13 }}>Try a different query or filter</div>
                  </div>
                ) : filtered.map(repo => (
                  <RepoCard key={repo.id} repo={repo} bookmarked={!!bookmarks[repo.id]} onBookmark={toggleBookmark} onOpenModal={setModal} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ANALYTICS TAB */}
        {tab === "analytics" && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 20 }}>Analytics Overview</h2>
            {/* Summary cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
              {[
                ["📦 Total Repos", SAMPLE_REPOS.length, GH.blue],
                ["⭐ Total Stars", fmt(SAMPLE_REPOS.reduce((s,r)=>s+r.stargazers_count,0)), GH.yellow],
                ["🍴 Total Forks", fmt(SAMPLE_REPOS.reduce((s,r)=>s+r.forks_count,0)), GH.purple],
                ["★ Starred by You", Object.values(bookmarks).filter(Boolean).length, GH.green],
              ].map(([label, val, color]) => (
                <div key={label} style={{ background: GH.surface, border: `1px solid ${GH.border}`, borderRadius: 6, padding: "20px 22px" }}>
                  <div style={{ fontSize: 12, color: GH.textMuted, marginBottom: 8 }}>{label}</div>
                  <div style={{ fontSize: 28, fontWeight: 700, color }}>{val}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              {/* Stars chart */}
              <div style={{ background: GH.surface, border: `1px solid ${GH.border}`, borderRadius: 6, padding: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Stars & Forks by Repo</div>
                <ResponsiveContainer width="100%" height={230}>
                  <BarChart data={topChart} margin={{ left: -20 }}>
                    <XAxis dataKey="name" tick={{ fill: GH.textFaint, fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: GH.textFaint, fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: "#1c2128", border: `1px solid ${GH.border}`, borderRadius: 6, color: GH.text, fontSize: 11 }} formatter={v => [fmt(v)]} />
                    <Bar dataKey="stars" fill={GH.yellow} radius={[3,3,0,0]} />
                    <Bar dataKey="forks" fill={GH.blue} radius={[3,3,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", gap: 16, marginTop: 8, fontSize: 11, color: GH.textFaint }}>
                  <span><span style={{ color: GH.yellow }}>■</span> Stars</span>
                  <span><span style={{ color: GH.blue }}>■</span> Forks</span>
                </div>
              </div>
              {/* Language distribution */}
              <div style={{ background: GH.surface, border: `1px solid ${GH.border}`, borderRadius: 6, padding: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Language Distribution</div>
                <div style={{ height: 10, borderRadius: 6, overflow: "hidden", display: "flex", marginBottom: 18 }}>
                  {langDist.map((d,i) => <div key={i} title={d.name} style={{ width: (d.value/total*100)+"%", background: LANG_COLORS[d.name]||PIE_BAR_COLORS[i] }} />)}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {langDist.map((d,i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12 }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 5, color: GH.textMuted }}>
                        <span style={{ width: 10, height: 10, borderRadius: "50%", background: LANG_COLORS[d.name]||PIE_BAR_COLORS[i] }} />{d.name}
                      </span>
                      <span style={{ color: GH.textFaint }}>{(d.value/total*100).toFixed(0)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Table */}
            <div style={{ background: GH.surface, border: `1px solid ${GH.border}`, borderRadius: 6, overflow: "hidden" }}>
              <div style={{ padding: "14px 20px", borderBottom: `1px solid ${GH.border}`, fontSize: 14, fontWeight: 600 }}>All Repositories</div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${GH.border}` }}>
                    {["Repository","Language","Stars","Forks","Issues","Updated"].map(h => (
                      <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 12, color: GH.textFaint, fontWeight: 500 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...SAMPLE_REPOS].sort((a,b) => b.stargazers_count - a.stargazers_count).map(r => (
                    <tr key={r.id} onClick={() => setModal(r)} style={{ borderBottom: `1px solid ${GH.borderMuted}`, cursor: "pointer" }}
                      onMouseEnter={e => e.currentTarget.style.background="#1c2128"}
                      onMouseLeave={e => e.currentTarget.style.background="transparent"}
                    >
                      <td style={{ padding: "10px 16px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <img src={r.owner.avatar_url} style={{ width: 18, height: 18, borderRadius: "50%" }} onError={e=>{e.target.onerror=null;e.target.src=`https://ui-avatars.com/api/?name=${r.owner.login}&background=21262d&color=8b949e`}} />
                          <span style={{ color: GH.blue, fontSize: 13 }}>{r.full_name}</span>
                        </div>
                      </td>
                      <td style={{ padding: "10px 16px" }}>
                        {r.language && <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: GH.textMuted }}>
                          <span style={{ width: 10, height: 10, borderRadius: "50%", background: LANG_COLORS[r.language] }} />{r.language}
                        </span>}
                      </td>
                      <td style={{ padding: "10px 16px", fontSize: 12, color: GH.textMuted }}>{fmt(r.stargazers_count)}</td>
                      <td style={{ padding: "10px 16px", fontSize: 12, color: GH.textMuted }}>{fmt(r.forks_count)}</td>
                      <td style={{ padding: "10px 16px", fontSize: 12, color: GH.textMuted }}>{r.open_issues_count}</td>
                      <td style={{ padding: "10px 16px", fontSize: 12, color: GH.textFaint }}>{timeAgo(r.updated_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {modal && <Modal repo={modal} onClose={() => setModal(null)} note={notes[modal.id]||""} onSaveNote={(id, t) => { setNotes(p => ({...p, [id]: t})); notify("Note saved!"); }} />}
    </div>
  );
}
