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
      steps: [
        {
          stepNumber: 1,
          instruction: "Method 1: Batch Salary Increment via Employee Menu",
          images: [
            {
              src: "/public/images/6_appendix/1_salary_increment_method_1.png",
              alt: "Navigate to Employee -> Salary Increment",
            },
            {
              src: "/public/images/6_appendix/2_salary_increment_method_1.png",
              alt: "Add salary increment batch and enter new basic rate or increment percentage",
            },
            {
              src: "/public/images/6_appendix/3_view_salary_increment_method_1.png",
              alt: "Verify updated employee basic pay after batch salary increment",
            },
          ],
          subNotes: [
            "From the top menu bar, click *Employee* -> *Salary Increment* and click *Add*.",
            "Enter the *Effective Date*, select the employee(s), key in either the *Increment Amount*, *Increment %*, or *New Basic Rate*, and click *Save* (or *Update*) to apply the new rate.",
          ],
        },
        {
          stepNumber: 2,
          instruction:
            "Method 2: Update Salary Directly in Employee Maintenance",
          images: [
            {
              src: "/public/images/6_appendix/4_view_salary_increment_method_2.png",
              alt: "Open Employee Maintenance and select employee to edit",
            },
            {
              src: "/public/images/6_appendix/5_salary_increment_method_2.png",
              alt: "Update Basic Rate under Employment tab",
            },
            {
              src: "/public/images/6_appendix/6_salary_increment_method_2.png",
              alt: "Confirm and save updated basic salary in Employee Maintenance",
            },
          ],
          subNotes: [
            "Alternatively, open *Employee* -> *Employee Maintenance*, select the employee, and click *Edit*.",
            "Under the *Employment* tab, update the *Basic Rate* directly and click *Save*.",
          ],
        },
      ],
    },
    {
      id: "maintain-employee-leave-record",
      title: "Maintain Employee Leave Record",
      menuPath: "Employee -> Leave -> Employee Leave Record",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Employee Leave Record",
          images: [
            {
              src: "/public/images/6_appendix/7_maintain_employee_leave_record.png",
              alt: "Navigate to Employee -> Leave -> Employee Leave Record",
            },
            {
              src: "/public/images/6_appendix/8_maintain_employee_leave_record.png",
              alt: "Select employee to view annual and medical leave summary",
            },
          ],
          subNotes: [
            "From the top menu bar, click *Employee* -> *Leave* -> *Employee Leave Record*.",
            "Select an employee to inspect their brought-forward (*B/F*), current-year *Entitlement*, *Taken*, and remaining *Balance* across leave types.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Add or Adjust Employee Leave Entries",
          image: {
            src: "/public/images/6_appendix/9_maintain_employee_leave_record.png",
            alt: "Record or edit leave taken dates and day counts",
          },
          subNotes: [
            "Click *Add* (or *Edit*) to record leave applications—entering the *Leave Type*, *From Date*, *To Date*, *No. of Days*, and *Reason*—then click *Save* so the balance updates automatically for payroll.",
          ],
        },
      ],
    },
    {
      id: "maintain-loan",
      title: "Maintain Loan",
      menuPath: "Employee -> Loan -> Loan",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Employee Loan Maintenance",
          images: [
            {
              src: "/public/images/6_appendix/10_maintain_loan.png",
              alt: "Navigate to Employee -> Loan -> Loan",
            },
            {
              src: "/public/images/6_appendix/11_maintain_loan.png",
              alt: "Employee Loan listing window",
            },
          ],
          subNotes: [
            "From the top menu bar, click *Employee* -> *Loan* -> *Loan* and click *Add* to record a new staff loan or salary advance.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Configure Loan Amount and Monthly Repayment Schedule",
          images: [
            {
              src: "/public/images/6_appendix/12_add_new_loan.png",
              alt: "Enter loan amount, monthly installment, and repayment period",
            },
            {
              src: "/public/images/6_appendix/13_update_new_loan.png",
              alt: "Save and activate loan auto-deduction schedule",
            },
          ],
          subNotes: [
            "Select the *Employee*, link the *LOAN* deduction code, enter the *Loan Amount*, *Monthly Installment*, and *Start Month/Year*, then click *Save* so the system automatically deducts installments during monthly payroll.",
          ],
          fieldHints: [
            {
              field: "Loan Amount & Installment",
              description:
                "Sets the total principal borrowed and the fixed monthly repayment amount deducted from net salary each month.",
            },
            {
              field: "Start Month / Year",
              description:
                "Determines the first payroll month in which automatic loan repayment deductions begin.",
            },
          ],
        },
      ],
    },
    {
      id: "terminate-staff",
      title: "Terminate Staff",
      menuPath: "Employee -> Employee Maintenance -> Employment -> Status",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Employee Profile for Resigned / Terminated Staff",
          image: {
            src: "/public/images/6_appendix/14_terminate_staff.png",
            alt: "Select resigned employee in Employee Maintenance",
          },
          subNotes: [
            "Go to *Employee* -> *Employee Maintenance*, select the departing employee, and click *Edit*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Set Status to Non-Active and Enter Date Resigned",
          image: {
            src: "/public/images/6_appendix/15_terminate_staff.png",
            alt: "Set Status to Non-Active and enter Date Resigned under Employment tab",
          },
          subNotes: [
            "Under the *Employment* tab, enter the employee's *Date Resigned* and change *Status* to *Non-Active* (or *Resigned*), then click *Save*.",
          ],
          callout: {
            content:
              "Process the employee's final month salary (including any leave encashment or tax clearance) before setting their status to Non-Active, as Non-Active staff are excluded from future payroll batches.",
          },
        },
      ],
    },
    {
      id: "backup-database",
      title: "Backup Database",
      menuPath: "System -> Backup Database",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Backup Database",
          image: {
            src: "/public/images/6_appendix/16_backup_db.png",
            alt: "Navigate to System -> Backup Database",
          },
          subNotes: [
            "From the top menu bar, click *System* -> *Backup Database*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Select Backup Destination and Run Backup",
          images: [
            {
              src: "/public/images/6_appendix/17_backup_db.png",
              alt: "Choose backup folder path and file name",
            },
            {
              src: "/public/images/6_appendix/18_backup_db.png",
              alt: "Backup database completed confirmation message",
            },
          ],
          subNotes: [
            "Choose your backup destination folder (or accept the default backup directory), enter a descriptive backup file name, and click *Backup* / *OK*.",
            "Wait for the backup completion message and click *OK*.",
          ],
          callout: {
            content:
              "Always perform a full database backup before running Year End Closing or making bulk payroll changes.",
          },
        },
      ],
    },
    {
      id: "year-end-closing",
      title: "Year End Closing",
      menuPath: "System -> Administrative Tools -> Year End Closing",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Year End Closing",
          images: [
            {
              src: "/public/images/6_appendix/19_year_end_closing.png",
              alt: "Navigate to System -> Administrative Tools -> Year End Closing",
            },
            {
              src: "/public/images/6_appendix/20_year_end_closing.png",
              alt: "Year End Closing confirmation prompt",
            },
          ],
          subNotes: [
            "Ensure all 12 months of payroll, IR8A / AIS tax reports, and a database backup have been completed.",
            "From the top menu bar, click *System* -> *Administrative Tools* -> *Year End Closing*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Carry Forward Leave Balances and Advance Payroll Year",
          images: [
            {
              src: "/public/images/6_appendix/21_year_end_closing.png",
              alt: "Configure Year End Closing leave carry-forward and new payroll year options",
            },
            {
              src: "/public/images/6_appendix/22_year_end_closing.png",
              alt: "Execute Year End Closing process",
            },
            {
              src: "/public/images/6_appendix/23_year_end_closing.png",
              alt: "Year End Closing completed successfully",
            },
          ],
          subNotes: [
            "Review the *Year End Closing* options (including carrying forward unused leave balances up to each employee's Leave Table *C/F* limit), click *OK* to advance the system to the new payroll year, and click *OK* on the completion prompt.",
          ],
          callout: {
            content:
              "Year End Closing clears current-year transaction totals and rolls the company database into the next payroll year—always back up your database first.",
          },
        },
      ],
    },
  ],
};
