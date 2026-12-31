import GitHubStatsClient from "@/components/GitHubStatsClient";

async function getGitHubData() {
  try {
    const userRes = await fetch("https://api.github.com/users/arjith8", {
      next: { revalidate: 3600 }
    });
    const reposRes = await fetch("https://api.github.com/users/arjith8/repos?per_page=100&sort=updated", {
      next: { revalidate: 3600 }
    });

    if (!userRes.ok || !reposRes.ok) {
      return null;
    }

    const userData = await userRes.json();
    const reposData: { name: string; html_url: string; fork: boolean; stargazers_count: number }[] = await reposRes.json();

    const stars = reposData.reduce((acc: number, repo) => acc + repo.stargazers_count, 0);
    // Take top 4 recently updated repos that are not forks
    const recentRepos = reposData.filter(r => !r.fork).slice(0, 4);

    return {
      repos: userData.public_repos,
      followers: userData.followers,
      stars,
      recentRepos
    };
  } catch {
    return null;
  }
}

export default async function GitHubStats() {
  const data = await getGitHubData();

  if (!data) {
    // Fallback if API fails or rate limits
    return <GitHubStatsClient repos={42} stars={128} followers={24} pinnedRepos={[{name: "Portfolio", html_url: "https://github.com/arjith8/portfolio"}]} />;
  }

  return (
    <GitHubStatsClient 
      repos={data.repos} 
      stars={data.stars} 
      followers={data.followers} 
      pinnedRepos={data.recentRepos} 
    />
  );
}
