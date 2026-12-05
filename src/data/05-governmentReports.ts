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
      steps: [
        {
          stepNumber: 1,
          instruction: "Open CPF 91 Payment Advice and Set Filters",
          images: [
            {
              src: "/public/images/5_government reports/1_cpf_report.png",
              alt: "Navigate to Reports -> Government Reports -> CPF 91 Payment Advice",
            },
            {
              src: "/public/images/5_government reports/2_cpf_report.png",
              alt: "Configure payroll month and filter options for CPF 91 Payment Advice",
            },
          ],
          subNotes: [
            "From the top menu bar, click *Reports* -> *Government Reports* -> *CPF 91 Payment Advice*.",
            "Select the target *Payroll Month*, apply any employee, branch, or department filters, and click *Print*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Preview CPF 91 Payment Advice Report",
          image: {
            src: "/public/images/5_government reports/3_cpf_report.png",
            alt: "Preview CPF 91 Payment Advice report breakdown",
          },
          subNotes: [
            "Review the generated CPF contribution breakdown—including Ordinary Wages, Additional Wages, Employee/Employer CPF shares, SDL, and self-help group donations (*CDAC*, *MBMF*, *SINDA*, *ECF*)—before printing or exporting.",
          ],
        },
      ],
    },
    {
      id: "cpf-e-submission",
      title: "CPF (E-Submission)",
      menuPath: "Reports -> Government Reports -> E-Submission",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open CPF E-Submission",
          image: {
            src: "/public/images/5_government reports/4_cpf_e_submission.png",
            alt: "Navigate to Reports -> Government Reports -> E-Submission",
          },
          subNotes: [
            "From the top menu bar, click *Reports* -> *Government Reports* -> *E-Submission*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Configure Submission File Settings and Generate",
          image: {
            src: "/public/images/5_government reports/5_cpf_e_submission.png",
            alt: "Configure CPF E-Submission file format, payroll month, and export path",
          },
          subNotes: [
            "Select the *Payroll Month*, verify your *CPF Submission No. (CSN)* and *Payment Advice Code*, choose the output folder path, and click *Generate* (or *OK*) to export the electronic submission file for upload to the CPF EZPay portal.",
          ],
          fieldHints: [
            {
              field: "Submission Format",
              description:
                "Selects the CPF Board electronic file specification (e.g., CPF EZPay / FTP / DTL format) required for online portal upload.",
            },
            {
              field: "Payment Advice Code",
              description:
                "Identifies the submission batch code (such as 01 for primary monthly submission) matching your CPF Board account.",
            },
            {
              field: "Export File Path",
              description:
                "Local or network folder destination where the generated .DTL / .TXT submission file is saved.",
            },
          ],
          callout: {
            content:
              "Ensure your Employer File No. and Person in Charge details are filled in under Setting -> Statutory Setting -> Organisation Setting before generating the e-submission file.",
          },
        },
      ],
    },
    {
      id: "skills-development-levy",
      title: "Skills Development Levy (SDL)",
      menuPath:
        "Reports -> Government Reports -> Skills Development Levy (SDL)",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Skills Development Levy (SDL) Report",
          image: {
            src: "/public/images/5_government reports/6_sdl_report.png",
            alt: "Navigate to Reports -> Government Reports -> Skills Development Levy (SDL)",
          },
          subNotes: [
            "From the top menu bar, click *Reports* -> *Government Reports* -> *Skills Development Levy (SDL)*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Select Month and Preview SDL Contribution Breakdown",
          image: {
            src: "/public/images/5_government reports/7_sdl_report.png",
            alt: "Configure filters and preview Skills Development Levy report",
          },
          subNotes: [
            "Select the *Payroll Month* and employee range, then click *Print* to preview each employee's SDL-liable remuneration and total company SDL payable.",
          ],
        },
      ],
    },
    {
      id: "ir8a-reports",
      title: "IR8A Reports",
      menuPath: "Reports -> Government Reports -> IR8A Form",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open IR8A Form and Generate Annual Income Data",
          image: {
            src: "/public/images/5_government reports/8_IR8A_report.png",
            alt: "Navigate to Reports -> Government Reports -> IR8A Form",
          },
          subNotes: [
            "From the top menu bar, click *Reports* -> *Government Reports* -> *IR8A Form*.",
            "Select the assessment basis year and click *Generate* (or *Process*) to compile annual gross salary, bonus, director's fees, allowances, and statutory deductions from processed payroll runs.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Review and Edit Employee IR8A Details",
          images: [
            {
              src: "/public/images/5_government reports/9_edit_IR8A_report.png",
              alt: "Select employee record to edit IR8A figures",
            },
            {
              src: "/public/images/5_government reports/10_edit_IR8A_report.png",
              alt: "Edit IR8A income, allowances, deductions, and declaration fields",
            },
          ],
          subNotes: [
            "Select an employee from the listing and click *Edit* to verify or adjust individual IR8A line items (such as Benefits-in-Kind, share options, exempt income, or non-taxable items), then click *Save*.",
          ],
          fieldHints: [
            {
              field: "Gross Salary, Bonus & Director's Fee",
              description:
                "Auto-populated from processed payroll transactions for the calendar year; verify bonus and director's fee approval dates.",
            },
            {
              field: "Allowances, Gratuity & Benefits-in-Kind",
              description:
                "Displays taxable allowances mapped via IR8A Form Row No. alongside any manually entered Appendix 8A / 8B items.",
            },
            {
              field: "CPF / Designated Pension & Donations",
              description:
                "Summarizes compulsory employee CPF contributions and tax-deductible donations deducted through payroll.",
            },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Print and Preview Individual IR8A Forms",
          images: [
            {
              src: "/public/images/5_government reports/11_print_IR8A_report.png",
              alt: "Select employee range and print options for IR8A Form",
            },
            {
              src: "/public/images/5_government reports/12_print_IR8A_report.png",
              alt: "Preview official Form IR8A layout",
            },
          ],
          subNotes: [
            "Click *Print*, choose the employee range and form option (*IR8A*, *Appendix 8A*, *Appendix 8B*, or *IR8S*), and preview the formatted annual return.",
          ],
        },
      ],
    },
    {
      id: "ai-submission",
      title: "AI Submission (Annual Income)",
      menuPath: "Reports -> Government Reports -> AI Submission",
      steps: [
        {
          stepNumber: 1,
          instruction: "Choose Submission Method (APEX or AIS File Export)",
          images: [
            {
              src: "/public/images/5_government reports/13_IR8A_submission_APEX.png",
              alt: "IR8A direct submission via IRAS APEX",
            },
            {
              src: "/public/images/5_government reports/14_IR8A_submission_AIS.png",
              alt: "IR8A submission file generation for IRAS Auto-Inclusion Scheme (AIS)",
            },
          ],
          subNotes: [
            "Go to *Reports* -> *Government Reports* -> *AI Submission*.",
            "Depending on your filing workflow, either submit directly via *APEX* (with CorpPass authorization) or generate the *AIS* electronic submission file for upload to the IRAS myTax Portal.",
          ],
          fieldHints: [
            {
              field: "APEX Direct Submission",
              description:
                "Transmits verified IR8A / Appendix 8A / 8B / IR8S records directly from Million Payroll to IRAS via API authentication.",
            },
            {
              field: "AIS File Export",
              description:
                "Generates the IRAS-formatted electronic text/XML file for manual validation and upload inside myTax Portal.",
            },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Export the AIS File and Access IRAS myTax Portal",
          images: [
            {
              src: "/public/images/5_government reports/15_AIS_step.png",
              alt: "AIS submission export step 1",
            },
            {
              src: "/public/images/5_government reports/16_AIS_step.png",
              alt: "AIS submission export step 2",
            },
            {
              src: "/public/images/5_government reports/17_AIS_step.png",
              alt: "AIS submission portal login step 3",
            },
          ],
          subNotes: [
            "Select the *Basis Year*, verify the employer tax reference and authorized person details, and export the AIS submission file to your local drive.",
            "Log in to the *IRAS myTax Portal* (Business Tax) using CorpPass and navigate to *Employment Income* -> *Submit Employment Income Records*.",
          ],
        },
        {
          stepNumber: 3,
          instruction: "Upload and Validate the Generated AIS File",
          images: [
            {
              src: "/public/images/5_government reports/18_AIS_step.png",
              alt: "Select AIS file upload option on IRAS portal",
            },
            {
              src: "/public/images/5_government reports/19_AIS_step.png",
              alt: "Browse and attach exported IR8A AIS file",
            },
            {
              src: "/public/images/5_government reports/20_AIS_step.png",
              alt: "Validate uploaded AIS employment income records",
            },
          ],
          subNotes: [
            "Browse for the exported IR8A file (and any applicable Appendix 8A, Appendix 8B, or IR8S files) and click *Upload* / *Validate*.",
            "Check that all employee records pass validation without format or ID errors before proceeding.",
          ],
        },
        {
          stepNumber: 4,
          instruction: "Confirm Totals and Complete IRAS AIS Submission",
          images: [
            {
              src: "/public/images/5_government reports/21_AIS_step.png",
              alt: "Review AIS summary headcount and total income figures",
            },
            {
              src: "/public/images/5_government reports/22_AIS_step.png",
              alt: "Confirm employer declaration for AIS submission",
            },
            {
              src: "/public/images/5_government reports/23_AIS_step.png",
              alt: "Submit employment income records to IRAS",
            },
            {
              src: "/public/images/5_government reports/24_AIS_step.png",
              alt: "Save IRAS AIS submission acknowledgement receipt",
            },
          ],
          subNotes: [
            "Verify the total headcount and aggregate employment income summary against your *12 Month Report* / *IR8A* summary.",
            "Complete the declaration, click *Submit*, and save or print the IRAS acknowledgement receipt for your statutory records.",
          ],
        },
      ],
    },
  ],
};
