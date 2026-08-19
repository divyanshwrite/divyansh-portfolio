import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Divyansh",
  lastName: "Singh Parihar",
  displayName: "Divyansh Singh Parihar",
  username: "divyanshwrite",
  gender: "male",
  pronouns: "he/him",
  bio: "Defending systems. Shipping products.",
  flipSentences: [
    "Defending systems. Shipping products.",
    "SOC Analyst.",
    "Full-stack Developer.",
    "I automate the boring parts of incident response.",
  ],
  address: "Noida, Uttar Pradesh, India",
  phoneNumberB64: "KzkxNzAzNzYwOTg2OQ==", // E.164 format, base64 encoded (https://t.io.vn/base64-string-converter)
  emailB64: "aWVtYWlsZGl2eWFuc2hAZ21haWwuY29t", // base64 encoded
  website: "https://divyansh-singh-portfolio.vercel.app",
  jobTitle: "SOC Analyst",
  jobs: [
    {
      title: "Graduate Engineer Trainee, SOC",
      company: "Tata Advanced Systems",
      website: "https://www.tataadvancedsystems.com",
      experienceId: "tata-advanced-systems",
    },
  ],
  about: `- I’m Divyansh — a SOC Analyst at Tata Advanced Systems and a full-stack developer, working the line between defending systems and building them.
- On the security side I triage and investigate alerts across ArcSight and Seceon, and build Shuffle playbooks that turn repetitive SIEM triage into automation instead of manual work.
- On the engineering side I’ve shipped production software end to end: a MERN entitlement review system used across three departments at Religare, LLM-powered features for a regulatory intelligence platform at ArtiXio, and a React Native job marketplace at JobYaan.
- Chancellor’s Gold Medal for topping my Diploma in Computer Science, plus a handful of hackathon finishes along the way.
`,
  avatar: "/images/avatar.jpg",
  avatarVariants: {
    lightOff: "/images/avatar.jpg",
    lightOn: "/images/avatar.jpg",
    darkOff: "/images/avatar.jpg",
    darkOn: "/images/avatar.jpg",
  },
  ogImage: "/images/avatar.jpg",
  namePronunciationUrl: "",
  timeZone: "Asia/Kolkata",
  keywords: [
    "divyansh",
    "divyansh singh",
    "divyansh singh parihar",
    "divyanshwrite",
    "soc analyst",
    "security operations center",
    "security engineer",
    "full stack developer",
    "arcsight",
    "shuffle soar",
  ],
  dateCreated: "2024-11-01", // YYYY-MM-DD
}
