import type { GuideChapter } from "@/types/guide";

export const appendixChapter: GuideChapter = {
  id: "appendix",
  chapterNumber: 6,
  title: "Appendix",
  topics: [
    {
      id: "maintain-salary-increment",
      title: "Maintain Salary Increment",
      menuPath: "Employee -> Salary Increment",
      steps: [],
    },
    {
      id: "maintain-employee-leave-record",
      title: "Maintain Employee Leave Record",
      menuPath: "Employee -> Leave -> Employee Leave Record",
      steps: [],
    },
    {
      id: "maintain-loan",
      title: "Maintain Loan",
      menuPath: "Employee -> Loan -> Loan",
      steps: [],
    },
    {
      id: "terminate-staff",
      title: "Terminate Staff",
      menuPath: "Employee -> Employee Maintenance -> Employment -> Status",
      steps: [],
    },
    {
      id: "backup-database",
      title: "Backup Database",
      menuPath: "System -> Backup Database",
      steps: [],
    },
    {
      id: "year-end-closing",
      title: "Year End Closing",
      menuPath: "System -> Administrative Tools -> Year End Closing",
      steps: [],
    },
  ],
};
