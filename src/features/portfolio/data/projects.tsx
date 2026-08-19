import {
  CodeIcon,
  GamepadIcon,
  ImageIcon,
  MailIcon,
  PresentationIcon,
  ShieldAlertIcon,
  SparklesIcon,
  TerminalIcon,
  UserIcon,
  VideoIcon,
} from "lucide-react"

import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "thesisone",
    title: "ThesisOne — AI Presentation Generator",
    period: {
      start: "06.2025",
    },
    link: "https://vandral-thesis-one.vercel.app",
    skills: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "Gemini API",
      "pptxgenjs",
      "jspdf",
    ],
    description: `An AI slide deck builder that turns messy, unstructured text into clean, investor-ready presentations. Used by 100+ people.
- Integrated LLMs for structured content, slide layouts, and design recommendations
- Built a Google Slides-like editor with drag-and-drop editing and real-time collaboration
- Export to PDF and PPT, deployed on Vercel with a Render backend
- Source: [vandralcapital/VandralThesisOne](https://github.com/vandralcapital/VandralThesisOne)
`,
    icon: <PresentationIcon />,
    isExpanded: true,
  },
  {
    id: "malware-detector",
    title: "Obfuscated Malware Detector",
    period: {
      start: "04.2023",
      end: "09.2023",
    },
    link: "https://obfucated-malware-detector-lrc3tjj7lzhwqssgxs8q6q.streamlit.app",
    skills: [
      "Python",
      "Scikit-Learn",
      "XGBoost",
      "SHAP",
      "NumPy",
      "Pandas",
      "Streamlit",
      "Malware Analysis",
    ],
    description: `Detects obfuscated malware from memory-based features using machine learning, with explainable AI so a decision can be traced rather than trusted blindly.
- Trained gradient-boosted classifiers on memory dump feature sets
- Used SHAP to surface which features drove each classification
- Shipped as an interactive Streamlit app for analysts to test samples
- Source: [divyanshwrite/obfucated-malware-detector](https://github.com/divyanshwrite/obfucated-malware-detector)
`,
    icon: <ShieldAlertIcon />,
  },
  {
    id: "studypal",
    title: "StudyPal",
    period: {
      start: "04.2024",
    },
    link: "https://github.com/divyanshwrite",
    skills: ["React", "Node.js", "WebRTC", "OAuth", "Bootstrap"],
    description: `A peer-matching app with real-time video chat for academic collaboration.
- Finalist at RIDE Hackathon, top 10 of 200+ teams
- WebRTC-based calling with interest-tagged student matchmaking
- Frontend optimized for low-latency streaming and cross-browser support
`,
    icon: <VideoIcon />,
  },
  {
    id: "code-to-image",
    title: "Code To Image",
    period: {
      start: "12.2024",
    },
    link: "https://code-to-image-azure.vercel.app",
    skills: ["HTML", "CSS", "Bootstrap", "HTML2Canvas", "Monaco Editor API"],
    description: `Turns code snippets into clean, shareable images for social posts and documentation.
- Monaco Editor for authentic syntax highlighting
- Client-side rendering to PNG with HTML2Canvas
- Source: [divyanshwrite/code-to-image](https://github.com/divyanshwrite/code-to-image)
`,
    icon: <ImageIcon />,
  },
  {
    id: "docontent",
    title: "AIContent Generator",
    period: {
      start: "04.2025",
      end: "04.2025",
    },
    link: "https://docontent.vercel.app/dashboard",
    skills: ["Next.js", "Tailwind CSS", "Toast UI", "Gemini API"],
    description:
      "An AI writing tool built on the Gemini API, with a rich-text editing surface and templated content workflows.",
    icon: <SparklesIcon />,
  },
  {
    id: "js-compiler",
    title: "Web-Based JS Compiler",
    period: {
      start: "04.2025",
      end: "04.2025",
    },
    link: "https://github.com/divyanshwrite",
    skills: ["Next.js", "Tailwind CSS", "Clerk", "Monaco Editor API"],
    description:
      "An in-browser JavaScript compiler built on the Monaco Editor API, the same editor that powers VS Code, with Clerk handling auth.",
    icon: <TerminalIcon />,
  },
  {
    id: "nebula-canvas",
    title: "Nebula Canvas",
    period: {
      start: "04.2023",
      end: "03.2024",
    },
    link: "https://66f2d8cef57ecb95d2ba62ed-djaywyfdzy.chromatic.com/?path=/docs/components-button--docs",
    skills: ["React", "JavaScript", "Tailwind CSS", "Storybook", "Chromatic"],
    description:
      "A React component library of customizable, reusable components, documented in Storybook and published to Chromatic.",
    icon: <CodeIcon />,
  },
  {
    id: "utkarsh-portfolio",
    title: "Web Portfolio — Client Work",
    period: {
      start: "11.2024",
      end: "12.2024",
    },
    link: "https://utkarshbishtportfolio.vercel.app",
    skills: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "Tailwind CSS",
      "shadcn/ui",
      "Magic UI",
    ],
    description:
      "A portfolio site built for a client, from design through deployment.",
    icon: <UserIcon />,
  },
  {
    id: "8bit-style",
    title: "8-Bit Style Design",
    period: {
      start: "06.2023",
    },
    link: "https://8-bit-style-design.vercel.app",
    skills: ["HTML", "CSS", "Tailwind CSS"],
    description:
      "A retro-inspired pixel art and design playground. Source: [divyanshwrite/8BitStyleDesign](https://github.com/divyanshwrite/8BitStyleDesign)",
    icon: <GamepadIcon />,
  },
  {
    id: "gmail-clone",
    title: "Gmail Clone",
    period: {
      start: "04.2023",
      end: "03.2024",
    },
    link: "https://github.com/divyanshwrite",
    skills: ["React", "Material UI", "Tailwind CSS"],
    description:
      "A Gmail recreation built to practice layout, state management, and component composition.",
    icon: <MailIcon />,
  },
]
