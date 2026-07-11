# Tony V Evans | Modern Portfolio Landing Page

A clean, modern, and high-performance developer resume landing page styled with a sleek dark slate & indigo palette. Built using React, TypeScript, and Vite.

Live Demo: [tonyvevans.com](https://tonyvevans.com)

---

## Visual Design & Aesthetics
- **Modern Minimalist Layout**: A streamlined, single-document layout structured to present skills, services, and projects in clear vertical lists.
- **Clean Typography**: Combines Google Fonts' **`Plus Jakarta Sans`** for body readability, **`Space Grotesk`** for headings, and **`Fira Code`** for technical indicators.
- **Sleek Slate & Indigo Theme**:
  - **Primary (Indigo)**: Highlights primary titles, links, and the submit button.
  - **Secondary (Sky Blue)**: Active controls, hover states, and inputs focus.
  - **Tertiary (Rose)**: Featured projects and bio highlights.
  - **Quaternary (Emerald)**: Services Offered list and success states.
- **Circular Profile Avatar**: Displays a circular profile image (`/me.png`) positioned to the right of the about biography on desktop, stacking centered on top of it on mobile.
- **Proposal Quote Form**: Includes a clean design quote capture form at the top, bordered in a subtle dashed border frame, supporting business details and multiline message boxes.

---

## Key Features

1. **Clean Structured Content**:
   - Structured vertical lists for biography details, focus skills, services offered, and featured projects.

2. **Form Submission Rate Limiting**:
   * Uses browser `localStorage` to track form submission timestamps.
   * Restricts visitors to a maximum of **3 successful submissions within any 24-hour window** to prevent spam.
   * Automatically disables the submit button (`Send Limit Reached`) if the rate limit is hit.

3. **Inline SVG Social Icons**:
   * Features clean, borderless inline SVG icons for **GitHub**, **Threads**, **Instagram**, and **Discord** in the footer that transition to sky blue when hovered.

4. **Floating Theme & Utility Controls**:
   * Contains a floating utility block at the top-right corner to copy the custom domain email (`tony@tonyvevans.com`) or toggle between light and dark display modes.

---

## Technology Stack
- **Framework**: React 18+ (Hooks, State)
- **Tooling**: Vite (Bundler), TypeScript (strict compiler checks)
- **Styling**: Vanilla CSS (CSS custom properties, flexbox layout, media queries)
- **Icons**: Lucide React & Custom SVG
- **Form Handling**: Serverless FormSubmit AJAX API

---

## Getting Started

### Prerequisites
Make sure you have Node.js installed on your system.

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/TVE-Interactive/web-page.git
   cd web-page
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server locally:
   ```bash
   npm run dev
   ```
   Open the local host URL shown in your terminal (usually `http://localhost:5173`).

### Building for Production
To build an optimized distribution bundle for hosting:
```bash
npm run build
```
The output files will be built inside the `/dist` directory.
