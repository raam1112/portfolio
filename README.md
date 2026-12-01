# Personal Portfolio Website

A clean, responsive, zero-dependency portfolio template built with semantic **HTML5**, modern **CSS3**, and vanilla **JavaScript** — ready to open directly in any browser or deploy to GitHub Pages, Netlify, or Vercel.

## Project Structure

```text
portfolio/
├── index.html               # Semantic page structure & section layout
├── css/
│   └── style.css            # Colors, dark/light themes, typography & responsive styles
├── js/
│   ├── data.js              # ★ START HERE — edit all your personal details in this file
│   └── main.js              # Renders data.js and powers theme toggle, filters & form
├── assets/
│   └── images/              # Put your profile picture & project screenshots here
└── README.md                # This editing guide
```

## Where to Edit Your Details

### 1. Personal Info, Skills, Projects, Education & Contact (`js/data.js`)
Almost everything you need to change is in **`js/data.js`** inside `PORTFOLIO_DATA`:
- **`profile`**: Your name, initials, role, headline, bio, location, email, `avatarImage`, and `resumeUrl`.
- **`socials`**: Your GitHub, LinkedIn, Twitter/X, and Email links (leave `url: ""` to hide any item).
- **`about`**: Your About Me paragraphs and 4 highlight stats.
- **`skills`**: Your skill categories and technology tags.
- **`projects`**: Your projects (title, category, description, tech stack, screenshot path, live demo URL, and GitHub repo URL). Filter buttons update automatically from each project's `category`.
- **`timeline`**: Your education, internships, work experience, and certifications.
- **`contact`**: Heading, subheading, and optional Formspree `formEndpoint`.

### 2. Images & Resume (`assets/`)
- Save your profile photo in `assets/images/profile.jpg` and set `avatarImage: "assets/images/profile.jpg"` in `js/data.js`.
- Save project screenshots in `assets/images/` (e.g., `assets/images/project-1.png`) and set `image: "assets/images/project-1.png"` in `js/data.js`.
- Save your resume PDF as `assets/resume.pdf` and set `resumeUrl: "assets/resume.pdf"` in `js/data.js`.

### 3. Colors & Fonts (`css/style.css`)
Open **`css/style.css`** and edit the CSS custom properties at the very top inside `:root` (light mode) and `[data-theme="dark"]` (dark mode):
- `--accent` / `--accent-hover`: Primary accent color.
- `--bg`, `--bg-alt`, `--surface`, `--text`: Background and text colors.
- `--font-sans` / `--font-mono`: Typography.

### 4. Sections & Page Layout (`index.html`)
If you want to reorder, rename, or add new HTML sections, edit **`index.html`**.

## How to Preview
- **Quickest way:** Double-click `index.html` to open it in your browser.
- **In VS Code:** Right-click `index.html` → **Open with Live Server** (if you have the Live Server extension).
