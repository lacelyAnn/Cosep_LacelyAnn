# JSON-Driven Personal Portfolio Website

A responsive, accessible, JSON-driven personal portfolio website created for **IT 110 – Final Project**. All portfolio content—personal profile, about details, skills, projects, education, contact information, and social links—is stored in `data/portfolio.json` and rendered dynamically into semantic HTML5 using vanilla JavaScript (`fetch()` + `response.json()`).

## Author

- **Name:** Lacely Ann Cosep
- **Course:** IT 110 – Final Project
- **Section:** *(Add your section here)*

## Links

- **GitHub Profile:** https://github.com/lacelyAnn
- **GitHub Repository:** https://github.com/lacelyAnn/cosep-lacelyann-portfolio *(update if you use a different repo name)*
- **Live GitHub Pages Site:** https://lacelyann.github.io/cosep-lacelyann-portfolio/ *(update after enabling GitHub Pages)*

## Project Description

This project demonstrates separating structured content (`data/portfolio.json`) from presentation (`index.html` and `css/style.css`) and dynamic client-side rendering (`js/script.js`). Adding a new project, skill category, education entry, or social link to `data/portfolio.json` updates the webpage automatically after a refresh with zero changes to the HTML template or JavaScript rendering logic.

## Technologies Used

- **HTML5** — Semantic elements (`header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`) and accessibility landmarks
- **CSS3** — Custom properties, Flexbox, CSS Grid, responsive `@media` breakpoints, light/dark themes, and visible keyboard focus states
- **Vanilla JavaScript (ES6+)** — `fetch()`, `response.json()`, `try/catch` error handling, safe DOM creation, and interactive UI controls
- **Static JSON** — Structured data source in `data/portfolio.json`
- **GitHub Pages** — Static hosting using repository-relative paths

## Key Features

### Data-Driven Architecture
- Loads portfolio content asynchronously from `data/portfolio.json` via `fetch()`
- Validates HTTP status (`response.ok`) and JSON structure with `try/catch`
- Displays a visible **loading spinner state** while retrieving data and a clear **error panel with Retry button** if loading fails
- Dynamically renders `skills`, `projects`, `education`, `socialLinks`, and `about.interests` arrays so new entries appear automatically without modifying code

### Interactive JavaScript Features
1. **Dark / Light Mode Toggle** — Persists preference in `localStorage` and respects system color-scheme settings
2. **Responsive Mobile Navigation Menu** — Accessible toggle button with `aria-expanded`, auto-close on navigation, and `Escape` key support
3. **Dynamic Project Technology Filter** — Automatically builds filter pills from project `technologies` arrays in `portfolio.json`
4. **Live Project Search** — Filters projects in real time by title, description, type, or technology with match count feedback and a reset button
5. **Active Section Scrollspy** — Highlights the currently visible section in the navigation bar using `IntersectionObserver`
6. **Smooth Back-to-Top Button & Copy Email Action** — Quick navigation back to top and one-click email copying with accessible status feedback

## Folder Structure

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

> **Submission Reminder:** Rename the root project folder to `Cosep_LacelyAnn_<Section>` before final submission as required in Section 10 of the handout.

## Running Locally & Testing the JSON Data-Driven Test

Because browsers restrict `fetch()` on `file://` URLs, run the site through a local static server:

```bash
# Option 1: Using Python
python -m http.server 8000

# Option 2: Using VS Code Live Server extension
# Right-click index.html -> Open with Live Server
```

Then open `http://localhost:8000` in your browser.

### Verifying Dynamic Rendering (Final Data-Driven Test)
1. Open `data/portfolio.json`.
2. Add a new project object inside the `"projects"` array with `"title"`, `"description"`, `"image"`, `"technologies"`, and `"link"`.
3. Save the file and refresh the browser.
4. Confirm the new project card and any new technology filter pills appear automatically without editing `index.html` or `js/script.js`.

## Deployment (GitHub Pages)

1. Push all project files to a public GitHub repository with `index.html` at the repository root.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose branch `main` and folder `/(root)`, then click **Save**.
4. Open the published URL (`https://<your-username>.github.io/<repository-name>/`) and capture desktop and mobile screenshots for submission.
