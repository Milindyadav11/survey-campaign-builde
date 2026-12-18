# Simplified Survey Campaign Builder

A real-time, split-screen **Survey Campaign Builder** built with React, Vite, Tailwind CSS, Lucide React, and Lottie React. Configure multi-page survey content, conditional logic, media uploads, and granular visual styling on the left while watching every change update instantaneously inside a live interactive mobile preview on the right.

**Live Deployment URL:** [https://survey-campaign-builde-cyan.vercel.app](https://survey-campaign-builde-cyan.vercel.app)
`

---

## Key Features

### Split-Screen Architecture
- **Configuration Panel (Left):** Organized into two primary navigation tabs — **1. Content** and **2. Styling**.
- **Live Mobile Preview (Right):** Sticky smartphone frame with a built-in page switcher (`Q1`, `Q2`, ..., `Thank You`), **Test Delay** timer simulation, interactive option selection, conditional redirect evaluation, and Cross (close) button testing. Zero save or refresh buttons required.

### 1. Content Tab
- **A. Introduction Page:** Numeric stepper input to dynamically add or remove survey question pages (minimum 1 page).
- **B. Question Pages:** Dynamically generated sections for every page, featuring:
  - Question **Title** and **Subtitle / Description**
  - Dynamic **Options** list (minimum 2 enforced, unlimited additions, safe deletion)
  - **Additional Comments** toggle to enable an open-ended comment input in the preview
  - **Conditional Logic** rules ("Add Condition") mapping selected options to target questions, Thank You page, Modal Close, or External URL
  - Customizable **Submit / CTA Button** text
- **C. Thank You Page:** Optional screen controlled by an enable/disable toggle with:
  - **Media Uploader** supporting `PNG`, `JPG`, `JPEG`, `GIF`, and **Lottie (`.json`)** animations (plus a built-in sample Lottie loader)
  - **Title** and **Subtitle** inputs
  - **CTA Button Text** and **Redirect Action** (`Close Modal`, `Restart Survey`, or `External URL`)

### 2. Styling Tab (10 Accordion Sections)
1. **Appearance:** Background color (picker + hex), individual corner radii (TL, TR, BL, BR), popup display delay (seconds), backdrop color, and backdrop opacity slider (0–100%).
2. **Question Title Styling:** Color, font family, font size, font weight, font style toggles (Bold, Italic, Underline), alignment, and margins (T/B/L/R).
3. **Subtitle Styling:** Color, font family, font size, font weight, font style toggles, alignment, and margins.
4. **Option List Style:** 4 layout modes (*Radio Style*, *Checkbox Style*, *Filled Option*, *Alternative Layout* 2-column grid), option height, bullet spacing, option spacing, and corner radius.
5. **Selected Option Styling:** Border color, text color, background color, border width, font family, size, weight, style toggles, and alignment.
6. **Unselected Option Styling:** Border color, text color, background color, border width, font family, size, weight, style toggles, and alignment.
7. **Additional Comment Styling:** Border color, text color, background color, border width, font family, size, weight, style toggles, and alignment.
8. **CTA Button Styling:** Full-width toggle, border/text/background colors, font family, font size, font style, height, width, border width, corner radii (TL/TR/BL/BR), alignment, and margins (T/B/L/R).
9. **Cross Button Styling:** Enable/disable toggle, 3 predefined SVG styles (*Minimal X*, *Circular Filled*, *Outlined Square*), custom icon upload (SVG/image), cross/fill/stroke colors, size, and margins.
10. **Thank You Page Styling:** Granular Title & Subtitle typography/margins, Media width (`px` or `%`), height, and margins, plus complete Thank You Button styling.

---

## Tech Stack

- **Framework:** React 18 (`react`, `react-dom`)
- **Build Tool:** Vite 5+ (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS 3 (`tailwindcss`, `postcss`, `autoprefixer`)
- **Icons:** `lucide-react`
- **Animations:** `lottie-react`

---

## Folder Structure

```text
simplified-survey-campaign-builder/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── constants/
    │   └── defaultSurveyState.js
    ├── context/
    │   └── SurveyContext.jsx
    ├── utils/
    │   └── styleHelpers.js
    └── components/
        ├── ui/
        │   ├── Accordion.jsx
        │   ├── ColorPickerField.jsx
        │   ├── CornerRadiusInputs.jsx
        │   ├── SpacingInputs.jsx
        │   ├── ToggleSwitch.jsx
        │   └── TypographyControls.jsx
        ├── content/
        │   ├── ContentTab.jsx
        │   ├── IntroSection.jsx
        │   ├── QuestionSection.jsx
        │   └── ThankYouSection.jsx
        ├── styling/
        │   ├── AdditionalCommentStyling.jsx
        │   ├── AppearanceStyling.jsx
        │   ├── ButtonStylingSection.jsx
        │   ├── CrossButtonStyling.jsx
        │   ├── OptionListStyling.jsx
        │   ├── OptionStateStyling.jsx
        │   ├── StylingTab.jsx
        │   ├── TextStylingSection.jsx
        │   └── ThankYouStyling.jsx
        └── preview/
            ├── CrossIconRenderer.jsx
            ├── LottieRenderer.jsx
            ├── MobilePreview.jsx
            └── SurveyModalCard.jsx
```

---

## Local Setup Instructions

1. **Clone the repository (or navigate to the project directory):**
   ```bash
   git clone <your-repo-url>
   cd simplified-survey-campaign-builder
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed in the terminal (typically `http://localhost:5173`).

4. **Create a production build:**
   ```bash
   npm run build
   ```
   Preview the production bundle locally with:
   ```bash
   npm run preview
   ```

---

## Deployment Instructions

### Deploy to Vercel
1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com](https://vercel.com) and click **Add New Project**.
3. Import your repository — Vercel auto-detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy** and update the **Live Deployment URL** at the top of this README.

### Deploy to Netlify
1. Push your repository to GitHub.
2. Log in to [netlify.com](https://netlify.com) and choose **Add new site → Import an existing project**.
3. Configure the build settings:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
4. Click **Deploy site** and add the generated URL to the **Live Deployment URL** placeholder above.
