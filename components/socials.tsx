"use client";

import { useCallback, useEffect, useState } from "react";
import { Mail, ArrowUpRight } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import { playCopySound } from "@/lib/copy-sound";
import CopyStatusIcon from "@/components/copy-status-icon";
import Image from "next/image";

const socials = [
  {
    name: "GitHub",
    handle: "@atetoon",
    href: "https://github.com/atetoon",
    type: "external",
  },
  {
    name: "X(Twitter)",
    handle: "@atetoon",
    href: "https://x.com/atetoon",
    icon: FaXTwitter,
    type: "external",
  },
  {
    name: "Discord",
    handle: "@atetoon",
    copyValue: "atetoon",
    type: "copy",
  },
  {
    name: "Email",
    handle: "i.am.dhruvpandey@gmail.com",
    href: "mailto:i.am.dhruvpandey@gmail.com",
    icon: Mail,
    type: "email",
  },
] as const;

export default function Socials() {
  const [copied, setCopied] = useState(false);

  const copyDiscord = useCallback(async () => {
    try {
      await navigator.clipboard.writeText("atetoon");
      playCopySound();
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }, []);

  useEffect(() => {
    if (!copied) return;

    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;

      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target.isContentEditable
      ) {
        return;
      }

      if (event.key.toLowerCase() === "c") {
        event.preventDefault();
        void copyDiscord();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [copyDiscord]);

  return (
    <section
      id="socials"
      className="no-js-visible border-t border-dashed border-border pt-6"
    >
      <h2 className="section-heading">Socials</h2>

      <div className="-mt-3 mb-[-1px] grid grid-cols-2 overflow-hidden max-sm:grid-cols-1">
        {socials.map((social, index) => {
          const isDiscord = social.type === "copy";

          const content = (
            <div className="micro-transition relative flex items-center gap-3 overflow-hidden p-4 group-hover:bg-muted/10 group-focus-visible:bg-muted/10">
        
              <div className="blueprint-bg pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100" />

         
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-muted-foreground/5 transition-colors duration-200 group-hover:ring-muted-foreground/10 group-focus-visible:ring-muted-foreground/10" />

              <div className="relative z-10 flex w-full items-center gap-3">
               
                <div className="micro-transition relative flex size-9 shrink-0 items-center justify-center rounded-sm bg-background text-muted-foreground group-hover:-translate-y-0.5 group-hover:text-foreground group-focus-visible:-translate-y-0.5 group-focus-visible:text-foreground">
                {social.name === "Discord" || social.name === "GitHub" ? (
                    <Image
                    src={social.name === "Discord" ? "/discord.svg" : "/github.svg"}
                    alt={social.name}
                    width={18}
                    height={18}
                    className="size-[18px] object-contain"
                    />
                ) : (
                    <social.icon className="size-[18px]" />
                )}

                <div className="pointer-events-none absolute inset-0 rounded-sm ring-1 ring-inset ring-muted-foreground/5" />
                </div>

               
                <div className="flex min-w-0 flex-col">
                  <span className="text-sm font-medium leading-none text-foreground">
                    {social.name}
                  </span>

                  <span className="mt-1 truncate font-mono text-xs text-muted-foreground">
                    {social.handle}
                  </span>
                </div>

                {isDiscord ? (
                  <div className="ml-auto">
                    <CopyStatusIcon
                      status={copied ? "copied" : "idle"}
                      className="text-muted-foreground transition-colors group-hover:text-foreground group-focus-visible:text-foreground"
                    />
                  </div>
                ) : (
                  <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground/30 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-primary group-hover:opacity-100 group-focus-visible:translate-x-0.5 group-focus-visible:translate-y-0.5 group-focus-visible:text-primary group-focus-visible:opacity-100" />
                )}
              </div>
            </div>
          );

          const className = [
            "group micro-press block w-full text-left",
            "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20 focus-visible:ring-offset-0",
            index % 2 === 0 ? "sm:border-r" : "",
            index < 2 ? "border-b" : "",
            "border-border",
          ].join(" ");

          if (isDiscord) {
            return (
              <button
                key={social.name}
                type="button"
                onClick={() => void copyDiscord()}
                className={className}
                title={copied ? "Copied!" : "Copy username · Press C"}
                aria-label="Copy Discord username"
              >
                {content}
              </button>
            );
          }

          return (
            <a
              key={social.name}
              href={social.href}
              target={social.type === "external" ? "_blank" : undefined}
              rel={
                social.type === "external"
                  ? "noopener noreferrer"
                  : undefined
              }
              className={className}
              title={social.name}
            >
              {content}
            </a>
          );
        })}
      </div>
    </section>
  );
}
