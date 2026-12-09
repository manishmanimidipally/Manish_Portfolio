import { useEffect, useState } from 'react';
import { Award, ExternalLink, FileCheck2, FolderGit2, Globe, Terminal } from 'lucide-react';
import {
  CERTIFICATIONS_AND_ACHIEVEMENTS,
  FALLBACK_GITHUB_PROFILE,
  PERSONAL_INFO,
  SELECTED_REPOS_FALLBACK,
} from '../data/portfolioData';
import { GitHubRepoSummary } from '../types/portfolio';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons';
import { Reveal, SectionHeader } from './MotionPrimitives';

const CURATED_REPO_NAMES = new Set([
  'Train_Reservation_System',
  'Interview-Preparation_Application',
  'Hostel_Booking_System',
  'HotelBookingSystem',
  'EventManagement_And_TicketBookingSystem',
  'Breast-Cancer-Prediction-Using-Machine-Learning',
  'Manish_Portfolio',
  'DSA',
  'Data_Science_Projects',
]);

export function AchievementsAndProfiles() {
  const [repos, setRepos] = useState<GitHubRepoSummary[]>(SELECTED_REPOS_FALLBACK);
  const [publicRepoCount, setPublicRepoCount] = useState<number>(
    FALLBACK_GITHUB_PROFILE.public_repos
  );
  const [dataSource, setDataSource] = useState<'live' | 'fallback'>('fallback');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHubData() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PERSONAL_INFO.githubUsername}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(
            `https://api.github.com/users/${PERSONAL_INFO.githubUsername}/repos?per_page=100&sort=updated`,
            {
              signal: controller.signal,
              headers: { Accept: 'application/vnd.github+json' },
            }
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          return;
        }

        const userData = (await userRes.json()) as { public_repos?: number };
        const reposData = (await reposRes.json()) as GitHubRepoSummary[];

        if (typeof userData.public_repos === 'number') {
          setPublicRepoCount(userData.public_repos);
        }

        if (Array.isArray(reposData) && reposData.length > 0) {
          const fallbackByName = new Map(SELECTED_REPOS_FALLBACK.map((f) => [f.name, f]));
          const curated = reposData
            .filter((r) => CURATED_REPO_NAMES.has(r.name))
            .map((r) => ({
              ...r,
              description: r.description || fallbackByName.get(r.name)?.description || null,
            }));
          if (curated.length > 0) {
            setRepos(curated);
            setDataSource('live');
          }
        }
      } catch {
        // Keep verified fallback repository metadata gracefully when offline or rate-limited
      }
    }

    fetchGitHubData();
    return () => controller.abort();
  }, []);

  const conferenceAchievement = CERTIFICATIONS_AND_ACHIEVEMENTS.find((item) => item.highlight);
  const otherCertifications = CERTIFICATIONS_AND_ACHIEVEMENTS.filter((item) => !item.highlight);

  return (
    <section
      id="achievements"
      className="border-b border-hairline bg-paper py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Achievements & Profiles"
          title="Research, Certifications & Open Source"
          description="International conference research presentation, verified technical training, and public coding profiles."
          tone="lavender"
        />

        {/* Dedicated International Research Highlight */}
        {conferenceAchievement && (
          <Reveal className="mb-8">
            <div className="overflow-hidden rounded-2xl border border-lavender-border bg-gradient-to-br from-surface via-surface to-lavender-soft/60 shadow-card">
              <div className="grid gap-6 p-6 sm:p-7 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 rounded-full border border-lavender-border bg-lavender-soft px-3 py-1 font-mono text-xs font-semibold text-lavender-dark">
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>International Research Presentation</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-charcoal">
                    {conferenceAchievement.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ink-subtle">
                    {conferenceAchievement.issuer} · {conferenceAchievement.date}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                    {conferenceAchievement.detail}
                  </p>
                </div>

                <div className="flex flex-col gap-3 rounded-xl border border-hairline bg-surface p-5 shadow-sm lg:col-span-4">
                  <div className="flex items-center gap-2.5">
                    <Award className="h-5 w-5 text-lavender" aria-hidden="true" />
                    <span className="font-display text-sm font-bold text-charcoal">
                      PCCDA 2026 · South Korea
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-ink-subtle">
                    Host Institution: Sejong University, Seoul, South Korea. Research team CSM-D-03,
                    CMR College of Engineering &amp; Technology.
                  </p>
                  <a
                    href="https://github.com/manishmanimidipally/Breast-Cancer-Prediction-Using-Machine-Learning"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-navy hover:text-lavender hover:underline"
                  >
                    <span>Explore Research Repository</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Certifications Grid */}
        <div className="mb-10 grid gap-4 sm:grid-cols-2">
          {otherCertifications.map((cert, idx) => (
            <Reveal key={cert.title} delay={idx * 0.04}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-surface p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-elevated">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <FileCheck2 className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                      <h3 className="font-display text-base font-bold text-charcoal">
                        {cert.title}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded border border-hairline bg-paper px-2 py-0.5 font-mono text-[11px] text-ink-subtle">
                      {cert.date}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-ink-subtle">{cert.issuer}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{cert.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Coding Profiles & GitHub Repositories */}
        <Reveal>
          <div className="rounded-2xl border border-hairline bg-surface p-6 shadow-card sm:p-7">
            <div className="flex flex-col gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-navy">
                  <Terminal className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  <span>GitHub &amp; Coding Profiles</span>
                </div>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-charcoal">
                  Repositories &amp; Problem Solving
                </h3>
                <p className="mt-1 text-sm text-ink-subtle">
                  {publicRepoCount} public repositories on GitHub · 70+ DSA problems solved on
                  LeetCode in Java and Python.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-charcoal px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-navy"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={PERSONAL_INFO.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-terracotta-border bg-terracotta-soft px-3.5 py-2 text-xs font-medium text-terracotta transition-colors hover:bg-terracotta hover:text-white"
                >
                  <LeetCodeIcon className="h-4 w-4" />
                  <span>LeetCode</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-navy-border bg-navy-soft px-3.5 py-2 text-xs font-medium text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-hairline bg-paper p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/50 hover:bg-surface hover:shadow-card"
                >
                  <div className="min-w-0">
                    <div className="flex min-w-0 items-start justify-between gap-2">
                      <div className="flex min-w-0 flex-1 items-center gap-2 font-mono text-xs font-semibold text-charcoal group-hover:text-teal">
                        <FolderGit2 className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                        <span className="truncate">{repo.name}</span>
                      </div>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0 text-ink-subtle opacity-70 transition-opacity group-hover:text-teal group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 line-clamp-3 break-words text-xs leading-relaxed text-ink-muted">
                      {repo.description || 'Source code and documentation available on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-hairline pt-2.5 font-mono text-[11px] text-ink-subtle">
                    <span className="inline-flex items-center gap-1.5">
                      <span>{repo.language || 'Code'}</span>
                      {repo.homepage && (
                        <span className="rounded bg-terracotta-soft px-1.5 py-0.5 text-[10px] font-medium text-terracotta">
                          Live
                        </span>
                      )}
                    </span>
                    <span>
                      Updated{' '}
                      {new Date(repo.updated_at).toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-subtle">
              <span>
                Data status:{' '}
                {dataSource === 'live'
                  ? 'Synced with public GitHub API'
                  : 'Verified repository catalog'}
              </span>
              <a
                href={`${PERSONAL_INFO.githubUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-semibold text-navy hover:text-teal hover:underline"
              >
                View all {publicRepoCount} repositories on GitHub →
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
