import type { GuideChapter } from "@/types/guide";

export const generalMaintenanceChapter: GuideChapter = {
  id: "general-maintenance",
  chapterNumber: 2,
  title: "General Maintenance",
  topics: [
    {
      id: "setup-company-profile",
      title: "Setup Company Profile",
      menuPath: "System -> General Setup -> Company",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open General Setup",
          image: {
            src: "/public/images/2_general maintenance/1_setup_company_profile.png",
            alt: "Navigate to System -> General Setup",
          },
          subNotes: [
            "From the top menu bar, click *System* and select *General Setup*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Fill in Company General Information",
          image: {
            src: "/public/images/2_general maintenance/2_setup_company_profile.png",
            alt: "Fill in Company tab details in General Setup",
          },
          subNotes: [
            "Under the *Company* tab, enter your company's name, address, registration number, tax number, and contact details, then set the active payroll period.",
          ],
          fieldHints: [
            {
              field: "Payroll Year",
              description: "Sets the current active financial payroll year.",
            },
            {
              field: "This Month",
              description:
                "Sets the active month the system uses to calculate payroll.",
            },
            {
              field: "Default Currency",
              description:
                "Displays the base currency configured when the company database was created (e.g., SGD).",
            },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Configure Transaction Settings",
          image: {
            src: "/public/images/2_general maintenance/3_setup_company_profile.png",
            alt: "Configure Transaction tab settings in General Setup",
          },
          subNotes: [
            "Switch to the *Transaction* tab to configure leave entitlement rules, overtime caps, deduction ratios, and pay rounding.",
          ],
          fieldHints: [
            {
              field: "Annual Leave entitlement based on",
              description:
                "Choose 'This year work done' to pro-rate annual leave from the join date, or 'Last year work done' to grant entitlement only after 1 year of service.",
            },
            {
              field: "If the joining day of employee over",
              description:
                "Sets a monthly cut-off day (e.g., 15). Employees joining after this day begin accruing annual leave on the 1st day of the following month.",
            },
            {
              field: "Maximum pay allowed to calculate OT",
              description:
                "Caps the basic salary figure used when calculating hourly overtime rates for higher-earning staff.",
            },
            {
              field: "Lateness / No Pay Hour deduction ratio",
              description:
                "Multiplier ratio applied when deducting salary for lateness or no-pay hours (default is 1.00).",
            },
            {
              field: "Rounding Method & Smallest Unit",
              description:
                "Configures rounding rules and smallest unit (in cents) independently for Basic Pay, Net Pay, and Encashment.",
            },
            {
              field: "Add Ordinary Allowance into Month Rate",
              description:
                "Includes fixed ordinary allowances together with basic pay when computing bonus rates.",
            },
            {
              field: "Enable Piecework Pay",
              description:
                "Enables per-piece wage calculation for piece-rated employees.",
            },
            {
              field: "Auto update the leave of out-of-bound",
              description:
                "Automatically calculates calendar-day pro-rated leave adjustments for newly joined staff when creating a new payroll.",
            },
          ],
        },
        {
          stepNumber: 4,
          instruction: "Enter Person In Charge Details",
          image: {
            src: "/public/images/2_general maintenance/4_setup_company_profile.png",
            alt: "Fill in Person In Charge details under Other tab",
          },
          subNotes: [
            "Open the *Other* tab, enter the *Person In Charge* information, configure any payslip email defaults if needed, and click *OK* to save.",
          ],
          fieldHints: [
            {
              field: "Person In Charge",
              description:
                "Name, I/C No., Job Title, Phone, Fax, and Email of the authorized officer—automatically printed on Human Resource letters.",
            },
            {
              field: "Payslip Email",
              description:
                "Default email subject line and HTML body template used when emailing payslips to employees.",
            },
            {
              field: "Default Input Format",
              description:
                "Sets the decimal and thousand-separator display format for currency amounts.",
            },
          ],
          callout: {
            content:
              "The Person In Charge details entered here will automatically appear on generated Human Resource letters.",
          },
        },
      ],
    },
    {
      id: "maintain-work-table",
      title: "Maintain Work Table",
      menuPath: "Setting -> Work Table",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Work Table Settings",
          image: {
            src: "/public/images/2_general maintenance/5_maintain_work_table.png",
            alt: "Navigate to Setting -> Work Table",
          },
          subNotes: [
            "From the top menu bar, click *Setting* and select *Work Table*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Select a Work Table to Edit",
          image: {
            src: "/public/images/2_general maintenance/6_maintain_work_table.png",
            alt: "Select default Work Table WT01",
          },
          subNotes: [
            "Select the system default work table (*WT01*) and click *Edit* (or click *Add* to create a separate work schedule for another department).",
          ],
        },
        {
          stepNumber: 3,
          instruction: "Configure Working Days and Rate Formulas",
          image: {
            src: "/public/images/2_general maintenance/7_maintain_work_table.png",
            alt: "Edit Work Table working days and rate formulas",
          },
          subNotes: [
            "Choose a *Working Days Method*, click *Generate* to populate the monthly working days table, verify the rate formulas, and click *Save*.",
          ],
          fieldHints: [
            {
              field: "Working Days Method",
              description:
                "Sets the standard workweek pattern (4, 5, 5½, 6, or 7 days per week, or fixed working days per month) before clicking Generate.",
            },
            {
              field: "Month Column",
              description:
                "Defines total working days per month when salary is paid once a month (Monthly pay basis).",
            },
            {
              field: "1st Half & 2nd Half Columns",
              description:
                "Defines the split working days per period when salary is paid twice a month (Fortnightly pay basis).",
            },
            {
              field: "Hourly & Half Basic Rate Formula",
              description:
                "System formulas used to derive hourly overtime rates and half-month basic pay from BASIC_RATE.",
            },
          ],
        },
      ],
    },
    {
      id: "maintain-payment-table",
      title: "Maintain Payment Table",
      menuPath: "Setting -> Payment Table",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Payment Table",
          image: {
            src: "/public/images/2_general maintenance/9_maintain_payment_table.png",
            alt: "Navigate to Setting -> Payment Table",
          },
          subNotes: [
            "From the top menu bar, click *Setting* and select *Payment Table*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Review CPF, SDL, and Taxable Contributions",
          image: {
            src: "/public/images/2_general maintenance/10_maintain_payment_table.png",
            alt: "Payment Table CPF, SDL, and Taxable checkboxes",
          },
          subNotes: [
            "Review which pay and deduction items contribute to *CPF*, *SDL*, and *Taxable* income, then click *OK*.",
          ],
          callout: {
            content:
              "Adjusting CPF and SDL checkboxes is optional—in most cases, this table is view-only using the default statutory rules.",
          },
        },
      ],
    },
    {
      id: "maintain-cpf-table",
      title: "Maintain CPF Table",
      menuPath: "Setting -> Statutory Setting -> 1. CPF Table",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open CPF Table",
          image: {
            src: "/public/images/2_general maintenance/11_maintain_CPF_table.png",
            alt: "Navigate to Setting -> Statutory Setting -> 1. CPF Table",
          },
          subNotes: [
            "Click *Setting* -> *Statutory Setting* -> *1. CPF Table* from the top menu.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "View CPF Contribution Categories and Ceilings",
          image: {
            src: "/public/images/2_general maintenance/12_maintain_CPF_table.png",
            alt: "CPF Table categories and wage ceilings",
          },
          subNotes: [
            "Inspect the pre-configured CPF categories (Citizen/PR 3rd year onwards, 1st/2nd year PR graduated/full employer rates, and No CPF) along with their Ordinary Wages and Total CPF ceilings, then click *Close*.",
          ],
          callout: {
            content:
              "The CPF Table is pre-configured by the system as view-only.",
          },
        },
      ],
    },
    {
      id: "maintain-bank-details",
      title: "Maintain Bank Details",
      menuPath: "Setting -> Bank",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Bank Maintenance",
          image: {
            src: "/public/images/2_general maintenance/13_bank_details.png",
            alt: "Navigate to Setting -> Bank",
          },
          subNotes: [
            "From the top menu bar, click *Setting* and select *Bank*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Click Add to Create a Bank Record",
          image: {
            src: "/public/images/2_general maintenance/14_bank_details.png",
            alt: "Click Add button in Bank listing window",
          },
          subNotes: [
            "Click the *Add* button at the bottom of the Bank window to register your company's disbursing bank.",
          ],
        },
        {
          stepNumber: 3,
          instruction: "Enter Bank Details and APS Settings",
          image: {
            src: "/public/images/2_general maintenance/15_bank_details.png",
            alt: "Fill in company bank details and APS settings",
          },
          subNotes: [
            "Fill in your company bank account particulars and configure the *APS Setting* tab for bank GIRO/auto-pay file exports, then click *Save*.",
          ],
          fieldHints: [
            {
              field: "Code, Description & Bank ID",
              description:
                "Short bank code (e.g., UOB), full bank name, and official interbank clearing ID.",
            },
            {
              field: "Account No. & Address",
              description:
                "Company debiting bank account number and branch address printed on Payment Advice letters.",
            },
            {
              field: "Originator Name, ID & Organization ID",
              description:
                "Company identifiers issued by your bank for Auto-Pay System (APS) / GIRO batch submissions.",
            },
            {
              field: "APS Format",
              description:
                "Bank-specific electronic file specification used when exporting salary crediting files.",
            },
          ],
        },
      ],
    },
    {
      id: "maintain-statutory-setting",
      title: "Maintain Statutory Setting",
      menuPath: "Setting -> Statutory Setting -> Organisation Setting",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Organisation Setting",
          image: {
            src: "/public/images/2_general maintenance/16_maintain_statutory_setting.png",
            alt: "Fill in Employer File No and Person in Charge under General tab",
          },
          subNotes: [
            "Go to *Setting* -> *Statutory Setting* -> *Organisation Setting*.",
            "Select *CPF* or *Income Tax* from the left list, click *Edit*, fill in the *General* tab, and click *Save*.",
          ],
          fieldHints: [
            {
              field: "Employer File No.",
              description:
                "Your company's CPF Submission Number (CSN) or IRAS tax reference number.",
            },
            {
              field: "Person in Charge",
              description:
                "Authorized contact person's Name, I/C or Passport No., Job Title, Phone, and Email for statutory submissions.",
            },
          ],
        },
        {
          stepNumber: 2,
          instruction:
            "Configure APS Settings for Income Tax / Statutory Submissions",
          image: {
            src: "/public/images/2_general maintenance/17_maintain_statutory_setting.png",
            alt: "Fill in Originator Name and IDs under APS tab",
          },
          subNotes: [
            "Select *Income Tax* on the left, switch to the *APS* tab, enter the originator details, and click *Save*.",
          ],
          fieldHints: [
            {
              field: "Originator Name",
              description:
                "Registered organization name submitted in statutory electronic files.",
            },
            {
              field: "Originator ID & Organization ID",
              description:
                "Official employer reference IDs required for CPF and IRAS e-submissions.",
            },
            {
              field: "APS Format",
              description:
                "Electronic submission format linked to your disbursing bank.",
            },
          ],
          callout: {
            content:
              "You must complete the Employer File No., Person in Charge, Originator Name, and Originator/Organization ID fields before generating statutory reports or e-submissions.",
          },
        },
      ],
    },
    {
      id: "maintain-allowance",
      title: "Maintain Allowance",
      menuPath: "Employee -> Allowance -> Add",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Allowance Maintenance",
          image: {
            src: "/public/images/2_general maintenance/18_maintain_allowance.png",
            alt: "Navigate to Employee -> Allowance",
          },
          subNotes: [
            "From the top menu bar, click *Employee* and select *Allowance*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Add a New Allowance Type",
          image: {
            src: "/public/images/2_general maintenance/19_maintain_allowance.png",
            alt: "Configure new allowance CPF, SDL, Taxable, and OT options",
          },
          subNotes: [
            "Click *Add*, enter a *Code* and *Description*, choose the *Wages Type*, and tick the statutory and overtime inclusion checkboxes.",
          ],
          fieldHints: [
            {
              field: "Wages Type",
              description:
                "Select 'Ordinary / Fixed' for regular monthly allowances or 'Additional / Variable' for ad-hoc allowances (affects CPF wage ceilings).",
            },
            {
              field: "CPF, SDL, Taxable & BIK",
              description:
                "Controls whether the allowance is subject to CPF, Skills Development Levy, income tax, or treated as a Benefit-in-Kind.",
            },
            {
              field: "OT1 – OT6",
              description:
                "Includes this allowance in the base rate when calculating Overtime 1.0x (OT1), 1.5x (OT2), 2.0x (OT3), 3.0x (OT4), Rest Day (OT5), or Holiday (OT6).",
            },
            {
              field: "Non Pay Leave & Month Rate",
              description:
                "Determines whether the allowance is pro-rated for non-pay leave or included in Bonus/Commission month rates.",
            },
            {
              field: "Apply In",
              description:
                "Choose whether the allowance is paid during 1st Half Pay or 2nd Half / Month End Pay (Default).",
            },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Map Special Type and IR8A Form Row",
          image: {
            src: "/public/images/2_general maintenance/20_maintain_allowance.png",
            alt: "Map Special Type and IR8A Form Row No on Edit Allowance screen",
          },
          subNotes: [
            "Configure the IR8A tax mapping fields so the allowance reports under the correct section on Form IR8A, then click *Save*.",
          ],
          fieldHints: [
            {
              field: "Special Type",
              description:
                "Categorizes the allowance as Entertainment, Transportation, or Other to map to IR8A Section d1 (i), (ii), or (iii).",
            },
            {
              field: "IR8A Form Row No.",
              description:
                "Maps the allowance to a specific IR8A row when applicable (e.g., B for Bonus, D3 for Pension).",
            },
          ],
        },
      ],
    },
    {
      id: "maintain-deduction",
      title: "Maintain Deduction",
      menuPath: "Employee -> Deduction -> Add",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Deduction Maintenance",
          image: {
            src: "/public/images/2_general maintenance/21_maintain_deduction.png",
            alt: "Navigate to Employee -> Deduction",
          },
          subNotes: [
            "From the top menu bar, click *Employee* and select *Deduction*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Add and Configure a Deduction Item",
          image: {
            src: "/public/images/2_general maintenance/22_maintain_deduction.png",
            alt: "Configure Add New Deduction fields and checkboxes",
          },
          subNotes: [
            "Click *Add*, enter a deduction *Code* and *Description* (system defaults such as *CDAC*, *SINDA*, *MBMF*, *ECF*, and *LOAN* are pre-loaded), configure its flags, and click *Save*.",
          ],
          fieldHints: [
            {
              field: "Included In (CPF, SDL, Taxable, OT1–OT6)",
              description:
                "Tick any statutory or overtime bases that should be reduced by this deduction before calculation.",
            },
            {
              field: "Apply In",
              description:
                "Select whether the deduction applies in 1st Half Pay or 2nd Half / Month End Pay (Default).",
            },
            {
              field: "Paid By Employer",
              description:
                "When ticked, the amount is borne by the employer instead of being deducted from the employee's net salary.",
            },
          ],
        },
      ],
    },
    {
      id: "maintain-overtime",
      title: "Maintain Overtime",
      menuPath: "Employee -> Overtime -> Edit",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Overtime Maintenance",
          image: {
            src: "/public/images/2_general maintenance/23_maintain_overtime.png",
            alt: "Navigate to Employee -> Overtime",
          },
          subNotes: [
            "From the top menu bar, click *Employee* and select *Overtime*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Select an Overtime Table to Edit",
          image: {
            src: "/public/images/2_general maintenance/24_maintain_overtime.png",
            alt: "Select Overtime table OT01, OT01D, or OT01H",
          },
          subNotes: [
            "Choose the overtime table matching your employee pay basis and click *Edit*.",
          ],
          fieldHints: [
            {
              field: "OT01",
              description: "Overtime Table for Monthly Pay (Full-Time staff).",
            },
            {
              field: "OT01D",
              description:
                "Overtime Table for Daily Pay (Part-Time staff paid by daily rate).",
            },
            {
              field: "OT01H",
              description:
                "Overtime Table for Hourly Pay (Part-Time staff paid by hourly rate).",
            },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Configure Rounding Method and Statutory Flags",
          image: {
            src: "/public/images/2_general maintenance/25_maintain_overtime.png",
            alt: "Configure Round Method, Smallest Unit, and CPF/SDL/Taxable flags",
          },
          subNotes: [
            "Set the *Round Method* and *Smallest Unit*, confirm that *CPF*, *SDL*, and *Taxable* are ticked on each overtime row, and click *Save*.",
          ],
          fieldHints: [
            {
              field: "Round Method & Smallest Unit",
              description:
                "Choose Round Off, Round Up, or Round Down with a smallest unit in cents (e.g., Round Up to 5 cents rounds $10.01–$10.04 to $10.05).",
            },
            {
              field: "Type",
              description:
                "Mapping code used when importing attendance/overtime hours from a thumbprint or biometric time-clock file.",
            },
            {
              field: "CPF, SDL & Taxable",
              description:
                "Must be ticked so calculated overtime earnings contribute to CPF, SDL, and taxable income.",
            },
          ],
        },
      ],
    },
    {
      id: "maintain-leave-table",
      title: "Maintain Leave Table",
      menuPath: "Employee -> Leave -> Leave Table",
      steps: [
        {
          stepNumber: 1,
          instruction: "Review the System Default Leave Table",
          image: {
            src: "/public/images/2_general maintenance/26_maintain_leave_table.png",
            alt: "Edit default Leave Table L1 showing Annual and Medical Leave tiers",
          },
          subNotes: [
            "Go to *Employee* -> *Leave* -> *Leave Table*.",
            "Select the default leave table (*L1*) and click *Edit* to review the statutory Annual Leave and Medical Leave entitlements and carry-forward (*C/F*) limits by years of service.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Create Additional Leave Tables (Optional)",
          image: {
            src: "/public/images/2_general maintenance/27_maintain_leave_table.png",
            alt: "Add a new custom Leave Table for different departments or staff grades",
          },
          subNotes: [
            "If another department or staff grade requires different leave entitlements, click *Add*, enter a *Code* and *Description*, and click the *Blank Paper* icon on the right.",
            "Select the *Leave Code* (e.g., *Annual Leave*), fill in the *From Year*, *To Year*, *Entitlement*, and *C/F* rows, and click *OK* followed by *Save*.",
          ],
        },
      ],
    },
    {
      id: "maintain-miscellaneous-setting",
      title: "Maintain Miscellaneous Setting",
      menuPath: "Employee -> Miscellaneous",
      steps: [
        {
          stepNumber: 1,
          instruction: "Maintain Nationality Codes",
          images: [
            {
              src: "/public/images/2_general maintenance/28_maintain_miscellaneous_nationality.png",
              alt: "Navigate to Employee -> Miscellaneous -> Nationality",
            },
            {
              src: "/public/images/2_general maintenance/29_maintain_miscellaneous_nationality.png",
              alt: "Nationality listing with IRAS Special Codes",
            },
          ],
          subNotes: [
            "Go to *Employee* -> *Miscellaneous* -> *Nationality* to view or add nationality codes, ensuring each entry uses the official IRAS *Special Code* for IR8A tax submissions.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Maintain Race Codes",
          images: [
            {
              src: "/public/images/2_general maintenance/30_maintain_miscellaneous_race.png",
              alt: "Navigate to Employee -> Miscellaneous -> Race",
            },
            {
              src: "/public/images/2_general maintenance/31_maintain_miscellaneous_race.png.png",
              alt: "System default Race table",
            },
          ],
          subNotes: [
            "Open *Employee* -> *Miscellaneous* -> *Race* to verify the system default race list (*CH*, *ER*, *ID*, *MY*, *SI*), which determines self-help group fund deductions.",
          ],
        },
        {
          stepNumber: 3,
          instruction: "Maintain Company Departments",
          images: [
            {
              src: "/public/images/2_general maintenance/32_maintain_miscellaneous_dept.png",
              alt: "Navigate to Employee -> Miscellaneous -> Department",
            },
            {
              src: "/public/images/2_general maintenance/33_maintain_miscellaneous_dept.png",
              alt: "Department listing window",
            },
          ],
          subNotes: [
            "Open *Employee* -> *Miscellaneous* -> *Department* and click *Add* to create departments matching your company structure (e.g., *ADMIN*, *SALES*).",
          ],
        },
        {
          stepNumber: 4,
          instruction: "Generate Annual Public Holidays",
          images: [
            {
              src: "/public/images/2_general maintenance/34_maintain_miscellaneous_holiday.png",
              alt: "Navigate to Employee -> Miscellaneous -> Holiday",
            },
            {
              src: "/public/images/2_general maintenance/35_maintain_miscellaneous_holiday.png",
              alt: "Holiday table with Generate button",
            },
          ],
          subNotes: [
            "Open *Employee* -> *Miscellaneous* -> *Holiday* and click *Generate* (or *Add*) to populate the full year's public holidays.",
          ],
          callout: {
            content:
              "Once holidays are maintained here, the system automatically applies public holidays during payroll processing without requiring manual entry per employee.",
          },
        },
      ],
    },
    {
      id: "maintain-employee-profile",
      title: "Maintain Employee Profile",
      menuPath: "Employee -> Employee Maintenance -> Add",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Employee Maintenance and Click Add",
          images: [
            {
              src: "/public/images/2_general maintenance/36_maintain_employee_profile.png",
              alt: "Navigate to Employee -> Employee Maintenance",
            },
            {
              src: "/public/images/2_general maintenance/37_maintain_employee_profile.png",
              alt: "Click Add in Employee Maintenance window",
            },
          ],
          subNotes: [
            "Go to *Employee* -> *Employee Maintenance* and click *Add* to create a new employee record.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Complete the General Tab",
          image: {
            src: "/public/images/2_general maintenance/38_maintain_employee_profile_general.png",
            alt: "Fill in employee General tab personal details",
          },
          subNotes: [
            "Enter *Employee No.* and *Name*, then fill in all mandatory fields marked with an asterisk (*).",
          ],
          fieldHints: [
            {
              field: "I/C No., Date of Birth & Nationality",
              description:
                "Required fields that determine the employee's statutory CPF contribution rate and age bracket.",
            },
            {
              field: "Race & Religion",
              description:
                "Used to automatically deduct applicable self-help group funds (CDAC, ECF, SINDA, MBMF, and Yayasan Mendaki Fund).",
            },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Complete the Employment Tab",
          image: {
            src: "/public/images/2_general maintenance/39_maintain_employee_profile_employment.png",
            alt: "Fill in employee Employment tab salary and status details",
          },
          subNotes: [
            "Switch to the *Employment* tab and fill in the employee's salary structure, join date, and employment status.",
          ],
          fieldHints: [
            {
              field: "Basic Rate, Pay Basis & Pay Period",
              description:
                "Defines the base salary amount and whether the employee is paid Monthly, Daily, or Hourly.",
            },
            {
              field: "Date Joined",
              description:
                "Used to calculate pro-rated Annual Leave entitlement and length of service.",
            },
            {
              field: "Status",
              description:
                "Keep as 'Confirmed' (or active) so the employee appears in payroll runs; resigned staff set to 'Non-Active' are excluded automatically.",
            },
            {
              field: "Non-Citizen Details",
              description:
                "For foreign staff, fill in Resident Status, From Date, To Date, and FIN No. / Work Permit details.",
            },
          ],
        },
        {
          stepNumber: 4,
          instruction: "Configure Statutory Accounts & Tables",
          images: [
            {
              src: "/public/images/2_general maintenance/40_maintain_employee_profile_statutory_accounts.png",
              alt: "Configure CPF Table, Work Table, Leave Table, and Overtime Table",
            },
            {
              src: "/public/images/2_general maintenance/41_maintain_employee_profile_setting.png",
              alt: "Configure Employer Bank, Employee Bank, Branch Code, and Account No",
            },
          ],
          subNotes: [
            "Open the *Accounts & Setting* tab to assign the employee's statutory tables, work/leave/overtime tables, and bank crediting details.",
          ],
          fieldHints: [
            {
              field: "CPF Table",
              description:
                "Assigns the applicable CPF contribution tier (e.g., Citizen/PR 3 years onwards, 1st/2nd year PR, or No CPF).",
            },
            {
              field: "No SDL contribution / No Donation",
              description:
                "Tick only if the employee is exempted from Skills Development Levy or self-help group donations (CDAC, ECF, MBMF, SINDA).",
            },
            {
              field: "Work, Leave & Overtimes Table",
              description:
                "Links the employee to their assigned working schedule, leave entitlement table, and overtime rate table.",
            },
            {
              field: "Levy Table",
              description:
                "Assigns the Foreign Worker Levy tier for applicable foreign employees.",
            },
            {
              field: "Employer Bank, Employee Bank, Branch Code & A/C No.",
              description:
                "Disbursing bank and receiving employee bank account details used for GIRO/APS salary payments.",
            },
          ],
        },
        {
          stepNumber: 5,
          instruction: "Assign Fixed Allowances & Deductions and Save",
          image: {
            src: "/public/images/2_general maintenance/42_maintain_employee_profile_allowance_&_deduction.png",
            alt: "Assign recurring allowances and deductions under Allowance & Deduction tab",
          },
          subNotes: [
            "Open the *Allowance & Deduction* tab to assign any recurring monthly allowances or deductions for this employee, then click *Save*.",
          ],
        },
      ],
    },
    {
      id: "maintain-bf-leave",
      title: "Maintain B/F Leave",
      menuPath: "Employee -> Leave -> Leave b/f to This Year",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Leave B/F To This Year",
          image: {
            src: "/public/images/2_general maintenance/43_maintain_B:F_leave.png",
            alt: "Navigate to Employee -> Leave -> Leave b/f to This Year",
          },
          subNotes: [
            "From the top menu bar, click *Employee* -> *Leave* -> *Leave b/f to This Year*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Enter Brought-Forward Leave Balances",
          image: {
            src: "/public/images/2_general maintenance/44_maintain_B:F_leave.png",
            alt: "Enter carried-forward Annual Leave balances and save",
          },
          subNotes: [
            "Select the *Leave* type (e.g., *Annual Leave*), enter each employee's carried-forward balance in the *B/F* column, and click *Save*.",
          ],
          callout: {
            content:
              "Use this screen when migrating mid-year from another payroll system (for example, starting Million Payroll in February and bringing forward unused leave balances from January).",
          },
        },
      ],
    },
    {
      id: "process-leave-update",
      title: "Process Leave Update",
      menuPath: "Employee -> Leave -> Leave Update",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Leave Update",
          images: [
            {
              src: "/public/images/2_general maintenance/45_process_leave_update.png",
              alt: "Navigate to Employee -> Leave -> Leave Update",
            },
            {
              src: "/public/images/2_general maintenance/46_process_leave_update.png",
              alt: "Leave Update window checklist",
            },
          ],
          subNotes: [
            "Go to *Employee* -> *Leave* -> *Leave Update*.",
            "Before running the update, confirm that you have maintained the Leave Table, assigned a Leave Table to each employee, and entered each employee's Date Joined.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Generate Annual and Medical Leave Entitlements",
          image: {
            src: "/public/images/2_general maintenance/47_process_leave_update.png",
            alt: "Tick Annual Leave Entitle and Medical Leave Entitle and click OK",
          },
          subNotes: [
            "Tick *Annual Leave - Entitle* and *Medical Leave - Entitle*.",
            "Set *Process until month of* to *December* (or your target cut-off month) and click *OK* to generate the year's leave entitlements.",
          ],
        },
      ],
    },
  ],
};
