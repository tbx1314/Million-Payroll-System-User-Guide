import type { GuideChapter } from "@/types/guide";

export const companyReportsChapter: GuideChapter = {
  id: "company-reports",
  chapterNumber: 4,
  title: "Company Reports",
  topics: [
    {
      id: "personnel-report",
      title: "Personnel Report",
      menuPath: "Reports -> Personal Reports",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Personnel Reports and Set Filter Criteria",
          images: [
            {
              src: "/public/images/4_company reports/1_personnel_report.png",
              alt: "Navigate to Reports -> Personal Reports",
            },
            {
              src: "/public/images/4_company reports/2_personnel_report.png",
              alt: "Configure employee filters and select report type in Personnel Reports",
            },
          ],
          subNotes: [
            "From the top menu bar, click *Reports* -> *Personal Reports*.",
            "Filter by *Employee No.*, *Branch*, *Department*, *Category*, *Nationality*, *Status*, or date ranges (*Date of Birth*, *Date Joined*, *Date Confirmed*, *Date Resigned*) if needed.",
            "Select the desired report from the *Reports* list on the right (such as *Personnel Information - General*, *Personnel Information - Employment*, *Increment Report*, or *Leave Report*) and click *Print*.",
          ],
          fieldHints: [
            {
              field: "Personnel Information - General",
              description:
                "Lists employee personal particulars including I/C or Passport No., Date of Birth, Age, Race, Nationality, Gender, and contact details.",
            },
            {
              field: "Personnel Information - Employment",
              description:
                "Summarizes job titles, departments, basic pay rates, join dates, and employment status across staff.",
            },
            {
              field: "Increment Report & Leave Report",
              description:
                "Tracks historical salary increments and employee leave balances or taken leave records.",
            },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Preview Employee Information Report",
          image: {
            src: "/public/images/4_company reports/3_personnel_report.png",
            alt: "Preview Personnel Information - General report",
          },
          subNotes: [
            "Review the generated preview to verify all employee records and total headcount before printing or exporting.",
          ],
        },
      ],
    },
    {
      id: "management-report",
      title: "Management Report",
      menuPath: "Reports -> Management Reports",
      steps: [
        {
          stepNumber: 1,
          instruction: "Select Month Range, Payroll Types, and Report Category",
          images: [
            {
              src: "/public/images/4_company reports/4_management_report.png",
              alt: "Navigate to Reports -> Management Reports",
            },
            {
              src: "/public/images/4_company reports/5_management_report.png",
              alt: "Configure Management Reports filters, Payroll Type, and report selection",
            },
          ],
          subNotes: [
            "From the top menu bar, click *Reports* -> *Management Reports*.",
            "Set *From Month* and *To Month*, filter by employee range, branch, or department, and tick the *Payroll Type* checkboxes (*1st Half*, *2nd Half*, *Month End*, *Bonus*, *Commission*) to include.",
            "Select a report from the right panel (e.g., *Employee Pay*, *Bonus*, *Commission*, *Allowance*, *Deduction*, *Overtime*, or *CPF*) and click *Print*.",
          ],
          fieldHints: [
            {
              field: "Combine All Pay",
              description:
                "Consolidates multiple payroll runs (such as Month End Pay, Bonus, and Commission) into a single combined total per employee.",
            },
            {
              field: "Group By Month",
              description:
                "Separates payroll summary figures month by month when reporting across a multi-month period.",
            },
            {
              field: "Employee Pay @ Extended Format",
              description:
                "Displays an expanded breakdown of earnings, deductions, employer contributions, and net pay columns.",
            },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Preview Monthly Salary Summary Report",
          image: {
            src: "/public/images/4_company reports/6_management_report.png",
            alt: "Preview Management Reports - Employee Pay summary",
          },
          subNotes: [
            "Review each employee's Basic Pay, Overtime, Allowance, Gross Pay, Deduction, Employee/Employer CPF, and Net Pay totals for the selected period.",
          ],
        },
      ],
    },
    {
      id: "12-month-report",
      title: "12 Month Report",
      menuPath: "Reports -> 12 Month Reports",
      steps: [
        {
          stepNumber: 1,
          instruction: "Select Annual Report Type and Filters",
          images: [
            {
              src: "/public/images/4_company reports/7_12_month_report.png",
              alt: "Navigate to Reports -> 12 Month Reports",
            },
            {
              src: "/public/images/4_company reports/8_12_month_report.png",
              alt: "Select report type in 12-Month Reports window",
            },
          ],
          subNotes: [
            "From the top menu bar, click *Reports* -> *12 Month Reports*.",
            "Apply any employee, branch, department, or pay basis filters, choose a report (such as *Employee Pay*, *Employee Pay - Show months vertically*, *CPF*, or *SDL*), and click *Print*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Preview Full-Year 12-Month Breakdown",
          image: {
            src: "/public/images/4_company reports/9_12_month_report.png",
            alt: "Preview 12-Month Reports - Employee Pay across January to December",
          },
          subNotes: [
            "Inspect each employee's full-year earnings, deductions, net pay, and employer contributions laid out across all 12 months (*JAN* to *DEC*) with annual totals on a single page.",
          ],
        },
      ],
    },
    {
      id: "account-department-report",
      title: "Account Department Report",
      menuPath: "Reports -> Account Department Reports",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Account Department Reports and Select Period",
          images: [
            {
              src: "/public/images/4_company reports/10_acc_dept_report.png",
              alt: "Navigate to Reports -> Account Department Reports",
            },
            {
              src: "/public/images/4_company reports/11_acc_dept_report.png",
              alt: "Select payroll month and filters for Account Department Report",
            },
          ],
          subNotes: [
            "From the top menu bar, click *Reports* -> *Account Department Reports*.",
            "Select the target payroll month and any department or branch filters, then click *Print* to generate the accounting summary.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Preview Accounting Journal and Statutory Summary",
          image: {
            src: "/public/images/4_company reports/12_acc_dept_report.png",
            alt: "Preview Account Department Reports salary and government contribution totals",
          },
          subNotes: [
            "Review the *Net Pay* totals split by payment mode (*Bank*, *Cash*, *Cheque*) alongside the *Government* statutory payables (*CPF*, *FWL*, *SDL*, *MBMF*, *SINDA*, *CDAC*, *ECF*, and *Donation*) and *Grand Total* for bookkeeping reconciliation.",
          ],
        },
      ],
    },
  ],
};
