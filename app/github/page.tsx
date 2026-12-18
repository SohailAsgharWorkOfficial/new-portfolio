import { Metadata } from 'next';
import Image from 'next/image';
import GitHubCalendar from 'react-github-calendar';
import { VscRepo, VscPerson, VscStarEmpty, VscRepoForked, VscLinkExternal, VscGithub } from 'react-icons/vsc';

import RepoCard from '@/components/RepoCard';
import { Repo, User } from '@/types';

import styles from '@/styles/GithubPage.module.css';

export const metadata: Metadata = {
  title: 'GitHub',
};

export const revalidate = 600;

async function getGithubData() {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'octocat';

  try {
    const userRes = await fetch(`https://api.github.com/users/${username}`, {
      next: { revalidate: 600 },
    });

    if (!userRes.ok) {
      console.error(`GitHub User API Error: ${userRes.status}`);
      return {
        user: {
          login: username,
          name: username,
          avatar_url: 'https://avatars.githubusercontent.com/u/583231?v=4',
          public_repos: 0,
          followers: 0,
          following: 0,
          bio: 'Developer',
        } as User,
        repos: [] as Repo[],
        username,
      };
    }

    const user: User = await userRes.json();

    const repoRes = await fetch(
      `https://api.github.com/users/${username}/repos?sort=pushed&per_page=6`,
      { next: { revalidate: 600 } }
    );

    const repos: Repo[] = repoRes.ok ? await repoRes.json() : [];

    return { user, repos, username };
  } catch (error) {
    console.error('Failed to fetch github data:', error);
    return {
      user: {
        login: username,
        name: username,
        avatar_url: 'https://avatars.githubusercontent.com/u/583231?v=4',
        public_repos: 0,
        followers: 0,
        following: 0,
        bio: '',
      } as User,
      repos: [] as Repo[],
      username,
    };
  }
}

export default async function GithubPage() {
  const { user, repos, username } = await getGithubData();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.profile}>
            <Image
              src={user.avatar_url}
              className={styles.avatar}
              alt={user.login || 'GitHub User'}
              width={80}
              height={80}
              priority
            />
          <div className={styles.profileInfo}>
  <h1 className={styles.name}>{user.login}</h1>
  <span className={styles.handle}>@{user.login}</span>
</div>
          </div>

          <a 
            href={`https://github.com/${user.login}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.profileLink}
          >
            <VscGithub size={18} />
            <span>View Profile</span>
            <VscLinkExternal size={14} />
          </a>
        </header>

        {/* Stats */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <VscRepo size={20} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{user.public_repos ?? 0}</span>
              <span className={styles.statLabel}>Repositories</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <VscPerson size={20} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{user.followers ?? 0}</span>
              <span className={styles.statLabel}>Followers</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <VscStarEmpty size={20} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>
                {repos?.reduce((acc, repo) => acc + (repo.stargazers_count || 0), 0) ?? 0}
              </span>
              <span className={styles.statLabel}>Total Stars</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <VscRepoForked size={20} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>
                {repos?.reduce((acc, repo) => acc + (repo.forks || 0), 0) ?? 0}
              </span>
              <span className={styles.statLabel}>Total Forks</span>
            </div>
          </div>
        </div>

        {/* Contribution Graph */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Contribution Activity</h2>
          <div className={styles.contributions}>
            <GitHubCalendar
              username={username}
              hideColorLegend
              hideMonthLabels
              colorScheme="dark"
              theme={{
                dark: ['#161B22', '#0e4429', '#006d32', '#26a641', '#39d353'],
                light: ['#161B22', '#0e4429', '#006d32', '#26a641', '#39d353'],
              }}
              style={{
                width: '100%',
              }}
            />
          </div>
        </section>

        {/* Repositories */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Popular Repositories</h2>
            <a 
              href={`https://github.com/${user.login}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.viewAll}
            >
              <span>View All</span>
              <VscLinkExternal size={14} />
            </a>
          </div>
          
          <div className={styles.reposGrid}>
            {repos && repos.length > 0 ? (
              repos.map((repo) => (
                <RepoCard key={repo.id} repo={repo} />
              ))
            ) : (
              <p>No repositories found.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}