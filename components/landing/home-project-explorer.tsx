
"use client";

import {
  ProjectExplorer,
  type ProjectExplorerProps,
} from "@/components/project-explorer";
import { ArrowUpRight } from "lucide-react";

export function HomeProjectExplorer(props: ProjectExplorerProps) {
  return (
    <ProjectExplorer
      {...props}
      linkIcon={<ArrowUpRight className="size-4" />}
    />
  );
}
