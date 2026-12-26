
import { GraduationCap, BookOpen, School } from "lucide-react";

const education = [
  {
    id: 1,
    degree: "B.Tech",
    field: "Artificial Intelligence and Data Science",
    institution: "Mepco Schlenk Engineering College",
    location: "Sivakasi, Tamil Nadu",
    period: "September 2022 – April 2025",
    scoreLabel: "CGPA",
    score: "6.58",
    icon: GraduationCap,
    description:
      "Completed undergraduate studies with a focus on Artificial Intelligence, Data Science and software development.",
  },
  {
    id: 2,
    degree: "Diploma",
    field: "Computer Engineering",
    institution: "Tamil Nadu Polytechnic College",
    location: "Madurai, Tamil Nadu",
    period: "June 2019 – May 2022",
    scoreLabel: "GPA",
    score: "8.80",
    icon: BookOpen,
    description:
      "Completed diploma studies in Computer Engineering, building a foundation in programming and computer technology.",
  },
  {
    id: 3,
    degree: "SSLC",
    field: "10th Standard",
    institution: "CEOA Matriculation Higher Secondary School",
    location: "Madurai, Tamil Nadu",
    period: "2019",
    scoreLabel: "Percentage",
    score: "75.8%",
    icon: School,
    description:
      "Completed secondary school education.",
  },
];

export default education;
