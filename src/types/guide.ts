// 1. Structure for each screenshot in the user guide
export interface GuideImage {
  src: string; // Path inside public/, e.g., '/images/1_get_started/01-login.png'
  alt: string; // Accessibility text describing the screenshot
  caption?: string; // Optional note displayed underneath the image
}

// 2. Structure for highlighted callout boxes (warnings, formulas, or tips)
export interface GuideCallout {
  content: string;
}

export interface GuideFieldHint {
  field: string;
  description: string;
}

// 3. Structure for a single step inside a topic
export interface GuideStep {
  stepNumber?: number; // Optional step number (1, 2, 3...)
  instruction: string; // Main action text for this step
  subNotes?: string[]; // Bullet points explaining fields (e.g., CPF, SDL, Taxable)
  fieldHints?: GuideFieldHint[]; // Rendered inside BouncyAccordion below the image
  image?: GuideImage; // Screenshot showing the Million Payroll screen
  images?: GuideImage[]; // Multiple screenshots for one step
  callout?: GuideCallout; // Special alert box (e.g., "Backup database before Year End")
}

// 4. Structure for a specific topic in the sidebar (e.g., "Setup Company Profile")
export interface GuideTopic {
  id: string; // Unique ID used for URLs/scrolling, e.g., 'setup-company-profile'
  title: string; // Display title in sidebar and page header
  menuPath?: string; // Software navigation path, e.g., 'System -> General Setup -> Company'
  steps: GuideStep[]; // List of ordered steps for this topic
}

// 5. Top-level structure for the 6 main chapters in the workbook
export interface GuideChapter {
  id: string; // e.g., 'get-started'
  chapterNumber: number; // 1 to 6
  title: string; // e.g., 'Get Started'
  topics: GuideTopic[]; // All topics belonging to this chapter
}
