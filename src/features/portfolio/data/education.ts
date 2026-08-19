import type { Education } from "@/features/portfolio/types/education"

export const EDUCATION: Education[] = [
  {
    id: "jiit",
    school: "Jaypee Institute of Information Technology",
    degree: "Bachelor of Technology (Lateral Entry)",
    fieldOfStudy: "Computer Science Engineering",
    period: {
      start: "2023",
      end: "2026",
    },
    description: `- Admitted through lateral entry after completing my diploma.
- Reached the final round of RIDE Hackathon 2024 with StudyPal, placing in the top 10 of 200+ teams.`,
    skills: [
      "C++",
      "Java",
      "Python",
      "Data Structures",
      "Algorithms",
      "Operating Systems",
      "Computer Networks",
      "Database Systems",
    ],
    isExpanded: true,
  },
  {
    id: "graphic-era-hill",
    school: "Graphic Era Hill University",
    degree: "Diploma",
    fieldOfStudy: "Computer Science Engineering",
    period: {
      start: "2020",
      end: "2023",
    },
    description: `- Graduated with 8.94 CGPA.
- Chancellor's Gold Medal — awarded to the Diploma CSE topper.
- 3rd Place at Technovation, a web development contest with 500+ participants.`,
    skills: ["C", "C++", "HTML", "CSS", "JavaScript", "MySQL"],
  },
]
