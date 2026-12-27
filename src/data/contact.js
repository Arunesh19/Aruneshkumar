
import { Mail, MapPin } from "lucide-react";

import {
  FaGithub as Github,
  FaLinkedin as Linkedin,
} from "react-icons/fa";

import personalInfo from "./personal";

const contactInfo = [
  {
    id: 1,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: Mail,
  },
  {
    id: 2,
    label: "Location",
    value: personalInfo.location,
    href: "https://www.google.com/maps/search/?api=1&query=12.8992739,77.6367997",
    icon: MapPin,
  },
  {
    id: 3,
    label: "GitHub",
    value: "github.com/Arunesh19",
    href: personalInfo.github,
    icon: Github,
  },
  {
    id: 4,
    label: "LinkedIn",
    value: "LinkedIn Profile",
    href: personalInfo.linkedin,
    icon: Linkedin,
  },
];

export default contactInfo;
