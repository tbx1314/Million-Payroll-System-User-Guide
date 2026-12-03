import type { GuideChapter } from "@/types/guide";
import { getStartedChapter } from "./01-getStarted";
import { generalMaintenanceChapter } from "./02-generalMaintenance";
import { processPayrollChapter } from "./03-processPayroll";
import { companyReportsChapter } from "./04-companyReports";
import { governmentReportsChapter } from "./05-governmentReports";
import { appendixChapter } from "./06-appendix";

export const guideChapters: GuideChapter[] = [
  getStartedChapter,
  generalMaintenanceChapter,
  processPayrollChapter,
  companyReportsChapter,
  governmentReportsChapter,
  appendixChapter,
];
