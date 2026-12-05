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
      steps: [
        {
          stepNumber: 1,
          instruction: "Create a New Month End Payroll",
          images: [
            {
              src: "/public/images/3_process payroll/1_pay_process.png",
              alt: "Navigate to Transaction -> Payroll",
            },
            {
              src: "/public/images/3_process payroll/2_pay_process.png",
              alt: "Add new payroll and select Month End Pay",
            },
          ],
          subNotes: [
            "From the top menu bar, click *Transaction* -> *Payroll*.",
            "Click *Add*, select the *Payroll Month* (e.g., *January*) and set *Payroll Type* to *Month End Pay*, then click *Save*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Edit Employee Payroll Details and Process Pay",
          image: {
            src: "/public/images/3_process payroll/3_pay_process.png",
            alt: "Edit employee payroll, save, and click Process Pay",
          },
          subNotes: [
            "Select an employee and click *Edit* to enter any *Taken Leave*, *Overtime*, *Lateness*, or *No Pay Hour* adjustments, then click *Save*.",
            "Click *Process Pay* and click *OK* on the confirmation prompt for the system to auto-calculate salaries, CPF, and SDL.",
          ],
        },
        {
          stepNumber: 3,
          instruction: "View Payslip and Calculation Breakdown",
          images: [
            {
              src: "/public/images/3_process payroll/4_view_payslip.png",
              alt: "Click View Payslip after processing payroll",
            },
            {
              src: "/public/images/3_process payroll/5_view_payslip.png",
              alt: "View employee payslip summary",
            },
            {
              src: "/public/images/3_process payroll/6_view_payslip.png",
              alt: "Inspect View Calculation details",
            },
            {
              src: "/public/images/3_process payroll/7_view_payslip.png",
              alt: "Review detailed payslip earnings and deductions",
            },
          ],
          subNotes: [
            "Click *View Payslip* to inspect each employee's Basic Pay, Overtime, Allowances, Deductions, CPF contributions, and Net Pay.",
            "Click *View Calculation* inside the payslip window if you want to verify the underlying statutory calculation formula.",
          ],
        },
      ],
    },
    {
      id: "fortnightly-pay-process",
      title: "Fortnightly Pay Process",
      menuPath: "Transaction -> Payroll -> 1st Half & 2nd Half",
      steps: [
        {
          stepNumber: 1,
          instruction: "Create and Process 1st Half Payroll",
          image: {
            src: "/public/images/3_process payroll/8_edit_payroll.png",
            alt: "Create and edit 1st Half payroll",
          },
          subNotes: [
            "Go to *Transaction* -> *Payroll* and click *Add*.",
            "Select the *Payroll Month* (e.g., *January*) and choose *1st Half* as the *Payroll Type*, then click *Save*.",
            "Edit any employee leave or overtime entries if required, click *Save*, then click *Process Pay* and *OK* to calculate the 1st half pay.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Create and Process 2nd Half Payroll",
          image: {
            src: "/public/images/3_process payroll/9_edit_payroll.png",
            alt: "Create and edit 2nd Half payroll",
          },
          subNotes: [
            "Click *Add* again in the *Payroll* window, select the same *Payroll Month*, and set *Payroll Type* to *2nd Half*, then click *Save*.",
            "Review or edit employee entries, click *Save*, and click *Process Pay* -> *OK* to complete the second half of the month's payroll.",
          ],
        },
      ],
    },
    {
      id: "commission-pay-process",
      title: "Commission Pay Process",
      menuPath: "Transaction -> Payroll -> Commission",
      steps: [
        {
          stepNumber: 1,
          instruction: "Enable Commission Entitlement in Employee Profile",
          images: [
            {
              src: "/public/images/3_process payroll/10_maintain_employee_profile.png",
              alt: "Open Employee Maintenance to enable commission entitlement",
            },
            {
              src: "/public/images/3_process payroll/11_commission_pay_process.png",
              alt: "Tick Entitle for Commission under Employment tab",
            },
          ],
          subNotes: [
            "Go to *Employee* -> *Employee Maintenance*, select the employee, and click *Edit*.",
            "Under the *Employment* tab, tick *Entitle for Commission* and click *Save* so the employee is included in commission payroll runs.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Create Commission Payroll and Enter Amounts",
          images: [
            {
              src: "/public/images/3_process payroll/12_commission_pay_process.png",
              alt: "Add new payroll with Payroll Type set to Commission",
            },
            {
              src: "/public/images/3_process payroll/13_commission_pay_process.png",
              alt: "Enter commission amount, save, and click Process Pay",
            },
          ],
          subNotes: [
            "Go to *Transaction* -> *Payroll*, click *Add*, select *Commission* as the *Payroll Type*, and click *Save*.",
            "Key in each employee's commission amount in the *Commission* column, click *Save*, then click *Process Pay* and *OK*.",
          ],
        },
        {
          stepNumber: 3,
          instruction: "Organize Payroll Sequence Before Month End Pay",
          image: {
            src: "/public/images/3_process payroll/14_organize_payroll 1.png",
            alt: "Drag Commission to the top row in Organize Payroll Sequence",
          },
          subNotes: [
            "In the *Payroll* listing window, click *Organize*.",
            "Click and drag *Commission* to the top row (above *Month End Pay* or *1st Half* / *2nd Half*) and click *OK*.",
          ],
          callout: {
            content:
              "Commission and Bonus payrolls must be sequenced and processed before Month End or Fortnightly pay so CPF and statutory ceilings calculate accurately.",
          },
        },
      ],
    },
    {
      id: "bonus-pay-process",
      title: "Bonus Pay Process",
      menuPath: "Transaction -> Payroll -> Bonus",
      steps: [
        {
          stepNumber: 1,
          instruction: "Create Bonus Payroll",
          image: {
            src: "/public/images/3_process payroll/15_bonus_pay_process.png",
            alt: "Add new payroll and select Bonus as Payroll Type",
          },
          subNotes: [
            "From the top menu bar, go to *Transaction* -> *Payroll* and click *Add*.",
            "Select the *Payroll Month* and choose *Bonus* as the *Payroll Type*, then click *Save*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Enter Bonus Amounts and Process Pay",
          image: {
            src: "/public/images/3_process payroll/16_bonus_pay_process.png",
            alt: "Enter bonus amount or months, save, and click Process Pay",
          },
          subNotes: [
            "Enter either the *No. of Months* multiplier or the exact *Bonus* amount for each eligible employee, then click *Save*.",
            "Ensure *Bonus* is ordered above *Month End Pay* via *Organize*, then click *Process Pay* and *OK* to calculate.",
          ],
        },
      ],
    },
    {
      id: "print-payslip",
      title: "Print Payslip",
      menuPath: "Transaction -> Print Pay Slip",
      steps: [
        {
          stepNumber: 1,
          instruction: "Select Payroll Month and Payslip Format",
          images: [
            {
              src: "/public/images/3_process payroll/17_print_payslip.png",
              alt: "Navigate to Transaction -> Print Pay Slip",
            },
            {
              src: "/public/images/3_process payroll/18_print_payslip.png",
              alt: "Choose Payroll Month, employee range, and Payslip Format",
            },
            {
              src: "/public/images/3_process payroll/19_print_payslip.png",
              alt: "Preview formatted employee payslip",
            },
          ],
          subNotes: [
            "From the top menu bar, click *Transaction* -> *Print Pay Slip*.",
            "Select the *Payroll Month*, filter by employee range or department if needed, and choose your preferred *Payslip Format*.",
            "Click *Print* -> *Preview* to review the generated payslips before printing or exporting.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Customize or Amend Payslip Report Layout (Optional)",
          images: [
            {
              src: "/public/images/3_process payroll/20_amend_report_ver.png",
              alt: "Open payslip report customization options",
            },
            {
              src: "/public/images/3_process payroll/21_amend_report_ver.png",
              alt: "Edit report template fields and layout",
            },
            {
              src: "/public/images/3_process payroll/22_amend_report_ver.png",
              alt: "Preview updated payslip report version",
            },
          ],
          subNotes: [
            "If you need to adjust company header details, fields, or layout alignment on a payslip template, open the report designer, apply your amendments, and save the updated report version.",
          ],
        },
      ],
    },
    {
      id: "print-payment-advice",
      title: "Print Payment Advice Report",
      menuPath: "Transaction -> Print Payment Advice",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Print Payment Advice",
          images: [
            {
              src: "/public/images/3_process payroll/23_print_payment_advise.png",
              alt: "Navigate to Transaction -> Print Payment Advice",
            },
            {
              src: "/public/images/3_process payroll/24_print_payment_advise.png",
              alt: "Select Payroll Month, Employer Bank, and payment filters",
            },
          ],
          subNotes: [
            "From the top menu bar, click *Transaction* -> *Print Payment Advice*.",
            "Select the *Payroll Month*, *Employer Bank*, and payment date/filter options for employees paid via *Bank*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Preview and Print Bank Payment Advice",
          image: {
            src: "/public/images/3_process payroll/25_print_payment_advise.png",
            alt: "Preview bank salary crediting payment advice report",
          },
          subNotes: [
            "Click *Print* / *Preview* to generate the bank salary crediting letter listing each employee's name, I/C number, bank account number, and Net Pay total for bank authorization.",
          ],
        },
      ],
    },
  ],
};
