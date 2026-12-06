"use client";
import Link from "next/link";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/app/_components/ui/ResizeableNavbar";
import { useState } from "react";
import { navItems } from "@/app/_data/navContent";
import ThemeToggle from "@/app/_components/ThemeToggle";
import Button from "@/app/_components/Button";

export function NavbarDemo() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="relative w-full overflow-hidden">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} />
          <ThemeToggle />
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <span className="flex items-center gap-4">
              <ThemeToggle />
              <MobileNavToggle
                isOpen={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              />
            </span>
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => (
              <Link
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative flex items-center gap-4 p-3 text-neutral-600 dark:text-neutral-300 hover:bg-[#C4AEFF]/40 dark:hover:bg-(--icon-bg)/70 rounded-md transition-colors w-full"
              >
                <span className="inline-block">{item.icon}</span>
                <span className="inline-block">{item.name}</span>
              </Link>
            ))}
            <div className="flex mx-auto w-[calc(100%-24px)] flex-col gap-4">
              <Button href="#">Download Resume</Button>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
      {/* Navbar */}
    </header>
  );
}
