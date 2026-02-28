# 🔭 GitHub Open Source Explorer

> A GitHub-themed interactive dashboard to explore, filter, and analyze trending open-source repositories — built with React.js and Recharts.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-Latest-22B5BF?style=flat)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-000000?style=flat&logo=vercel&logoColor=white)

---

## ✨ Features

- 🔍 **Live Search** — Search across repo names, descriptions, and topics
- 🏷️ **Language Filter** — Filter by 10+ programming languages with counts
- ⭐ **Sort Options** — Sort by Most Stars, Most Forks, or Recently Updated
- 📊 **Analytics Dashboard** — Bar charts, language distribution, and data table
- 📈 **Repo Detail Modal** — Star history, issue activity charts, language breakdown
- 🔖 **Bookmarking** — Star/unstar repos with a dedicated Starred tab
- 📝 **Notes** — Write and save personal notes for any repository
- 🎨 **GitHub Dark Theme** — Pixel-perfect GitHub UI with real Octicon SVGs and owner avatars

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/Bulletguitarist/Github-explorer.git

# 2. Go into the project folder
cd Github-explorer

# 3. Install dependencies
npm install

# 4. Install Recharts (if not already installed)
npm install recharts

# 5. Start the development server
npm start
```

App will open at **github-explorer-3dwy.vercel.app** 

---

## 🏗️ Project Structure

```
github-explorer/
├── public/
│   └── index.html
├── src/
│   └── App.js          ← Entire app (components + data + logic)
├── package.json
└── README.md
```

### Components

| Component | Description |
|-----------|-------------|
| `App` | Root component — state, filtering, sorting, tab routing |
| `RepoCard` | Single repo card with stats, avatar, topics, star button |
| `Modal` | Full-screen detail popup with charts, about info, notes |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React.js** (CRA) | UI framework |
| **Recharts** | Bar, Line, Pie charts |
| **Inline CSS** | GitHub-themed dark UI |
| **GitHub CDN** | Owner avatars |
| **Vercel** | Deployment & CI/CD |

---

## 📊 Dataset

Ships with **12 pre-loaded repositories** covering major languages:

| Repo | Language | Stars |
|------|----------|-------|
| facebook/react | JavaScript | 221k |
| torvalds/linux | C++ | 170k |
| microsoft/vscode | TypeScript | 160k |
| kubernetes/kubernetes | Go | 108k |
| vercel/next.js | TypeScript | 122k |
| rust-lang/rust | Rust | 94k |
| + 6 more... | | |

> To use **live GitHub API data**, replace `SAMPLE_REPOS` with a `fetch()` call:
> ```js
> useEffect(() => {
>   fetch("https://api.github.com/search/repositories?q=stars:>10000&sort=stars")
>     .then(res => res.json())
>     .then(data => setRepos(data.items));
> }, []);
> ```

---

## 🚢 Deployment

This project is deployed on **Vercel** with automatic CI/CD:

```bash
# Push to GitHub → Vercel auto-deploys
git add .
git commit -m "your message"
git push
```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## 🐛 Known Issues Fixed

| Issue | Fix |
|-------|-----|
| `no-dupe-keys` ESLint error (Vercel build) | Removed duplicate `background` property |
| `jsx-a11y/alt-text` warning | Added `alt` attribute to all `img` tags |

---

## 🔮 Future Plans

- [ ] Live GitHub REST API integration with auth token
- [ ] localStorage persistence for bookmarks and notes
- [ ] GitHub OAuth login
- [ ] Compare two repos side-by-side
- [ ] Dark / Light theme toggle
- [ ] Export bookmarks as JSON

