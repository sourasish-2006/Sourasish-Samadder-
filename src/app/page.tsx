import { fetchGitHubSnapshot } from "@/lib/github";
import { PortfolioShell } from "@/components/PortfolioShell";

export const revalidate = 3600;

export default async function Home() {
  const githubData = await fetchGitHubSnapshot();
  return <PortfolioShell githubData={githubData} />;
}
