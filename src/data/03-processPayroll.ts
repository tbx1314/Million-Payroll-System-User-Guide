import type { GuideChapter } from "@/types/guide";

export const processPayrollChapter: GuideChapter = {
  id: "process-payroll",
  chapterNumber: 3,
  title: "Process Payroll",
  topics: [
    {
      id: "monthly-pay-process",
      title: "Monthly Pay Process",
      menuPath: "Transaction -> Payroll -> Month End Pay",
      steps: [],
    },
    {
      id: "fortnightly-pay-process",
      title: "Fortnightly Pay Process",
      menuPath: "Transaction -> Payroll -> 1st Half & 2nd Half",
      steps: [],
    },
    {
      id: "commission-pay-process",
      title: "Commission Pay Process",
      menuPath: "Transaction -> Payroll -> Commission",
      steps: [],
    },
    {
      id: "bonus-pay-process",
      title: "Bonus Pay Process",
      menuPath: "Transaction -> Payroll -> Bonus",
      steps: [],
    },
    {
      id: "print-payslip",
      title: "Print Payslip",
      menuPath: "Transaction -> Print Pay Slip",
      steps: [],
    },
    {
      id: "print-payment-advice",
      title: "Print Payment Advice Report",
      menuPath: "Transaction -> Print Payment Advice",
      steps: [],
    },
  ],
};
