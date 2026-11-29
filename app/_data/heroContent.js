import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSquareFacebook,
  faSquareGithub,
  faSquareLinkedin,
  faSquareWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

// Hero Social Links
export const socialLinks = [
  {
    socialLinks: "Facebook",
    link: "https://www.facebook.com/kavin.abregana.31",
    icon: (
      <FontAwesomeIcon
        icon={faSquareFacebook}
        className="text-2xl text-violet-600 transition group-hover:text-violet-700 dark:text-violet-500 dark:group-hover:text-violet-600"
      />
    ),
  },
  {
    socialLinks: "Github",
    link: "https://github.com/Kavin-crew/",
    icon: (
      <FontAwesomeIcon
        icon={faSquareGithub}
        className="text-2xl text-violet-600 transition group-hover:text-violet-700 dark:text-violet-500 dark:group-hover:text-violet-600"
      />
    ),
  },
  {
    socialLinks: "Linkedin",
    link: "https://www.linkedin.com/in/kavin-abregana/",
    icon: (
      <FontAwesomeIcon
        icon={faSquareLinkedin}
        className="text-2xl text-violet-600 transition group-hover:text-violet-700 dark:text-violet-500 dark:group-hover:text-violet-600"
      />
    ),
  },
  {
    socialLinks: "Whatsapp",
    link: "https://wa.me/639984042934?text=Hi%20Kavin%2C%20I%20want%20to%20talk%20with%20you.",
    icon: (
      <FontAwesomeIcon
        icon={faSquareWhatsapp}
        className="text-2xl text-violet-600 transition group-hover:text-violet-700 dark:text-violet-500 dark:group-hover:text-violet-600"
      />
    ),
  },
];
