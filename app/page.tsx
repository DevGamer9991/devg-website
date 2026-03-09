type Project = {
  name: string;
  description: string;
  language?: string;
};

type GitHubProfile = {
  login: string;
  public_repos: number;
  followers: number;
  location?: string;
  created_at: string;
};

type GitHubRepo = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
};

async function getGitHubProfile(): Promise<GitHubProfile | null> {
  try {
    const res = await fetch("https://api.github.com/users/DevGamer9991", {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return null;
    }

    return (await res.json()) as GitHubProfile;
  } catch {
    return null;
  }
}

async function getFeaturedProjects(): Promise<Project[]> {
  try {
    const res = await fetch("https://api.github.com/users/DevGamer9991/repos", {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return [];
    }

    const repos = (await res.json()) as GitHubRepo[];

    return repos
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 4)
      .map((repo) => ({
        name: repo.name,
        description: repo.description ?? "No description provided.",
        language: repo.language ?? undefined,
      }));
  } catch {
    return [];
  }
}

async function ProjectsSection() {
  const projects = await getFeaturedProjects();

  return (
    <div className="rounded-2xl border border-white/10 bg-black/60 p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-white">Selected projects</h2>
        <a
          href="https://github.com/DevGamer9991?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[0.7rem] text-zinc-400 underline underline-offset-2"
        >
          View all on GitHub
        </a>
      </div>
      <div className="mt-4 space-y-3 text-[0.8rem] text-zinc-200">
        {projects.map((project) => (
          <div
            key={project.name}
            className="rounded-xl border border-white/10 bg-zinc-950/70 p-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs">{project.name}</span>
              {project.language ? (
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[0.7rem] text-emerald-300">
                  {project.language}
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-zinc-300">{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function Home() {
  const profile = await getGitHubProfile();
  const location = profile?.location ?? "Location not set";
  const publicRepos = profile?.public_repos ?? 0;
  const followers = profile?.followers ?? 0;
  const joinedYear = profile
    ? new Date(profile.created_at).getFullYear()
    : null;
  return (
    <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-5xl flex-col gap-8 px-4 py-10 sm:px-8 sm:py-16">
      {/* Top: main intro */}
      <section className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-r from-[#050816] via-[#111827] to-[#020617] p-6 sm:p-8">
        <div className="pointer-events-none absolute inset-y-0 right-[-10%] w-1/2 bg-[radial-gradient(circle_at_top,#22d3ee33,transparent_60%),radial-gradient(circle_at_bottom,#ec489933,transparent_60%)] opacity-80" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-4">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[0.65rem] font-mono uppercase tracking-[0.22em] text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              devg.app
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Parker Thornton
              </h1>
              <p className="mt-1 text-sm text-zinc-300 sm:text-base">
                Developer based in {location}. I like building web interfaces,
                tools, and small experiments.
              </p>
            </div>
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-zinc-300">
              <span className="rounded-full border border-white/10 bg-zinc-900/70 px-3 py-1">
                GitHub:{" "}
                <a
                  href="https://github.com/DevGamer9991"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2"
                >
                  @DevGamer9991
                </a>
              </span>
              <span className="rounded-full border border-white/10 bg-zinc-900/70 px-3 py-1">
                X:{" "}
                <a
                  href="https://twitter.com/dev_gamer9991"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2"
                >
                  @dev_gamer9991
                </a>
              </span>
              <span className="rounded-full border border-white/10 bg-zinc-900/70 px-3 py-1">
                Joined GitHub
                {joinedYear ? ` in ${joinedYear}` : ""}
              </span>
            </div>
          </div>
          <div className="mt-6 flex w-full max-w-xs flex-col gap-3 rounded-2xl border border-white/10 bg-black/60 p-4 text-xs text-zinc-200 sm:mt-0">
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">Location</span>
              <span>{location}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">Public repos</span>
              <span>{publicRepos}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">Followers</span>
              <span>{followers}</span>
            </div>
            <div className="mt-2 h-[1px] bg-white/10" />
            <p className="text-[0.7rem] text-zinc-400">
              This site is a simple overview and visual layer on top of what I
              publish on GitHub and other places.
            </p>
          </div>
        </div>
      </section>

      {/* Middle: highlighted projects */}
      <section className="grid gap-6 md:grid-cols-2">
        <ProjectsSection />

        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-white/10 bg-black/60 p-5">
            <h2 className="text-sm font-semibold text-white">
              What I work with
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-3 text-[0.8rem] text-zinc-200">
              <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-3">
                <div className="text-xs text-zinc-400">Languages</div>
                <p className="mt-1">
                  JavaScript, TypeScript, Python, Java.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-3">
                <div className="text-xs text-zinc-400">Focus</div>
                <p className="mt-1">
                  Web apps, dashboards, and tools related to games and
                  servers.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-3">
                <div className="text-xs text-zinc-400">
                  Current experiments
                </div>
                <p className="mt-1">
                  Bank event utilities, game-related tooling, and automation.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-3">
                <div className="text-xs text-zinc-400">Next steps</div>
                <p className="mt-1">
                  Keep improving my projects and trying new ideas in this
                  space.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/60 p-5 text-[0.8rem] text-zinc-200">
            <h2 className="text-sm font-semibold text-white">
              Simple summary
            </h2>
            <p className="mt-2">
              I enjoy building practical things that I or others can use
              day to day. Most of my work lives on GitHub. This page is
              just a clear, minimal overview.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
