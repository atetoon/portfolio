import { GitHubActivity } from "@/components/landing/github-activity";
import { githubSectionConfig } from "@/config/github";
import { fetchGithubData } from "@/lib/github/github";
import { buildActivityCalendar, encodeCompactCalendar } from "@/lib/github/github-activity";

export async function GitHubSection() {
  const contributions = await fetchGithubData("atetoon");
  const calendar = buildActivityCalendar(contributions, githubSectionConfig.minWeeks);
  if (!calendar) return null;
  const compact = encodeCompactCalendar(calendar, githubSectionConfig.minWeeks);
  return (
    <section id="github-activity" className="pt-6">
      <div className="border-t border-dashed border-border px-2">
        <h2 className="section-heading -mx-2">GitHub Activity</h2>
        <GitHubActivity key={compact.end} compact={compact} />
      </div>
    </section>
  );
}
