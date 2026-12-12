# 🌐 JSON-Driven Personal Portfolio Website

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-0F6B63?style=flat-square&logo=json&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

A responsive, accessible, JSON-driven personal portfolio website built for **IT 110 – Final Project**. All portfolio data is stored in `data/portfolio.json` and rendered dynamically into semantic HTML5 using vanilla JavaScript (`fetch()` and `response.json()`).

---

## 👤 Author

| Field | Details |
| :--- | :--- |
| **Name** | Lacely Ann Cosep |
| **Email** | [lacelyann15@gmail.com](mailto:lacelyann15@gmail.com) |
| **Course** | IT 110 – Final Project |
| **Section** | *(Add your section here)* |

## 🔗 Project Links

- **GitHub Profile:** [github.com/lacelyAnn](https://github.com/lacelyAnn)
- **Repository:** [github.com/lacelyAnn/Cosep_LacelyAnn](https://github.com/lacelyAnn/Cosep_LacelyAnn)
- **Live Site (GitHub Pages):** [lacelyann.github.io/Cosep_LacelyAnn/](https://lacelyann.github.io/Cosep_LacelyAnn/)

---

## 📄 Overview

This website separates structured content (`data/portfolio.json`) from markup (`index.html`), styling (`css/style.css`), and rendering logic (`js/script.js`). Adding a new project, skill item, education record, or social link to `data/portfolio.json` updates the page automatically upon refresh without modifying any HTML or JavaScript code.

## 🛠️ Technologies

| Technology | Role in the Project |
| :--- | :--- |
| **HTML5** | Semantic structure (`header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`) and accessibility landmarks |
| **CSS3** | Custom properties, Flexbox, CSS Grid, responsive `@media` breakpoints, light/dark themes, and `:focus-visible` states |
| **Vanilla JavaScript** | Asynchronous `fetch()`, `response.json()`, `try/catch` error handling, safe DOM creation, and interactive features |
| **Static JSON** | Centralized, structured data source located in `data/portfolio.json` |
| **GitHub Pages** | Public static hosting using repository-relative asset paths |

## ✨ Features

### Data-Driven Rendering
- Fetches `data/portfolio.json` asynchronously via `fetch()` and validates `response.ok` before parsing
- Displays a visible **loading spinner** while retrieving data and a clear **error panel with a Retry button** if loading fails
- Dynamically renders `skills`, `projects`, `education`, `socialLinks`, and `about.interests` arrays

### Interactive JavaScript Features
1. **Dark / Light Theme Toggle** — Persists theme preference in `localStorage` and respects system settings
2. **Mobile Navigation Menu** — Accessible toggle button (`aria-expanded`) with auto-close and `Escape` key support
3. **Dynamic Technology Filter** — Automatically builds filter pills from the `technologies` array in `portfolio.json`
4. **Live Project Search** — Filters projects in real time by title, description, or technology with match counts and a reset action
5. **Active Section Scrollspy** — Highlights the current section in the navigation bar via `IntersectionObserver`
6. **Back-to-Top & Copy Email** — Smooth scroll back to top and one-click email copying with accessible status feedback

---

## 📁 Folder Structure

```text
Cosep_LacelyAnn/
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── profile.jpg
    ├── project1.jpg
    ├── project2.jpg
    └── project3.jpg
```

> **Note:** Rename the submitted folder copy to `Cosep_LacelyAnn_<Section>` before final submission.

## 💻 Running Locally

Browsers block `fetch()` on `file://` URLs, so preview the site using a local static server:

```bash
# Option 1: Node.js (no installation into project folder)
npx serve .

# Option 2: Python
python -m http.server 8000

# Option 3: VS Code Live Server
# Right-click index.html -> Open with Live Server
```

### Final Data-Driven Test
1. Open `data/portfolio.json`.
2. Add a new project object inside `"projects"` with `title`, `description`, `image`, `technologies`, and `link`.
3. Save the file and refresh the browser — the new project card and technology filter pill appear automatically.

## 🚀 Deployment

1. Push all files to the public repository with `index.html` at the root.
2. Open **Settings → Pages** in GitHub.
3. Under **Build and deployment**, select **Deploy from a branch** → branch **`main`** → folder **`/(root)`** → **Save**.
4. Verify the live site at [https://lacelyann.github.io/Cosep_LacelyAnn/](https://lacelyann.github.io/Cosep_LacelyAnn/) and capture desktop and mobile screenshots for submission.
