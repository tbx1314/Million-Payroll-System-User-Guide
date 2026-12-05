import type { GuideChapter } from "@/types/guide";

/**
 * Chapter 2 – General Maintenance
 *
 * NOTE: image paths assume the folder and files were renamed as follows:
 *   - folder: "2_general maintenance"  ->  "2_general_maintenance"
 *   - 31_maintain_miscellaneous_race.png.png  ->  31_maintain_miscellaneous_race.png
 *   - 43_maintain_B:F_leave.png  ->  43_maintain_BF_leave.png
 *   - 44_maintain_B:F_leave.png  ->  44_maintain_BF_leave.png
 *   - 42_..._allowance_&_deduction.png  ->  42_..._allowance_and_deduction.png
 */
export const generalMaintenanceChapter: GuideChapter = {
  id: "general-maintenance",
  chapterNumber: 2,
  title: "General Maintenance",
  topics: [
    // ------------------------------------------------------------------
    // 1. SETUP COMPANY PROFILE
    // ------------------------------------------------------------------
    {
      id: "setup-company-profile",
      title: "Setup Company Profile",
      menuPath: "System -> General Setup -> Company",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open General Setup",
          image: {
            src: "/images/2_general_maintenance/1_setup_company_profile.png",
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
            src: "/images/2_general_maintenance/2_setup_company_profile.png",
            alt: "Fill in Company tab details in General Setup",
          },
          subNotes: [
            "Under the *Company* tab, enter your company's name, address, registration number, tax number, and contact details, then set the active payroll period.",
            "Click *OK* to save.",
          ],
          fieldHints: [
            {
              field: "Payroll Year",
              description: "Sets the current active payroll year.",
            },
            {
              field: "This Month",
              description:
                "Sets the active month the system uses to calculate payroll.",
            },
            {
              field: "Default Currency",
              description:
                "Displays the base currency selected when the company database was created (e.g., SGD).",
            },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Configure Transaction Settings",
          image: {
            src: "/images/2_general_maintenance/3_setup_company_profile.png",
            alt: "Configure Transaction tab settings in General Setup",
          },
          subNotes: [
            "Switch to the *Transaction* tab to configure leave entitlement rules, overtime caps, deduction ratios, and pay rounding.",
            "Click *OK* to save.",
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
                "Sets a monthly cut-off day (e.g., 15). An employee joining after this day starts accruing annual leave from the 1st day of the following month.",
            },
            {
              field: "Maximum pay allowed to calculate OT",
              description:
                "Caps the basic salary figure used when calculating overtime rates for higher-earning staff.",
            },
            {
              field: "Lateness / No Pay Hour deduction ratio",
              description:
                "Ratio applied when deducting salary for lateness or no-pay hours (default is 1.00).",
            },
            {
              field: "Rounding Method & Round to Smallest Unit",
              description:
                "Sets the rounding rule and smallest unit (in cents) separately for Basic Pay (gross pay), Net Pay, and Encashment.",
            },
            {
              field: "Add Ordinary Allowance into Month Rate",
              description:
                "Adds fixed ordinary allowances to basic pay when calculating the month rate used for bonus.",
            },
            {
              field: "Auto update the leave of out-of-bound",
              description:
                "Automatically updates out-of-bound leave when a new payroll is added, so newly joined staff are calculated on calendar days.",
            },
            {
              field: "Enable Piecework Pay",
              description: "Enables salary calculation per piece produced.",
            },
            {
              field: "Skill Development Levy Formula",
              description:
                "The formula the system uses to calculate SDL. Leave the default unless advised otherwise.",
            },
          ],
        },
        {
          stepNumber: 4,
          instruction: "Enter Person In Charge Details",
          image: {
            src: "/images/2_general_maintenance/4_setup_company_profile.png",
            alt: "Fill in Person In Charge details under Other tab",
          },
          subNotes: [
            "Open the *Other* tab, enter the *Person In Charge* information, set the payslip email defaults if needed, and click *OK* to save.",
          ],
          fieldHints: [
            {
              field: "Person In Charge",
              description:
                "Name, I/C No., Job Title, Phone, Fax, and Email of the authorised officer. These appear on Human Resource letters.",
            },
            {
              field: "Payslip Email",
              description:
                "Default email subject and HTML content used when emailing payslips to employees.",
            },
            {
              field: "Default Input Format",
              description:
                "Sets the default format for amount fields, e.g., 9,999,999.99 (two decimals) or 9,999,999,999 (no decimals).",
            },
            {
              field: "Main Screen Reminder",
              description:
                "Number of days before a residential permit expires that a reminder is shown on the main screen (e.g., 30).",
            },
          ],
          callout: {
            content:
              "The Person In Charge details entered here will automatically appear on generated Human Resource letters.",
          },
        },
      ],
    },

    // ------------------------------------------------------------------
    // 2. MAINTAIN WORK TABLE
    // ------------------------------------------------------------------
    {
      id: "maintain-work-table",
      title: "Maintain Work Table",
      menuPath: "Setting -> Work Table",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Work Table Settings",
          image: {
            src: "/images/2_general_maintenance/5_maintain_work_table.png",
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
            src: "/images/2_general_maintenance/6_maintain_work_table.png",
            alt: "Select default Work Table WT01 and click Edit",
          },
          subNotes: [
            "Select the system default work table (*WT01*) and click *Edit*. Click *Add* instead to create another work table for a different group of staff.",
          ],
        },
        {
          stepNumber: 3,
          instruction: "Configure Working Days and Rate Formulas",
          image: {
            src: "/images/2_general_maintenance/7_maintain_work_table.png",
            alt: "Edit Work Table working days method and rate formulas",
          },
          subNotes: [
            "Choose a *Working Days Method*, click *Generate* to fill in the monthly table, check the rate formulas, and click *Save*.",
          ],
          fieldHints: [
            {
              field: "Work Days Per Month & Daily Work Hours",
              description:
                "Standard working days in a month (e.g., 26.00) and working hours in a day (e.g., 8.00).",
            },
            {
              field: "Hourly Rate Formula & Half Basic Rate Formula",
              description:
                "Formulas used to derive the hourly rate and the half-month basic rate from BASIC_RATE.",
            },
            {
              field: "Working Days Method",
              description:
                "Sets the workweek pattern: 4, 5, 5½, 6 or 7 days per week, or fixed working days for months. Click Generate after choosing.",
            },
            {
              field: "Monthly column",
              description:
                "Working days in the month, used when salary is paid once a month.",
            },
            {
              field: "1st Half & 2nd Half columns",
              description:
                "Working days in each half of the month, used when salary is paid twice a month.",
            },
            {
              field: "Holiday column",
              description: "Number of public holidays falling in each month.",
            },
          ],
        },
      ],
    },

    // ------------------------------------------------------------------
    // 3. MAINTAIN PAYMENT TABLE
    // ------------------------------------------------------------------
    {
      id: "maintain-payment-table",
      title: "Maintain Payment Table",
      menuPath: "Setting -> Payment Table",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Payment Table",
          image: {
            src: "/images/2_general_maintenance/9_maintain_payment_table.png",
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
            src: "/images/2_general_maintenance/10_maintain_payment_table.png",
            alt: "Payment Table CPF, SDL, and Taxable checkboxes",
          },
          subNotes: [
            "Review which items contribute to *CPF*, *SDL*, and *Taxable* income, then click *OK*.",
          ],
          fieldHints: [
            {
              field: "Contribution From Pay",
              description:
                "Pay types such as 1st Half Pay, Bonus, Commission, Director Fee, Piecework Pay, Non-Pay Leave, Lateness and Early Departure, No Pay Hour, and Encashing Leave, each with CPF, SDL, and Taxable options.",
            },
            {
              field: "Immediate Deduction From Pay",
              description:
                "Controls whether CPF and SDL are deducted immediately for 1st Half Pay, Bonus, and Commission.",
            },
          ],
          callout: {
            content:
              "Changing the CPF and SDL checkboxes is optional. Otherwise, treat this table as view-only.",
          },
        },
      ],
    },

    // ------------------------------------------------------------------
    // 4. MAINTAIN CPF TABLE
    // ------------------------------------------------------------------
    {
      id: "maintain-cpf-table",
      title: "Maintain CPF Table",
      menuPath: "Setting -> Statutory Setting -> 1. CPF Table",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Statutory Setting",
          image: {
            src: "/images/2_general_maintenance/11_maintain_CPF_table.png",
            alt: "Navigate to Setting -> Statutory Setting",
          },
          subNotes: [
            "From the top menu bar, click *Setting* and select *Statutory Setting*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Select CPF Table and Review the Categories",
          image: {
            src: "/images/2_general_maintenance/12_maintain_CPF_table.png",
            alt: "CPF Table categories, ceilings and Edit button",
          },
          subNotes: [
            "In the *Statutory Setting* window, select *1. CPF Table* and click *OK*.",
            "Review the CPF categories: Citizen or PR 3 years onwards, 1st and 2nd year PR (graduated or full employer rates), and No CPF.",
            "Check the *Default Ceiling*, *Wage Cap*, and *Total Ceiling* for each category. Click *Edit* only if you need to change a ceiling.",
          ],
          callout: {
            content:
              "The CPF Table is pre-configured by the system. Treat it as view-only unless you are advised to change it.",
          },
        },
      ],
    },

    // ------------------------------------------------------------------
    // 5. MAINTAIN BANK DETAILS
    // ------------------------------------------------------------------
    {
      id: "maintain-bank-details",
      title: "Maintain Bank Details",
      menuPath: "Setting -> Bank",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Bank Maintenance",
          image: {
            src: "/images/2_general_maintenance/13_bank_details.png",
            alt: "Navigate to Setting -> Bank",
          },
          subNotes: [
            "From the top menu bar, click *Setting* and select *Bank*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Click Add and Fill in the Bank Details",
          image: {
            src: "/images/2_general_maintenance/14_bank_details.png",
            alt: "Click Add in the Bank window and fill in the Add New Bank form",
          },
          subNotes: [
            "Click *Add* at the bottom of the *Bank* window.",
            "Fill in the bank details and the *APS Setting* tab, then click *Save*.",
          ],
          fieldHints: [
            {
              field: "Code & Description",
              description:
                "A short code for the bank (e.g., DBS) and the full bank name.",
            },
            {
              field: "Branch Name, Branch Code & Account No.",
              description: "The branch and the company's bank account details.",
            },
            {
              field: "Address & State Code",
              description: "The bank's address and state code.",
            },
            {
              field: "Originator Name, Originator ID & Organization ID",
              description:
                "Company identifiers issued by your bank for Auto-Pay System (APS) salary submissions.",
            },
            {
              field: "APS Format",
              description:
                "The bank-specific file format used when exporting the salary payment file.",
            },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Select the Bank ID",
          image: {
            src: "/images/2_general_maintenance/15_bank_details.png",
            alt: "Select the Bank ID from the Find Bank ID list",
          },
          subNotes: [
            "Click the dropdown arrow next to *Bank ID* to open the *Find Bank ID* list.",
            "Select your bank (e.g., 7171 DBS Bank Ltd) and click *OK*.",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------
    // 6. MAINTAIN STATUTORY SETTING
    // ------------------------------------------------------------------
    {
      id: "maintain-statutory-setting",
      title: "Maintain Statutory Setting",
      menuPath: "Setting -> Statutory Setting -> Organisation Setting",
      steps: [
        {
          stepNumber: 1,
          instruction: "Fill in Employer File No. and Person in Charge",
          image: {
            src: "/images/2_general_maintenance/16_maintain_statutory_setting.png",
            alt: "Organisation Setting General tab with Employer File No. and Person in Charge",
          },
          subNotes: [
            "Go to *Setting* -> *Statutory Setting* and select *3. Organisation Setting*.",
            "Select *CPF* from the list on the left (the list also has *Income Tax* and *MOM*), open the *General* tab, fill in the details, and click *Save*.",
          ],
          fieldHints: [
            {
              field: "Employer File No.",
              description: "Your company's employer file number for CPF.",
            },
            {
              field: "Branch Name, Bank ID & Account No.",
              description:
                "The CPF branch and the bank account used for payment.",
            },
            {
              field: "Person in Charge",
              description:
                "Name, I/C No. or Passport, Job Title, Phone, and Email of the contact person for statutory submissions.",
            },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Fill in the Originator Details (Income Tax)",
          image: {
            src: "/images/2_general_maintenance/17_maintain_statutory_setting.png",
            alt: "Organisation Setting APS tab with Originator Name and IDs",
          },
          subNotes: [
            "Select *Income Tax* on the left, open the *APS* tab, fill in the originator details, and click *Save*.",
          ],
          fieldHints: [
            {
              field: "Originator Name",
              description:
                "The registered company name used in statutory electronic submissions.",
            },
            {
              field: "Originator ID, Organization ID & Branch Code",
              description:
                "The employer reference IDs and branch code required for e-submission.",
            },
            {
              field: "APS Format",
              description: "The electronic file format for the submission.",
            },
          ],
          callout: {
            content:
              "You must fill in the Employer File No., Person in Charge, Originator Name, and Originator and Organization IDs.",
          },
        },
      ],
    },

    // ------------------------------------------------------------------
    // 7. MAINTAIN ALLOWANCE
    // ------------------------------------------------------------------
    {
      id: "maintain-allowance",
      title: "Maintain Allowance",
      menuPath: "Employee -> Allowance -> Add",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Allowance Maintenance",
          image: {
            src: "/images/2_general_maintenance/18_maintain_allowance.png",
            alt: "Navigate to Employee -> Allowance",
          },
          subNotes: [
            "From the top menu bar, click *Employee* and select *Allowance*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Click Add",
          image: {
            src: "/images/2_general_maintenance/19_maintain_allowance.png",
            alt: "Allowance list with the Add button highlighted",
          },
          subNotes: [
            "The list shows existing allowances with their *Wages Type* and whether they are included in *CPF*, *SDL*, *Taxable*, and *BIK*.",
            "Click *Add* to create a new allowance, or *Edit* to change an existing one.",
          ],
        },
        {
          stepNumber: 3,
          instruction: "Configure the Allowance",
          image: {
            src: "/images/2_general_maintenance/20_maintain_allowance.png",
            alt: "Allowance form with Wages Type, Included In, Special Type and IR8A Form Row No.",
          },
          subNotes: [
            "Enter a *Code* and *Description*, choose the *Wages Type*, and tick the boxes that apply under *Included In*.",
            "Set the *Special Type* and *IR8A Form Row No.* so the allowance reports correctly on IR8A, then click *Save*.",
          ],
          fieldHints: [
            {
              field: "Wages Type",
              description:
                "'Ordinary / Fixed' for regular allowances or 'Additional / Variable' for irregular ones.",
            },
            {
              field: "Included In: CPF, SDL, Taxable, BIK",
              description:
                "Tick to include the allowance in CPF, Skills Development Levy, taxable income, or Benefit-in-Kind.",
            },
            {
              field: "Included In: OT1 – OT6",
              description:
                "Include the allowance in overtime rates: OT1 = 1.0x, OT2 = 1.5x, OT3 = 2.0x, OT4 = 3.0x, OT5 = Rest Day, OT6 = Holiday.",
            },
            {
              field: "Non Pay Leave & Month Rate of Bonus and Commission",
              description:
                "Non Pay Leave controls how the allowance is treated when the employee takes non-pay leave. Month Rate includes the allowance in the month rate used for bonus and commission.",
            },
            {
              field: "Apply In",
              description:
                "Choose 1st Half Pay or 2nd Half / Month End Pay (default).",
            },
            {
              field: "Formula & User Defined Fields",
              description:
                "Optional. Use a formula to calculate the allowance automatically, with user defined fields A, B and C.",
            },
            {
              field: "Special Type",
              description:
                "Entertainment, Transportation, or Other. This decides which IR8A item d1 (i), (ii) or (iii) the allowance is reported under.",
            },
            {
              field: "IR8A Form Row No.",
              description:
                "Maps the allowance to a specific IR8A item (e.g., B = Bonus, D3 = Pension).",
            },
            {
              field: "Print BIK in payslip",
              description:
                "Tick to show a Benefit-in-Kind allowance on the payslip.",
            },
          ],
        },
      ],
    },

    // ------------------------------------------------------------------
    // 8. MAINTAIN DEDUCTION
    // ------------------------------------------------------------------
    {
      id: "maintain-deduction",
      title: "Maintain Deduction",
      menuPath: "Employee -> Deduction -> Add",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Deduction Maintenance",
          image: {
            src: "/images/2_general_maintenance/21_maintain_deduction.png",
            alt: "Navigate to Employee -> Deduction",
          },
          subNotes: [
            "From the top menu bar, click *Employee* and select *Deduction*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Add a Deduction",
          image: {
            src: "/images/2_general_maintenance/22_maintain_deduction.png",
            alt: "Deduction list and Add New Deduction form",
          },
          subNotes: [
            "The system comes with *ABS*, *CDAC*, *DONATE*, *ECF*, *LOAN*, *MBMF*, *SINDA*, and *YMF*.",
            "Click *Add*, enter a *Code* and *Description*, choose the *Special Type* if it applies, set the options below, and click *Save*.",
          ],
          fieldHints: [
            {
              field: "Special Type",
              description:
                "Links the deduction to a fund or type such as CDAC Fund, Donation, EC Fund, Loan, Mosque Building Fund, SINDA Fund, or Yayasan Mendaki Fund.",
            },
            {
              field: "Included In: CPF, SDL, Taxable",
              description:
                "Tick to include the deduction in the CPF, SDL, or taxable income calculation.",
            },
            {
              field: "Included In: OT1 – OT6",
              description:
                "Tick the overtime rates the deduction is included in: OT1 = 1.0x, OT2 = 1.5x, OT3 = 2.0x, OT4 = 3.0x, OT5 = Rest Day, OT6 = Holiday.",
            },
            {
              field: "Apply In",
              description:
                "Choose 1st Half Pay or 2nd Half / Month End Pay (default).",
            },
            {
              field: "Paid By Employer",
              description:
                "The amount is not deducted from the employee's salary. The employer pays it.",
            },
          ],
        },
      ],
    },

    // ------------------------------------------------------------------
    // 9. MAINTAIN OVERTIME
    // ------------------------------------------------------------------
    {
      id: "maintain-overtime",
      title: "Maintain Overtime",
      menuPath: "Employee -> Overtime -> Edit",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Overtime Maintenance",
          image: {
            src: "/images/2_general_maintenance/23_maintain_overtime.png",
            alt: "Navigate to Employee -> Overtime",
          },
          subNotes: [
            "From the top menu bar, click *Employee* and select *Overtime*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Select an Overtime Table and Set the Rounding",
          image: {
            src: "/images/2_general_maintenance/24_maintain_overtime.png",
            alt: "Overtime tables list and Edit Overtime form with Round Method dropdown",
          },
          subNotes: [
            "Select the overtime table that matches the employee's pay basis and click *Edit*.",
            "Choose the *Round Method* (Round Off, Round Up, or Round Down) and set the *Smallest Unit* in cents.",
          ],
          fieldHints: [
            {
              field: "OT01",
              description: "Overtime table for Monthly Pay (full-time staff).",
            },
            {
              field: "OT01D",
              description:
                "Overtime table for Daily Pay (part-time, paid by day).",
            },
            {
              field: "OT01H",
              description:
                "Overtime table for Hourly Pay (part-time, paid by hour).",
            },
            {
              field: "Round Up",
              description:
                "With a smallest unit of 5 cents, amounts from XXX.01 to XXX.04 become XXX.05, and XXX.06 to XXX.09 become XXX.10.",
            },
            {
              field: "Round Down",
              description:
                "With a smallest unit of 5 cents, amounts from XXX.01 to XXX.04 become XXX.00, and XXX.06 to XXX.09 become XXX.05.",
            },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Set the Overtime Type and Statutory Flags",
          image: {
            src: "/images/2_general_maintenance/25_maintain_overtime.png",
            alt: "Overtime Type dropdown with Normal day, Rest day and Holiday options",
          },
          subNotes: [
            "Set the *Type* for each overtime row, make sure *CPF*, *SDL*, and *Taxable* are ticked, and click *Save*.",
          ],
          fieldHints: [
            {
              field: "Type",
              description:
                "Used by the thumbprint machine import file to recognise the overtime rate. Options: N = Normal day, R1 / R2 = Rest day #1 / #2, H1 / H2 = Holiday #1 / #2.",
            },
            {
              field: "Unit & Formula",
              description:
                "OT 1.0, 1.5, 2.0, and 3.0 times are paid per hour, e.g., ((12*BASIC_RATE)/2288)*1.5. Rest Day and Holiday are paid per day, e.g., (BASIC_RATE/WORK_DAY)*2 and *3.",
            },
            {
              field: "CPF, SDL & Taxable",
              description:
                "Must be ticked for the overtime amount to count towards CPF, SDL, and taxable income.",
            },
          ],
        },
      ],
    },

    // ------------------------------------------------------------------
    // 10. MAINTAIN LEAVE TABLE
    // ------------------------------------------------------------------
    {
      id: "maintain-leave-table",
      title: "Maintain Leave Table",
      menuPath: "Employee -> Leave -> Leave Table",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Leave Table",
          image: {
            src: "/images/2_general_maintenance/26_maintain_leave_table.png",
            alt: "Navigate to Employee -> Leave -> Leave Table",
          },
          subNotes: [
            "From the top menu bar, click *Employee* -> *Leave* -> *Leave Table*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Review the Default Leave Table and Add a Leave Type",
          image: {
            src: "/images/2_general_maintenance/27_maintain_leave_table.png",
            alt: "Edit Leave Table L1 and add a new leave type",
          },
          subNotes: [
            "Select the default leave table (*L1*) and click *Edit*. It shows the entitlement and carry-forward (*C/F*) days by years of service for Annual Leave, Medical Leave, and Hospitalised Leave.",
            "To add a leave type, click the *blank paper* icon on the right, choose the *Leave Code* (e.g., *Compassionate Leave*), and enter the *From Year*, *To Year*, *Entitlement*, and *C/F*. Click *OK*, then *Save*.",
            "If another department needs a different leave entitlement, click *Add* on the Leave Table list to create a separate table.",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------
    // 11. MAINTAIN MISCELLANEOUS SETTING
    // ------------------------------------------------------------------
    {
      id: "maintain-miscellaneous-setting",
      title: "Maintain Miscellaneous Setting",
      menuPath: "Employee -> Miscellaneous",
      steps: [
        {
          stepNumber: 1,
          instruction: "Maintain Nationality",
          images: [
            {
              src: "/images/2_general_maintenance/28_maintain_miscellaneous_nationality.png",
              alt: "Navigate to Employee -> Miscellaneous -> Nationality",
            },
            {
              src: "/images/2_general_maintenance/29_maintain_miscellaneous_nationality.png",
              alt: "Nationality list and Generate window with country list",
            },
          ],
          subNotes: [
            "Go to *Employee* -> *Miscellaneous* -> *Nationality*.",
            "Click *Generate*, tick the countries you need, and click *OK*. You can also use *Add* to enter a nationality manually.",
            "Each nationality has a *Special Code*, which is the IRAS country and nationality code.",
          ],
          callout: {
            content:
              "Refer to the IRAS list of country and nationality codes for the correct Special Code: https://www.iras.gov.sg/media/docs/default-source/uploadedfiles/pdf/list-of-country-and-nationality-codes.pdf?sfvrsn=55d9286c_0",
          },
        },
        {
          stepNumber: 2,
          instruction: "Maintain Race",
          images: [
            {
              src: "/images/2_general_maintenance/30_maintain_miscellaneous_race.png",
              alt: "Navigate to Employee -> Miscellaneous -> Race",
            },
            {
              src: "/images/2_general_maintenance/31_maintain_miscellaneous_race.png",
              alt: "Race list and Add New Race form",
            },
          ],
          subNotes: [
            "Open *Employee* -> *Miscellaneous* -> *Race*. The system default races are *CH*, *ER*, *ID*, *MY*, and *SI*.",
            "To add another race, click *Add*, enter the *Code*, *Description*, and *Special Code*, and click *Save*.",
            "An employee's race and religion affect the CDAC, ECF, SINDA, MBMF, and Yayasan Mendaki fund deductions.",
          ],
        },
        {
          stepNumber: 3,
          instruction: "Maintain Departments",
          images: [
            {
              src: "/images/2_general_maintenance/32_maintain_miscellaneous_dept.png",
              alt: "Navigate to Employee -> Miscellaneous -> Department",
            },
            {
              src: "/images/2_general_maintenance/33_maintain_miscellaneous_dept.png",
              alt: "Department list and Add New Department form",
            },
          ],
          subNotes: [
            "Open *Employee* -> *Miscellaneous* -> *Department* and click *Add*.",
            "Enter a *Department* code (e.g., *PUR*), a *Description*, and an optional *Seq. No.*, then click *Save*. Add departments to match your company.",
          ],
        },
        {
          stepNumber: 4,
          instruction: "Maintain Public Holidays",
          images: [
            {
              src: "/images/2_general_maintenance/34_maintain_miscellaneous_holiday.png",
              alt: "Navigate to Employee -> Miscellaneous -> Holiday",
            },
            {
              src: "/images/2_general_maintenance/35_maintain_miscellaneous_holiday.png",
              alt: "Holiday list and Add New Holiday form",
            },
          ],
          subNotes: [
            "Open *Employee* -> *Miscellaneous* -> *Holiday*.",
            "Click *Generate* to create the public holidays for the year.",
            "To add a holiday that is not in the list (e.g., *Vesak Day*), click *Add*, enter the *Date* and *Holiday* name, and click *Save*.",
          ],
          callout: {
            content:
              "Once the holidays are set up here, the system updates public holidays into payroll automatically. You do not need to enter them for each employee.",
          },
        },
      ],
    },

    // ------------------------------------------------------------------
    // 12. MAINTAIN EMPLOYEE PROFILE
    // ------------------------------------------------------------------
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
              src: "/images/2_general_maintenance/36_maintain_employee_profile.png",
              alt: "Navigate to Employee -> Employee Maintenance",
            },
            {
              src: "/images/2_general_maintenance/37_maintain_employee_profile.png",
              alt: "Click Add in the Employee window",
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
            src: "/images/2_general_maintenance/38_maintain_employee_profile_general.png",
            alt: "Employee General tab with personal details",
          },
          subNotes: [
            "Enter the *Employee No.* and *Name*, then fill in the *General* tab. Fields with blue labels (I/C No., Date of Birth, Nationality, Marital Status) are required.",
          ],
          fieldHints: [
            {
              field: "I/C No., Date of Birth & Nationality",
              description: "These affect how the system calculates CPF.",
            },
            {
              field: "Race & Religion",
              description:
                "These affect the CDAC, ECF, SINDA, MBMF, and Yayasan Mendaki fund deductions (optional).",
            },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Complete the Employment Tab",
          image: {
            src: "/images/2_general_maintenance/39_maintain_employee_profile_employment.png",
            alt: "Employee Employment tab with salary and status details",
          },
          subNotes: [
            "Open the *Employment* tab and fill in the salary, pay basis, join date, and status. Fields with blue labels (Basic Rate, Pay Basis, Date Joined) are required.",
          ],
          fieldHints: [
            {
              field: "Basic Rate, Pay Basis & Pay Period",
              description: "These affect the payroll calculation.",
            },
            {
              field: "Date Joined",
              description: "This affects the annual leave calculation.",
            },
            {
              field: "Status",
              description:
                "Shows whether the employee still works in the company. A resigned employee is set to Non-Active and no longer appears in payroll calculation.",
            },
            {
              field: "Entitle for Commission",
              description:
                "Tick this for employees who receive commission, so they appear in the Commission payroll.",
            },
            {
              field: "Non-Citizen",
              description:
                "For foreign workers, fill in the Resident Status, From Date, To Date, and FIN No.",
            },
          ],
        },
        {
          stepNumber: 4,
          instruction: "Complete the Statutory Accounts Tab",
          image: {
            src: "/images/2_general_maintenance/40_maintain_employee_profile_statutory_accounts.png",
            alt: "Employee Statutory Accounts tab with CPF and Income Tax details",
          },
          subNotes: [
            "Open the *Statutory Accounts* tab and set up the employee's CPF and income tax details.",
          ],
          fieldHints: [
            {
              field: "CPF Table & CPF No.",
              description:
                "The CPF Table affects the CPF calculation. Click 'Copy from I/C No.' to use the I/C number as the CPF No.",
            },
            {
              field: "Employer File & Income Tax",
              description:
                "Select the employer file for CPF and for Income Tax, and fill in the tax branch and tax no. if applicable.",
            },
            {
              field: "Commission & Encashment",
              description:
                "Choose whether commission and leave encashment are treated as Additional Wages for CPF.",
            },
            {
              field: "Ceilings & Previous Employment",
              description:
                "Optional. Use these for a custom CPF ceiling or for wages already subject to CPF in previous employment.",
            },
            {
              field: "No SDL contribution",
              description: "Disables SDL contribution for this employee.",
            },
            {
              field: "No Donation",
              description:
                "Disables the CDAC, ECF, MBMF, and SINDA deductions.",
            },
          ],
        },
        {
          stepNumber: 5,
          instruction: "Complete the Setting Tab",
          image: {
            src: "/images/2_general_maintenance/41_maintain_employee_profile_setting.png",
            alt: "Employee Setting tab with tables, bank and levy details",
          },
          subNotes: [
            "Open the *Setting* tab to assign the work, leave, and overtime tables and enter the bank details.",
          ],
          fieldHints: [
            {
              field: "Work Table, Leave Table # & Overtime Table",
              description:
                "Each employee can use a different table. Pick the one that applies.",
            },
            {
              field: "Max. Pay to calculate OT",
              description:
                "Optional. Limits the pay amount used when calculating overtime for this employee.",
            },
            {
              field: "Employer Bank",
              description: "The company bank used to pay the salary.",
            },
            {
              field: "Employee Bank, Bank Branch Code & A/C No.",
              description:
                "The employee's receiving bank, its branch code, and the account number.",
            },
            {
              field: "Levy Table",
              description: "This affects the foreign worker levy calculation.",
            },
          ],
        },
        {
          stepNumber: 6,
          instruction: "Assign Allowances and Deductions, then Save",
          image: {
            src: "/images/2_general_maintenance/42_maintain_employee_profile_allowance_and_deduction.png",
            alt: "Employee Allowance & Deduction tab with rates",
          },
          subNotes: [
            "Open the *Allowance & Deduction* tab and enter the *Rate* for each allowance and deduction that applies to this employee. A *Benefit In Kind (BIK)* list is also shown.",
            "Click *Save* to create the employee record.",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------
    // 13. MAINTAIN B/F LEAVE
    // ------------------------------------------------------------------
    {
      id: "maintain-bf-leave",
      title: "Maintain B/F Leave",
      menuPath: "Employee -> Leave -> Leave B/F To This Year",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Leave B/F To This Year",
          image: {
            src: "/images/2_general_maintenance/43_maintain_BF_leave.png",
            alt: "Navigate to Employee -> Leave -> Leave B/F To This Year",
          },
          subNotes: [
            "From the top menu bar, click *Employee* -> *Leave* -> *Leave B/F To This Year*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Enter the Brought-Forward Leave",
          image: {
            src: "/images/2_general_maintenance/44_maintain_BF_leave.png",
            alt: "Enter brought-forward leave balances and save",
          },
          subNotes: [
            "Select the *Leave* type (e.g., *Annual Leave*), click *Refresh* to list the employees, enter each employee's balance in the *B/F* column, and click *Save*.",
          ],
          callout: {
            content:
              "Use this when you start using Million Payroll part-way through the year. For example, if you start in February, the leave and payroll for January are entered as brought-forward (b/f).",
          },
        },
      ],
    },

    // ------------------------------------------------------------------
    // 14. PROCESS LEAVE UPDATE
    // ------------------------------------------------------------------
    {
      id: "process-leave-update",
      title: "Process Leave Update",
      menuPath: "Employee -> Leave -> Leave Update",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Leave Update",
          image: {
            src: "/images/2_general_maintenance/45_process_leave_update.png",
            alt: "Navigate to Employee -> Leave -> Leave Update",
          },
          subNotes: [
            "From the top menu bar, click *Employee* -> *Leave* -> *Leave Update*.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Run the Leave Update",
          image: {
            src: "/images/2_general_maintenance/46_process_leave_update.png",
            alt: "Leave Update window with all leave rows ticked",
          },
          subNotes: [
            "Before you run it, make sure you have maintained the Leave Table, assigned a leave table to each employee, and entered each employee's Date Joined.",
            "Tick the box in the header to select all rows, or tick only the ones you need: the *Entitlement* rows (Annual, Medical, Hospitalised), *Claimable*, and *Taken*.",
            "Leave *From Emp No.* and *To Emp No.* blank for all employees, or choose a range.",
            "Choose *Process until month of* (e.g., *December* to update the full year's entitlement), then click *OK*.",
          ],
        },
        {
          stepNumber: 3,
          instruction: "Check the Employee Leave Balance",
          image: {
            src: "/images/2_general_maintenance/47_process_leave_update.png",
            alt: "Employee Leave screen showing entitlement, B/F, taken, and balance",
          },
          subNotes: [
            "Go to *Employee* -> *Employee Maintenance*, select an employee, and click *Leave* to check the *Entitle*, *B/F*, *Taken*, *Balance*, and *Total Claimable* for each leave type.",
            "Click *Save* if you made any changes.",
          ],
        },
      ],
    },
  ],
};
