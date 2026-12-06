import Paragraph from "@/app/_components/Paragraph";
import CrowdCanvas from "@/app/_components/CrowdCanvas";
import Link from "next/link";
import { socialLinks } from "@/app/_data/heroContent";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquareEnvelope } from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-100 dark:border-zinc-700/40 bg-page overflow-hidden pt-20 lg:pt-30">
      <div
        className="block md:flex md:justify-between gap-20 mx-auto max-w-360 px-4 lg:px-8 relative z-10 scroll-mt-30"
        id="contact"
      >
        <div className="md:w-4/6 w-full max-w-2xl">
          {" "}
          md:justify-between
          <h2 className="text-fs-h2 font-bold tracking-tight leading-tight text-heading mb-6">
            Looking for a{" "}
            <span className="text-(--color-accent)">
              reliable web developer
            </span>{" "}
            who actually stays—not a random bot?
          </h2>
          <Paragraph>
            No cookie-cutter templates, and no robotic replies. Just clear
            communication, fast websites, and a dedicated developer you can
            count on long-term. Let&apos;s chat.
          </Paragraph>
        </div>
        <aside className="md:w-2/6 w-full">
          <h3 className="text-fs-body-lg font-bold text-heading">Contact Me</h3>
          <Link
            className="my-5 group flex text-sm font-medium text-body hover:text-violet-400 dark:hover:text-violet-400"
            href="mailto:abreganakavin@gmail.com"
          >
            <FontAwesomeIcon
              icon={faSquareEnvelope}
              className="text-2xl text-violet-600 transition group-hover:text-violet-700 dark:text-violet-500 dark:group-hover:text-violet-600"
            />
            <span className="ml-2 md:ml-4 leading-6">
              abreganakavin@gmail.com
            </span>
          </Link>
          <div className="border-t pt-1 border-zinc-100  dark:border-zinc-700/40">
            <ul
              role="list"
              className="flex flex-row md:flex-col gap-5 md:gap-2 flex-wrap"
            >
              {socialLinks.map((link) => (
                <li key={link.socialLinks} className="mt-4 flex">
                  <Link
                    className="group flex text-sm font-medium text-body hover:text-violet-400 dark:hover:text-violet-400"
                    href={link.link}
                    target="_blank"
                  >
                    {link.icon}
                    <span className="ml-2 md:ml-4 leading-6">
                      {link.socialLinks}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Paragraph className="mb-0! mt-8 text-small">
            &copy; {currentYear} Kavin Abregana. All rights reserved.
          </Paragraph>
        </aside>
      </div>
      <CrowdCanvas src="/images/all-peeps.png" columns={15} rows={7} />
    </footer>
  );
}
