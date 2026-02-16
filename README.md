# Portfolio Dashboard - Saad Ali

A modern, dashboard-style portfolio website built with **React**, **Vite**, and **Tailwind CSS**. This project features a responsive layout, glassmorphism effects, and a dynamic resume integration based on "SquadHub" design.

## Features
- **Dashboard Layout**: Sidebar navigation and grid-based content area.
- **Dynamic Resume**: Content is powered by `src/data/resume.json` for easy updates.
- **Components**:
  - `ProfileCard`: Displays personal details, summary, and contact info.
  - `ProjectCard`: Showcases recent projects with tech stack tags.
  - `SkillChart`: Visualizes technical skills.
  - `ExperienceList`: Timeline of work experience and education.
- **Premium Styling**: Uses a curated color palette (Emerald Green & Gray) and glassmorphism.

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation
1. Clone the repository or navigate to the project directory:
   ```bash
   cd portfolio-dashboard
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
Start the development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production
Create an optimized production build:
```bash
npm run build
```
The output will be in the `dist/` directory.

## Customization
- **Resume Data**: Edit `src/data/resume.json` to update your information.
- **Styles**: Global styles are in `src/styles/main.css`.
