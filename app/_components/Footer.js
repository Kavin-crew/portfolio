import Paragraph from "@/app/_components/Paragraph";
import CrowdCanvas from "@/app/_components/CrowdCanvas";
import Link from "next/link";
import { socialLinks } from "@/app/_data/heroContent";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquareEnvelope } from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-100 dark:border-zinc-700/40 bg-(--bg-light-section) dark:bg-(--bg-dark-section) overflow-hidden">
      <div
        className="block md:flex gap-20 mx-auto max-w-7xl px-6 py-12 lg:px-8 relative z-10 scroll-mt-30"
        id="contact"
      >
        <div className="md:w-4/6 w-full">
          <h2 className="text-h2 font-bold tracking-tight leading-tight text-(--text-light-grey-heading) dark:text-(--text-dark-grey-heading) mb-6">
            Looking for a{" "}
            <span className="text-(--text-light-purple) dark:text-(--text-dark-purple)">
              reliable web developer
            </span>{" "}
            who actually stays—not a random bot?
          </h2>
          <Paragraph>
            No cookie-cutter templates, and no robotic replies. Just clear
            communication, fast websites, and a dedicated developer you can
            count on long-term. Let’s chat.
          </Paragraph>
        </div>
        <aside className="md:w-2/6 w-full">
          <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
            Contact Me
          </h2>
          <Link
            className="my-5 group flex text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-violet-400 dark:hover:text-violet-400"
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
          <div className="border-t pt-1 border-zinc-200  dark:border-zinc-700/40"></div>
          <ul
            role="list"
            className="flex flex-row md:flex-col gap-5 md:gap-2 flex-wrap"
          >
            {socialLinks.map((link) => (
              <li key={link.socialLinks} className="mt-4 flex">
                <Link
                  className="group flex text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-violet-400 dark:hover:text-violet-400"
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
          <Paragraph className="mb-0! mt-8 text-small">
            &copy; {currentYear} Kavin A. All rights reserved.
          </Paragraph>
        </aside>
      </div>
      <CrowdCanvas src="/images/all-peeps.png" columns={15} rows={7} />
    </footer>
  );
}
