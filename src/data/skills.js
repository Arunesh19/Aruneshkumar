
import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
  Layers,
} from "lucide-react";

import {
  SiPython,
  SiC,
  SiJavascript,
  SiHtml5,
  SiBootstrap,
  SiJquery,
  SiReact,
  SiAngular,
  SiRubyonrails,
  SiDjango,
  SiFlask,
  SiDotnet,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiDocker,
  SiRedis,
  SiRabbitmq,
  SiElasticsearch,
  SiKeycloak,
} from "react-icons/si";

import { FaJava, FaCss3Alt } from "react-icons/fa";

const skills = [
  {
    id: 1,
    title: "Programming Languages",
    icon: Code2,
    description:
      "Programming languages used for application development and problem-solving.",
    technologies: [
      { name: "Python", icon: SiPython },
      { name: "Java", icon: FaJava },
      { name: "C", icon: SiC },
      { name: "JavaScript", icon: SiJavascript },
      { name: "SQL", icon: Database },
    ],
  },
  {
    id: 2,
    title: "Frontend Development",
    icon: Monitor,
    description:
      "Technologies used to build responsive and interactive user interfaces.",
    technologies: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: FaCss3Alt },
      { name: "Bootstrap", icon: SiBootstrap },
      { name: "jQuery", icon: SiJquery },
      { name: "React", icon: SiReact },
      { name: "Angular", icon: SiAngular },
    ],
  },
  {
    id: 3,
    title: "Backend Development",
    icon: Server,
    description:
      "Backend technologies used to develop and maintain web applications.",
    technologies: [
      { name: "Ruby on Rails", icon: SiRubyonrails },
      { name: "Python", icon: SiPython },
      { name: "Java", icon: FaJava },
      { name: ".NET", icon: SiDotnet },
    ],
  },
  {
    id: 4,
    title: "Frameworks & Libraries",
    icon: Layers,
    description:
      "Frameworks used for backend development and building web applications.",
    technologies: [
      { name: "Django", icon: SiDjango },
      { name: "Flask", icon: SiFlask },
      { name: "ASP.NET Core", icon: SiDotnet },
    ],
  },
  {
    id: 5,
    title: "Database Management",
    icon: Database,
    description:
      "Working with relational and NoSQL databases and data operations.",
    technologies: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    id: 6,
    title: "Tools & Technologies",
    icon: Wrench,
    description:
      "Development tools and supporting technologies used in software workflows.",
    technologies: [
      { name: "Git", icon: SiGit },
      { name: "Docker", icon: SiDocker },
      { name: "Redis", icon: SiRedis },
      { name: "RabbitMQ", icon: SiRabbitmq },
      { name: "Elasticsearch", icon: SiElasticsearch },
      { name: "Keycloak", icon: SiKeycloak },
    ],
  },
];

export default skills;
