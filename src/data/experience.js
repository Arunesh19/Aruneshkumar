
import {
  SiRubyonrails,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiBootstrap,
  SiPostgresql,
  SiDocker,
  SiAngular,
  SiKeycloak,
  SiRabbitmq,
  SiRedis,
  SiElasticsearch,
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";

const experience = [
  {
    id: 1,
    role: "Software Engineer",
    company: "Webdack Solutions LLP",
    location: "Bangalore, India",
    period: "December 2025 – December 2026",
    type: "Full-time",

    description:
      "Working on web application development and maintenance, contributing to application enhancements, issue resolution, database operations and feature testing.",

    projects: [
      {
        name: "Isabel Healthcare Applications",
        details:
          "Worked on Clinical Educator, Symptom Checker and Developer Portal applications, implementing enhancements and maintaining existing features.",

        technologies: [
          { name: "Ruby on Rails", icon: SiRubyonrails },
          { name: "HTML", icon: SiHtml5 },
          { name: "CSS", icon: FaCss3Alt },
          { name: "JavaScript", icon: SiJavascript },
          { name: "jQuery", icon: SiJquery },
          { name: "AJAX", icon: SiJavascript },
          { name: "Bootstrap", icon: SiBootstrap },
          { name: "PostgreSQL", icon: SiPostgresql },
          { name: "Docker", icon: SiDocker },
          { name: "Elasticsearch", icon: SiElasticsearch },
        ],
      },
      {
        name: "CMS Platform",
        details:
          "Contributing to CMS development and maintenance, including content management, page configuration, admin workflows, upgrades and defect fixes.",

        technologies: [
          { name: "Angular", icon: SiAngular },
          { name: "Ruby on Rails", icon: SiRubyonrails },
          { name: "JavaScript", icon: SiJavascript },
          { name: "HTML", icon: SiHtml5 },
          { name: "CSS", icon: FaCss3Alt },
          { name: "PostgreSQL", icon: SiPostgresql },
          { name: "Docker", icon: SiDocker },
          { name: "Keycloak", icon: SiKeycloak },
          { name: "RabbitMQ", icon: SiRabbitmq },
          { name: "Redis", icon: SiRedis },
          { name: "Elasticsearch", icon: SiElasticsearch },
        ],
      },
    ],
  },
];

export default experience;
