import Paragraph from "@/app/_components/Paragraph";
import CrowdCanvas from "@/app/_components/CrowdCanvas";
import Link from "next/link";
import { socialLinks } from "@/app/_data/heroContent";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-100 dark:border-zinc-700/40 bg-(--bg-light-section) dark:bg-(--bg-dark-section) overflow-hidden">
      <div
        className="block md:flex gap-20 mx-auto max-w-7xl px-6 py-12 lg:px-8 relative z-10 scroll-mt-30"
        id="contact"
      >
        <div className="md:w-3/5 w-full">
          <h2 className="text-h2 font-bold tracking-tight leading-tight text-(--text-light-grey-heading) dark:text-(--text-dark-grey-heading) mb-6">
            Real human.{" "}
            <span className="inline-block md:block text-(--text-light-purple) dark:text-(--text-dark-purple)">
              Real reliability.
            </span>{" "}
            Built to stick around.
          </h2>
          <Paragraph>
            Looking for a dependable web developer who communicates clearly,
            solves problems fast, and treats your website like a long-term
            asset—not just another ticket? Let’s chat.
          </Paragraph>
        </div>
        <aside className="md:w-2/5 w-full">
          <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
            Contact Me
          </h2>
          <ul role="list" className="flex flex-row md:flex-col gap-5 flex-wrap">
            {socialLinks.map((link) => (
              <li key={link.socialLinks} className="mt-4 flex">
                <Link
                  className="group flex text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-violet-400 dark:hover:text-violet-400"
                  href={link.link}
                  target="_blank"
                >
                  {link.icon}
                  <span className="ml-2 md:ml-4 leading-6">
                    Follow on {link.socialLinks}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 border-t pt-8 border-zinc-100  dark:border-zinc-700/40">
            <Link
              className="group flex text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-violet-400 dark:hover:text-violet-400"
              href="mailto:abreganakavin@gmail.com"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-6 w-6 flex-none fill-violet-600 transition group-hover:fill-violet-700 dark:fill-violet-500 dark:group-hover:fill-violet-600 duration-300"
              >
                <path
                  fillRule="evenodd"
                  d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
                ></path>
              </svg>
              <span className="ml-2 md:ml-4 leading-6">
                abreganakavin@gmail.com
              </span>
            </Link>
          </div>
          <Paragraph className="mb-0! mt-8 text-small">
            &copy; {currentYear} Kavin A. All rights reserved.
          </Paragraph>
        </aside>
      </div>
      <CrowdCanvas src="/images/all-peeps.png" columns={15} rows={7} />
    </footer>
  );
}
