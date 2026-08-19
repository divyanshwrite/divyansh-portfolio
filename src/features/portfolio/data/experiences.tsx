import { CodeXmlIcon, ShieldCheckIcon, SmartphoneIcon } from "lucide-react"

import type { Experience } from "@/features/portfolio/types/experiences"

/** Newest first — this is the display order. */
export const EXPERIENCES: Experience[] = [
  {
    id: "tata-advanced-systems",
    companyName: "Tata Advanced Systems",
    companyWebsite: "https://www.tataadvancedsystems.com",
    location: "Noida, India",
    locationType: "On-site",
    positions: [
      {
        id: "1",
        title: "Graduate Engineer Trainee — Security Operations Center",
        employmentPeriod: {
          start: "06.2026",
        },
        employmentType: "Full-time",
        icon: <ShieldCheckIcon />,
        description: `- Monitor and investigate security alerts across Seceon and ArcSight, working through logs to separate real incidents from noise and logging findings in the ITSM tool.
- Built a Shuffle automation that raises low-severity incidents directly from SIEM alerts, removing a manual triage step analysts previously did by hand.
- Produce daily and weekly reporting covering Active Directory activity, ArcSight Logger, and open incidents.`,
        skills: [
          "ArcSight ESM",
          "ArcSight Logger",
          "Seceon",
          "Shuffle SOAR",
          "SIEM",
          "Alert Triage",
          "Incident Response",
          "Log Analysis",
          "Active Directory",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "jobyaan",
    companyName: "JobYaan",
    companyWebsite: "https://jobyaan.com",
    location: "Bengaluru, India",
    locationType: "Remote",
    positions: [
      {
        id: "1",
        title: "Frontend Developer",
        employmentPeriod: {
          start: "12.2025",
          end: "05.2026",
        },
        employmentType: "Internship",
        icon: <SmartphoneIcon />,
        description: `- Built a blue-collar job marketplace in React Native and Expo, targeting workers across Bengaluru.
- Architected the EAS managed build pipeline, seven-phase Firebase Analytics, deep linking, and OTA updates.
- Integrated Razorpay payments, FCM notifications, and SMS OTP retrieval.
- Improved core UI/UX and performance across search, dashboards, and responsiveness.
- Worked directly with the CEO on workflows, data restructuring, and the overall product experience.
- The app reached 100+ downloads in its first week.`,
        skills: [
          "React Native",
          "Expo",
          "EAS Build",
          "Firebase Analytics",
          "FCM",
          "Razorpay",
          "Deep Linking",
          "OTA Updates",
          "UI/UX",
        ],
      },
    ],
  },
  {
    id: "artixio",
    companyName: "ArtiXio",
    companyWebsite: "https://www.artixio.com",
    locationType: "Remote",
    positions: [
      {
        id: "1",
        title: "Software Development Engineer",
        employmentPeriod: {
          start: "07.2025",
          end: "12.2025",
        },
        employmentType: "Internship",
        icon: <CodeXmlIcon />,
        description: `SafetyIQ brings African regulatory alerts and product safety data together into a single use system.
- Developed AI-powered features for SafetyIQ, including an LLM agent with database access, web search, and automated XLSX generation.
- Created 82 UI screens for the app and rebuilt the multi-step job posting flow using Redux and AsyncStorage.
- Prepared the app for its Play Store release, coordinating deployments with the Go backend team.`,
        skills: [
          "React Native",
          "Redux",
          "AsyncStorage",
          "LLM Agents",
          "Web Search",
          "XLSX Automation",
          "UI Development",
          "Play Store",
        ],
      },
    ],
  },
  {
    id: "religare",
    companyName: "Religare Housing Development Finance Corporation",
    companyWebsite: "https://www.religarehomeloans.com",
    location: "Delhi, India",
    locationType: "On-site",
    positions: [
      {
        id: "1",
        title: "Full Stack Developer",
        employmentPeriod: {
          start: "05.2025",
          end: "07.2025",
        },
        employmentType: "Internship",
        icon: <CodeXmlIcon />,
        description: `- Built a MERN entitlement review system adopted across three departments, cutting manual review effort by roughly 60%.
- Integrated LDAP authentication and Excel-driven rights control with dynamic filters.
- Automated email notifications with Nodemailer, migrating the transport from Gmail to Outlook SMTP.
- Led the production deployment on Ubuntu 22.04 and documented the onboarding workflow.
- Wrote four documents covering the code, database, and production setup.`,
        skills: [
          "MongoDB",
          "Express.js",
          "React",
          "Node.js",
          "LDAP",
          "Nodemailer",
          "SMTP",
          "Ubuntu",
          "Technical Writing",
        ],
      },
    ],
  },
]
