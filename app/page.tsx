
import InteractiveProfile from "@/components/interactive-profile";
import Socials from "@/components/socials";
import { VerseText } from "@/components/verse-text";
import WorkSection from "@/components/work-section";
import Stack from "@/components/stack";
import { GitHubSection } from "@/components/landing/github-section";

const sectionBorder =
  "border-t border-dashed border-[#e7e3dd] dark:border-[#302d29]";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
<section id="hero" className="border-t border-dashed border-[#e7e3dd] dark:border-[#302d29]">
        <div className="p-2">
          <img
            src="/images/banner.gif"
            alt="A little animated glimpse into my world"
            className="h-auto w-full rounded-lg object-contain"
          />
        </div>

        <div className="flex items-center gap-4 px-5 pb-7 pt-5">
          <InteractiveProfile />

          <div className="flex flex-col gap-2">
            <VerseText
              text="Dhruv Pandey"
              seed={1610}
              autoplay
              idle
              tone="light"
              className="font-press-start text-[13px] font-normal tracking-tight text-[#28231f] dark:text-[#eeeae1]"
            />

            <p className="font-sans text-[14px] font-bold tracking-wide text-[#49443e] dark:text-[#c4c0b8]">
              I make web apps.
            </p>
          </div>
        </div>
      </section>

      {/* About - no heading or top divider */}
      <section id="about" className="pb-6">
        <div className="space-y-4 px-6 font-sans text-[14px] font-normal leading-[1.75] tracking-normal text-muted-foreground">
          <p>
            I&apos;m an indie web developer who builds useful things
            that make everyday work a little easier.
          </p>

          <p>
            Most of the time, you&apos;ll find me working on projects,
            solving coding problems, or if you catch me AFK,
            I&apos;m probably listening to music.
          </p>
        </div>
      </section>

      <WorkSection />
      <Socials />
      <Stack />
      <GitHubSection />
      

      {/* Contact */}
      <section id="contact" className={`${sectionBorder} px-5 pb-6 pt-6`}>
        <h2 className="mb-4 font-serif text-[25px] leading-8 font-medium italic text-[#28231f] dark:text-[#eeeae1]">
          Contact
        </h2>

        <footer className="font-sans text-[12px] text-[#625b52] dark:text-[#aaa397]">
          <a
            href="https://github.com/atetoon"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-[#a69b8e] underline-offset-2 hover:text-[#211d19] dark:hover:text-white"
          >
            GitHub
          </a>
          {", "}
          <a
            href="https://linkedin.com/in/iamdhruvpandey"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-[#a69b8e] underline-offset-2 hover:text-[#211d19] dark:hover:text-white"
          >
            LinkedIn
          </a>
          {", "}
          <a
            href="mailto:i.am.dhruvpandey@gmail.com"
            className="underline decoration-[#a69b8e] underline-offset-2 hover:text-[#211d19] dark:hover:text-white"
          >
            Email
          </a>
        </footer>
      </section>
    </main>
  );
}
