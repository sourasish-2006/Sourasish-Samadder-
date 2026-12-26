export interface GitHubProfile {
  login: string;
  name: string;
  bio: string | null;
  location: string | null;
  avatarUrl: string;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  pushedAt: string;
}

export interface LanguageStat {
  language: string;
  count: number;
  percentage: number;
}

export interface GitHubSnapshot {
  source: "live" | "fallback";
  profile: GitHubProfile;
  repos: GitHubRepo[];
  languages: LanguageStat[];
  fetchedAt: string;
}

const GITHUB_USERNAME = "sourasish-2006";

const FALLBACK_SNAPSHOT: GitHubSnapshot = {
  source: "fallback",
  profile: {
    login: GITHUB_USERNAME,
    name: "Sourasish Samadder",
    bio: null,
    location: "Asansol",
    avatarUrl: "https://avatars.githubusercontent.com/u/192711796?v=4",
    htmlUrl: `https://github.com/${GITHUB_USERNAME}`,
    publicRepos: 27,
    followers: 2,
    following: 6,
  },
  repos: [
    {
      id: 1,
      name: "University-Management-System",
      description:
        "UniversityOS — Open-source University Management & Academic Administration Platform built with Python (Flask) and SQLAlchemy.",
      htmlUrl: "https://github.com/sourasish-2006/University-Management-System",
      homepage: "https://university-management-system-sandy-seven.vercel.app/",
      language: "Python",
      stars: 1,
      forks: 0,
      topics: [],
      pushedAt: "2026-12-24",
    },
    {
      id: 2,
      name: "superstore-sales-analysis",
      description:
        "Sales dataset exploration answering 5 business questions using Google Sheets Pivot Tables & formulas (NexLevr Quest 1).",
      htmlUrl: "https://github.com/sourasish-2006/superstore-sales-analysis",
      homepage: null,
      language: null,
      stars: 0,
      forks: 0,
      topics: [],
      pushedAt: "2026-12-24",
    },
    {
      id: 3,
      name: "time-complexity-calculator",
      description:
        "VS Code extension that estimates worst-case Big O time complexity of selected code using the Gemini API.",
      htmlUrl: "https://github.com/sourasish-2006/time-complexity-calculator",
      homepage: null,
      language: "JavaScript",
      stars: 1,
      forks: 0,
      topics: [],
      pushedAt: "2026-07-15",
    },
    {
      id: 4,
      name: "Flash-Flood-Predictor",
      description:
        "AI-assisted flash flood risk exploration and early-warning web interface.",
      htmlUrl: "https://github.com/sourasish-2006/Flash-Flood-Predictor",
      homepage: "https://flash-flood.vercel.app",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      topics: [],
      pushedAt: "2026-09-09",
    },
    {
      id: 5,
      name: "MailLens",
      description:
        "Real-time email validation web application featuring a clean glassmorphism interface.",
      htmlUrl: "https://github.com/sourasish-2006/MailLens",
      homepage: "https://mail-lens-tawny.vercel.app",
      language: "CSS",
      stars: 0,
      forks: 0,
      topics: [],
      pushedAt: "2026-08-05",
    },
    {
      id: 6,
      name: "Your-Password-Manager",
      description:
        "PassX — Client-side password manager with Firebase Authentication.",
      htmlUrl: "https://github.com/sourasish-2006/Your-Password-Manager",
      homepage: "https://your-password-manager-phi.vercel.app",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      topics: [],
      pushedAt: "2026-08-01",
    },
  ],
  languages: [
    { language: "JavaScript", count: 5, percentage: 31 },
    { language: "CSS", count: 5, percentage: 31 },
    { language: "Python", count: 2, percentage: 13 },
    { language: "TypeScript", count: 2, percentage: 13 },
    { language: "Java", count: 1, percentage: 6 },
    { language: "Jupyter Notebook", count: 1, percentage: 6 },
  ],
  fetchedAt: "2026-12-26",
};

interface RawGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  pushed_at: string;
  fork: boolean;
}

interface RawGitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  location: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

export async function fetchGitHubSnapshot(): Promise<GitHubSnapshot> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "sourasish-portfolio",
  };

  // Optional server-only token for higher rate limits (never exposed to client)
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=100`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return FALLBACK_SNAPSHOT;
    }

    const user: RawGitHubUser = await userRes.json();
    const rawRepos: RawGitHubRepo[] = await reposRes.json();

    const ownRepos = rawRepos.filter(
      (repo) =>
        !repo.fork &&
        repo.name.toLowerCase() !== GITHUB_USERNAME.toLowerCase() &&
        repo.name.toLowerCase() !== "ananda"
    );

    const langCounts = new Map<string, number>();
    for (const repo of ownRepos) {
      if (repo.language) {
        langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
      }
    }

    const totalWithLang = Array.from(langCounts.values()).reduce(
      (sum, count) => sum + count,
      0
    );

    const languages: LanguageStat[] = Array.from(langCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([language, count]) => ({
        language,
        count,
        percentage:
          totalWithLang > 0 ? Math.round((count / totalWithLang) * 100) : 0,
      }));

    // Prioritize repos with stars, live demos, or descriptions
    const featuredRepos = [...ownRepos]
      .sort((a, b) => {
        const scoreA =
          a.stargazers_count * 4 +
          (a.homepage ? 2 : 0) +
          (a.description ? 1 : 0);
        const scoreB =
          b.stargazers_count * 4 +
          (b.homepage ? 2 : 0) +
          (b.description ? 1 : 0);
        if (scoreB !== scoreA) return scoreB - scoreA;
        return b.pushed_at.localeCompare(a.pushed_at);
      })
      .slice(0, 6)
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        htmlUrl: repo.html_url,
        homepage:
          repo.homepage && repo.homepage.trim().length > 0
            ? repo.homepage.trim()
            : null,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        topics: repo.topics ?? [],
        pushedAt: repo.pushed_at.slice(0, 10),
      }));

    return {
      source: "live",
      profile: {
        login: user.login,
        name: user.name || "Sourasish Samadder",
        bio: user.bio,
        location: user.location,
        avatarUrl: user.avatar_url,
        htmlUrl: user.html_url,
        publicRepos: user.public_repos,
        followers: user.followers,
        following: user.following,
      },
      repos: featuredRepos.length > 0 ? featuredRepos : FALLBACK_SNAPSHOT.repos,
      languages:
        languages.length > 0 ? languages : FALLBACK_SNAPSHOT.languages,
      fetchedAt: new Date().toISOString().slice(0, 10),
    };
  } catch {
    return FALLBACK_SNAPSHOT;
  }
}
