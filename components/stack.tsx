
import {
  SiC,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiShadcnui,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiRedis,
  SiCloudflare,
  SiPostman,
  SiPrisma,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import { Bot } from "lucide-react";

const stack = [
  {
    label: "Languages",
    technologies: [
      { name: "C++", icon: SiCplusplus },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Python", icon: SiPython },
    ],
  },
  {
    label: "Frontend",
    technologies: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "shadcn/ui", icon: SiShadcnui },
    ],
  },
  {
    label: "Backend",
    technologies: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "Prisma", icon: SiPrisma },
    ],
  },
  {
    label: "Database & Storage",
    technologies: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Redis", icon: SiRedis },
      { name: "Cloudflare R2", icon: SiCloudflare },
    ],
  },
  {
    label: "Workflow & AI",
    technologies: [
      { name: "VS Code", icon: VscCode },
      { name: "Postman", icon: SiPostman },
      { name: "ChatGPT", icon: Bot },
    ],
  },
];

export default function Stack() {
  return (
    <section
      id="stack"
      className="border-t border-dashed border-border pt-6"
    >
      <h2 className="no-js-visible section-heading">
        Stack
      </h2>

      {stack.map((category, index) => (
        <div
          key={category.label}
          className={`flex flex-col gap-2.5 border-b border-border px-6 py-3.5 sm:flex-row sm:items-center sm:gap-6 ${
            index === stack.length - 1 ? "border-none" : ""
          }`}
        >
          <span className="w-36 shrink-0 font-mono text-xs tracking-wider text-muted-foreground">
            {`${String(index + 1).padStart(2, "0")} ${category.label}`}
          </span>

          <div className="flex flex-1 flex-wrap gap-2">
            {category.technologies.map((technology) => {
              const Icon = technology.icon;

              return (
                <div
                  key={technology.name}
                  aria-label={technology.name}
                  className="no-js-visible inline-flex items-center gap-1.5 rounded-lg border border-dashed border-border px-3 py-1 text-sm text-muted-foreground"
                >
                  <Icon size={18} />
                  <span className="font-medium">
                    {technology.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
