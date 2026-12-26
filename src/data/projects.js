
import {
  Cpu,
  MapPin,
  Cloud,
  Database,
} from "lucide-react";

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
  SiFlutter,
} from "react-icons/si";

import {
  FaPython,
  FaCss3Alt,
} from "react-icons/fa";

const projects = [
  // PROFESSIONAL PROJECTS - WEBDACK SOLUTIONS LLP

  {
    id: 1,
    group: "professional",
    title: "Isabel Healthcare Applications",
    category: "Professional Project",
    description:
      "Worked on multiple healthcare web applications at Webdack Solutions LLP, contributing to application enhancements, maintenance, issue resolution and feature testing.",
    image: "/images/projects/p1.png",
    technologies: [
      { name: "Ruby on Rails", icon: SiRubyonrails },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: FaCss3Alt },
      { name: "JavaScript", icon: SiJavascript },
      { name: "jQuery", icon: SiJquery },
      { name: "AJAX", icon: SiJavascript },
      { name: "Bootstrap", icon: SiBootstrap },
      { name: "PostgreSQL", icon: SiPostgresql },
    ],
    highlights: [
      "Worked on Clinical Educator, Symptom Checker and Developer Portal applications.",
      "Implemented enhancements and maintained existing application features.",
      "Worked on clinical reasoning workflows and student-related functionalities in Clinical Educator.",
      "Handled category management, test cases and reporting-related functionality in Symptom Checker.",
      "Worked with API keys and result-related functionality in Developer Portal.",
      "Performed issue resolution, testing and database operations.",
    ],
    github: "",
    liveDemo: "",
  },

  {
    id: 2,
    group: "professional",
    title: "CMS Platform",
    category: "Professional Project",
    description:
      "Contributed to the development and maintenance of a Content Management System (CMS), working on frontend features, content workflows, page configurations and administrative functionalities.",
    image: "/images/projects/p2.png",
    technologies: [
      { name: "Angular", icon: SiAngular },
      { name: "JavaScript", icon: SiJavascript },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: FaCss3Alt },
      { name: "AJAX", icon: SiJavascript },
      { name: "Bootstrap", icon: SiBootstrap },
      { name: "Docker", icon: SiDocker },
      { name: "Keycloak", icon: SiKeycloak },
      { name: "RabbitMQ", icon: SiRabbitmq },
      { name: "Redis", icon: SiRedis },
      { name: "Elasticsearch", icon: SiElasticsearch },
    ],
    highlights: [
      "Worked on CMS frontend features and application enhancements.",
      "Contributed to content and article management workflows.",
      "Worked on page configurations and administrative functionalities.",
      "Assisted with upgrades, defect fixes and feature testing.",
      "Worked with supporting technologies including Keycloak, RabbitMQ, Redis and Elasticsearch.",
    ],
    github: "",
    liveDemo: "",
  },

  // ACADEMIC PROJECTS - COLLEGE

  {
    id: 3,
    group: "academic",
    title: "Intelligent Recirculating Aquaculture and Aquaponics Monitoring System",
    category: "Final Year Project",
    description:
      "Developed an IoT-based monitoring system to monitor water quality in fish farming and soil-based aquaponics. Integrated sensor data with machine learning to classify water conditions as Good, Moderate or Bad.",
    image: "/images/projects/p3.png",
    technologies: [
      { name: "Python", icon: FaPython },
      { name: "Machine Learning", icon: Cpu },
      { name: "Raspberry Pi", icon: Cpu },
      { name: "ESP32", icon: Cpu },
      { name: "IoT", icon: Cpu },
      { name: "ThingSpeak", icon: Cloud },
    ],
    highlights: [
      "Integrated pH, TDS, turbidity and temperature sensors.",
      "Collected and processed sensor data.",
      "Implemented machine learning-based water quality classification.",
      "Displayed water condition alerts based on classification results.",
    ],
    github: "",
    liveDemo: "",
  },

  {
    id: 4,
    group: "academic",
    title: "Acumen Track GF-06 (AT06) - GPS Tracking System",
    category: "Academic / Project Work",
    description:
      "Worked on a GPS tracking solution involving GPS data processing, backend integration and a mobile application interface.",
    image: "/images/projects/p4.png",
    technologies: [
      { name: "Python", icon: FaPython },
      { name: ".NET", icon: Database },
      { name: "Flutter", icon: SiFlutter },
      { name: "GPS", icon: MapPin },
      { name: "IoT", icon: Cpu },
      { name: "Azure VM", icon: Cloud },
    ],
    highlights: [
      "Worked on GPS tracking modules.",
      "Developed a Python server to handle incoming GPS payloads.",
      "Integrated GPS data with a .NET API.",
      "Worked on the Flutter application interface.",
      "Used an Azure Virtual Machine environment.",
    ],
    github: "",
    liveDemo: "",
  },
];

export default projects;
