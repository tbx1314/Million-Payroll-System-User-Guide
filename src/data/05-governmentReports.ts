import type { GuideChapter } from "@/types/guide";

export const governmentReportsChapter: GuideChapter = {
  id: "government-reports",
  chapterNumber: 5,
  title: "Government Reports",
  topics: [
    {
      id: "cpf-reports",
      title: "CPF Reports",
      menuPath: "Reports -> Government Reports -> CPF 91 Payment Advice",
      steps: [],
    },
    {
      id: "cpf-e-submission",
      title: "CPF (E-Submission)",
      menuPath: "Reports -> Government Reports -> E-Submission",
      steps: [],
    },
    {
      id: "skills-development-levy",
      title: "Skills Development Levy (SDL)",
      menuPath:
        "Reports -> Government Reports -> Skills Development Levy (SDL)",
      steps: [],
    },
    {
      id: "ir8a-reports",
      title: "IR8A Reports",
      menuPath: "Reports -> Government Reports -> IR8A Form",
      steps: [],
    },
    {
      id: "ai-submission",
      title: "AI Submission (Annual Income)",
      menuPath: "Reports -> Government Reports -> AI Submission",
      steps: [],
    },
  ],
};
