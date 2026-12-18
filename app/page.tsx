import PortfolioView, { Repo } from "@/components/PortfolioView";

async function getGithubRepos(): Promise<Repo[]> {
  try {
    const res = await fetch(
      "https://api.github.com/users/Uhuru4925/repos?sort=updated&per_page=8",
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const data: Repo[] = await res.json();
    return data.filter((r) => r.name.toLowerCase() !== "uhuru4925").slice(0, 6);
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const repos = await getGithubRepos();
  return <PortfolioView repos={repos} />;
}