import { AwardIcon, MedalIcon, TrophyIcon } from "lucide-react"

import type { Award } from "../types/awards"

export const AWARDS: Award[] = [
  {
    id: "technovation-2020",
    prize: "3rd Place",
    title: "Technovation",
    date: "2020-05",
    grade: "Diploma",
    icon: <TrophyIcon />,
    description:
      "- Web development contest with 500+ participants\n- Built a complete frontend website within the one-hour time limit",
  },
  {
    id: "innovate-2023",
    prize: "Participant",
    title: "Innovate 1.0",
    date: "2023-11",
    grade: "University",
    icon: <AwardIcon />,
    description:
      "- Organized in Noida, Uttar Pradesh\n- Project: WealthVista, a property management system\n- Led the frontend in a team of three",
  },
  {
    id: "chancellors-gold-medal",
    prize: "Chancellor's Gold Medal",
    title: "Diploma CSE Topper — Graphic Era Hill University",
    date: "2023-06",
    grade: "Diploma",
    icon: <MedalIcon />,
    description:
      "Awarded for graduating top of the Diploma in Computer Science Engineering with a CGPA of 8.94.",
  },
  {
    id: "ride-hack-2024",
    prize: "Finalist",
    title: "RIDE Hackathon 2024",
    date: "2024-04",
    grade: "University",
    icon: <TrophyIcon />,
    description:
      "- Organized at JIIT, Noida, Uttar Pradesh\n- Project: StudyPal, a peer-matching app with real-time video chat\n- Reached the final round, placing in the top 10 of 200+ teams",
  },
]
