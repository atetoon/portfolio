
"use client";

import Link from "next/link";
import ThemeToggle from "@/components/theme-toggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/#work", label: "Work" },
  { href: "/blog", label: "Blog" },
  { href: "/resume.pdf", label: "Resume", external: true },
];

export default function SiteNav() {
  return (
    <nav className="sticky top-0 z-30 mb-[34px] w-full border-b border-dashed border-border bg-background/80 px-6 py-4 font-['Hanken_Grotesk'] font-medium backdrop-blur-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-7">
          {links.map((link) => {
            const className =
              "text-[13px] text-muted-foreground transition-colors duration-200 hover:text-foreground";

            return link.external ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={className}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <ThemeToggle />
      </div>
    </nav>
  );
}
