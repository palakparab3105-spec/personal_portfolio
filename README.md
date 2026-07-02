# Personal Portfolio Website

A premium, modern, and highly interactive developer portfolio built with semantic HTML5, vanilla CSS3, and modern vanilla JavaScript.

Developed for **MainCrafts Web Development Internship - Task 2**.

## Features

- **Premium Modern Aesthetics**: Dark/light mode switcher, dynamic color gradients, custom blur glassmorphic panels, and glowing neon orbs.
- **Scroll Reveal Animations**: Sections, stats counter, project cards, and skill metrics fade-in and slide-up smoothly as they scroll into view.
- **Dynamic Projects Grid**: Real-time filtering system based on categorization (Frontend, Backend/Fullstack, UI/UX Design).
- **Interactive Forms**: Glassmorphic validation contact form with high-fidelity animated completion overlays.
- **Scroll Progress & Back-to-Top**: Integrated scroll-to-top cursor displaying dynamic circular scroll percentage tracking.
- **Fluid Responsiveness**: Custom layouts designed for mobile, tablet, and widescreen layouts.

## File Structure

```text
personal-portfolio/
│
├── index.html       # HTML skeleton structure & content sections
├── style.css        # Premium layout design system, theme variables & animations
├── script.js        # Dynamic intersection observer, cursor track, typing loop & toggle logic
├── README.md        # This detailed project documentation
│
└── assets/          # High-fidelity SVG illustration vector assets
    ├── developer_avatar.svg
    ├── project_library.svg
    ├── project_voting.svg
    └── project_tracker.svg
```

## Running the Project Locally

To preview your portfolio locally on your machine:
1. Open the project folder in your terminal or IDE.
2. Double-click [index.html](file:///C:/Users/HP/.gemini/antigravity-ide/scratch/personal-portfolio/index.html) to run it directly inside your browser.
3. Alternately, serve it using any HTTP Server (like VS Code Live Server or python `http.server`).

---

## Deploying to GitHub Pages (Live on the Internet)

Follow these step-by-step instructions to host this website live on the internet using GitHub Pages:

### Step 1: Initialize Git Repository
If you haven't already, turn this directory into a Git repository. Run the following commands in your terminal inside the `personal-portfolio` folder:
```bash
git init
git add .
git commit -m "Initialize portfolio website"
```

### Step 2: Create a New GitHub Repository
1. Log in to your account at [GitHub](https://github.com).
2. Click **New** to create a repository.
3. Name it `personal-portfolio` (or your preferred repository name).
4. Set the visibility to **Public** (required for free GitHub Pages).
5. Leave "Add a README", ".gitignore", and "License" unchecked.
6. Click **Create repository**.

### Step 3: Link Your Local Folder to GitHub & Push
Run the instructions provided by GitHub to link your local code:
```bash
# Replace 'YOUR_USERNAME' with your actual GitHub username
git remote add origin https://github.com/YOUR_USERNAME/personal-portfolio.git
git branch -M main
git push -u origin main
```

### Step 4: Enable GitHub Pages
1. Go to your repository page on GitHub.
2. Click on the **Settings** tab (gear icon at the top).
3. In the left-side navigation sidebar, under the "Code and automation" section, click on **Pages**.
4. Under "Build and deployment", select **Deploy from a branch** for the Source.
5. In the "Branch" drop-down selection, choose **main** (and select the root directory `/root`), then click **Save**.
6. Wait 1-2 minutes. Refresh the settings page, and you will see a banner at the top saying:
   > Your site is live at `https://YOUR_USERNAME.github.io/personal-portfolio/`

Anyone around the world can now visit your personal portfolio live!
