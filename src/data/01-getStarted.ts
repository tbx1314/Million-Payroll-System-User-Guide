import type { GuideChapter } from "@/types/guide";

export const getStartedChapter: GuideChapter = {
  id: "get-started",
  chapterNumber: 1,
  title: "Get Started",
  topics: [
    {
      id: "setup-.net-framework",
      title: "Setup .NET Framework",
      menuPath:
        "Control Panel -> Programs and Features -> Turns Windows features on or off",
      steps: [
        {
          stepNumber: 1,
          instruction: "Open Control Panel",
          images: [
            {
              src: "/public/images/1_get started/1_control_panel.png",
              alt: "Open Control Panel",
            },
            {
              src: "/public/images/1_get started/2_control_panel.png",
              alt: "open Programs and Features",
            },
          ],
          subNotes: [
            "Open the Windows Start Menu, search for Control Panel and select Programs.",
          ],
        },
        {
          stepNumber: 2,
          instruction: "Open Windows features on or off",
          image: {
            src: "/public/images/1_get started/3_control_panel.png",
            alt: "Open Windows features on or off",
          },
          subNotes: [
            "Under Programs and Features, click Turn Windows features on or off.",
          ],
        },
        {
          stepNumber: 3,
          instruction: "Enable .NET Framework 3.5",
          subNotes: [
            "Locate and expand .NET Framework 3.5 (includes .NET 2.0 and 3.0), enable the checkbox and click OK. Windows will complete the required update.",
          ],
          callout: {
            title:
              "This step can be skipped if .NET Framework 3.5 is already enabled.",
            content: "",
          },
          images: [
            {
              src: "/public/images/1_get started/4_.NET_Framework.png",
              alt: "enable .net framework 3.5",
            },
            {
              src: "/public/images/1_get started/5_.NET_Framework.png",
              alt: "enable .net framework 3.5",
            },
          ],
        },
      ],
    },
    {
      id: "setup-sql-server",
      title: "Setup SQL Server",
      menuPath: "Install SQL Server -> SQL 2005",
      steps: [
        {
          stepNumber: 1,
          instruction: "Select Install SQL Server",
          subNotes: [
            "Click Install SQL Server from the available setup options",
          ],
          image: {
            src: "/public/images/1_get started/6_setup_SQL_server.png",
            alt: "Click Install SQL Server from the available setup options",
          },
        },
        {
          stepNumber: 2,
          instruction: "Install SQL Server 2005",
          subNotes: ["Select SQL2005 to begin the SQL Server installation."],
          image: {
            src: "/public/images/1_get started/7_dl_SQL_server.png",
            alt: "Select SQL2005 to begin the SQL Server installation.",
          },
        },
        {
          stepNumber: 3,
          instruction: "Confirm the SQL Server Installation",
          subNotes: [
            "When the confirmation message appears, click Yes to continue.",
          ],
          images: [
            {
              src: "/public/images/1_get started/8_dl_SQL_server.png",
              alt: "When the confirmation message appears, click Yes to continue.",
            },
          ],
        },
        {
          stepNumber: 4,
          instruction: "Close the Compatibility Message",
          subNotes: [
            "Windows may display a Program Compatibility Assistant message. Click Cancel to close the message and allow the MILLION installation process to continue.",
          ],
          images: [
            {
              src: "/public/images/1_get started/9_dl_SQL_server.png",
              alt: "Windows may display a Program Compatibility Assistant message. Click Cancel to close the message and allow the MILLION installation process to continue.",
            },
          ],
        },
        {
          stepNumber: 5,
          instruction: "Wait for the Installation to Complete",
          subNotes: [
            "The SQL Server installation will continue download. This process may take some time, please wait for the installation to complete.",
            "When the “Install complete.” message appears, click OK.",
          ],
          images: [
            {
              src: "/public/images/1_get started/10_dl_SQL_server.png",
              alt: "The SQL Server installation will continue download. This process may take some time, please wait for the installation to complete.",
            },
            {
              src: "/public/images/1_get started/11_dl_SQL_server.png",
              alt: "When the “Install complete.” message appears, click OK.",
            },
          ],
        },
      ],
    },
    {
      id: "create-a-new-database",
      title: "Create a New Database",
      steps: [
        {
          stepNumber: 1,
          instruction: "Enter Company and Database Details",
          subNotes: [
            "Enter the Company Name and Database Name. Leave the default values for Group, SQL Version and Password Option unchanged.",
          ],
          callout: {
            title:
              "Database names must not contain symbols or spaces. It's suggested to put short form of company name",
            content: "",
          },
          images: [
            {
              src: "/public/images/1_get started/12_setup_company_database.png",
              alt: "Enter the Company Name and Database Name. Leave the default values for Group, SQL Version and Password Option unchanged.",
            },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Enter Server Name",
          subNotes: [
            "For Server Name, click the three-dot (...) button beside the field and wait for the system to load the available SQL Server instances.",
            "Select ML001 as the Server Name and click OK to continue.",
          ],
          images: [
            {
              src: "/public/images/1_get started/13_select_SQL_instance.png",
              alt: "For Server Name, click the three-dot (...) button beside the field and wait for the system to load the available SQL Server instances.",
            },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Select the Company",
          subNotes: [
            "Select the company that was just added and press Enter to log in.",
          ],
          images: [
            {
              src: "/public/images/1_get started/14_done_create_company.png",
              alt: "Select the company that was just added and press Enter to log in.",
            },
          ],
        },
        {
          stepNumber: 4,
          instruction: "Create a New Database",
          subNotes: ["For the first-time login, select Create a new database."],
          images: [
            {
              src: "/public/images/1_get started/15_create_database.png",
              alt: "For the first-time login, select Create a new database.",
            },
          ],
        },
        {
          stepNumber: 5,
          instruction: "Set the Local Currency",
          subNotes: ["Select SGD as the local currency."],
          images: [
            {
              src: "/public/images/1_get started/16_set_currency.png",
              alt: "Select SGD as the local currency.",
            },
            {
              src: "/public/images/1_get started/17_done_create_database.png",
              alt: "Select SGD as the local currency.",
            },
          ],
        },
        {
          stepNumber: 6,
          instruction: "Log In with the Default Password",
          subNotes: ["Use *admin* as the password for the first login."],
          images: [
            {
              src: "/public/images/1_get started/18_login.png",
              alt: "Use 'admin' as the password for the first login.",
            },
          ],
        },
      ],
    },
  ],
};
