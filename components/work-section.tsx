
import { HomeProjectExplorer } from "@/components/landing/home-project-explorer";
import type { ProjectExplorerItem } from "@/components/project-explorer";

const projects: ProjectExplorerItem[] = [
  {
    id: "ecertify",
    title: "eCERTIFY",
    subtitle: "Digital certificates for events",
    year: 2026,
    href: "https://ecertify.tech/",
    image: "/ecertify.png",
    imageAlt: "eCERTIFY homepage",
    order: 1,
  },
  {
    id: "askami",
    title: "AskAMI",
    subtitle: "Previous-year question paper platform",
    year: 2026,
    href: "https://askami.me/",
    image: "/askami.png",
    imageAlt: "AskAMI homepage",
    order: 2,
  },
  {
    id: "whatsapp-wrapped",
    title: "WhatsApp Wrapped",
    subtitle: "WhatsApp chat statistics and insights",
    year: 2026,
    href: "https://whatsapp-wrapped-gamma.vercel.app/",
    image: "/whatsapp-wrapped.png",
    imageAlt: "WhatsApp Wrapped homepage",
    order: 3,
  },
  {
    id: "cinema",
    title: "Cinéma",
    subtitle: "Movie discovery web app",
    year: 2026,
    href: "https://cinema-search-two.vercel.app/",
    image: "/cinema.png",
    imageAlt: "Cinéma homepage",
    order: 4,
  },
];

export default function WorkSection() {
  return (
    <HomeProjectExplorer
      id="work"
      projects={projects}
      title="Work"
      defaultOpen="all"
      showHoverPreview={true}
    />
  );
}
