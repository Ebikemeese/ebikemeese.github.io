import React, { useEffect, useState } from "react";
import { styles } from "@/styles";
import {
  FaGithub,
  FaStar,
  FaCodeBranch,
  FaUsers,
  FaFolderOpen,
  FaExternalLinkAlt,
  FaBookOpen,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  html_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  location: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
}

const GithubStats: React.FC = () => {
  const { isDark } = useTheme();
  const [userData, setUserData] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (imgKey: string) => {
    setFailedImages((prev) => ({ ...prev, [imgKey]: true }));
  };

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setLoading(true);
        const userRes = await fetch("https://api.github.com/users/Ebikemeese");
        if (!userRes.ok) throw new Error("Failed to fetch GitHub profile");
        const userJson: GitHubUser = await userRes.json();
        setUserData(userJson);

        const reposRes = await fetch(
          "https://api.github.com/users/Ebikemeese/repos?sort=updated&per_page=6"
        );
        if (reposRes.ok) {
          const reposJson: GitHubRepo[] = await reposRes.json();
          setRepos(reposJson);
        }
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Failed to load live GitHub data";
        console.error("Error fetching GitHub stats:", err);
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  const statsTheme = isDark ? "tokyonight" : "default";
  const graphTheme = isDark ? "react-dark" : "minimal";

  return (
    <section
      id="github-stats"
      className="relative px-4 sm:px-6 py-20 sm:py-24 border-t border-slate-200/70 dark:border-purple-400/10 overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto space-y-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <p className={styles.sectionSubText}>Live Open Source Activity</p>
          <h2 className={`${styles.sectionHeadText} mt-2`}>
            GitHub Stats &amp; Insights.
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto px-2">
            Real-time GitHub metrics dynamically fetched from my public GitHub
            profile.
          </p>
        </motion.div>

        {/* User Profile & Quick Counters */}
        {loading ? (
          <div className="flex justify-center items-center p-10 glass-panel rounded-3xl animate-pulse">
            <div className="text-indigo-600 dark:text-cyan-400 font-mono font-semibold text-sm sm:text-base">
              Fetching live GitHub profile...
            </div>
          </div>
        ) : userData ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center glass-panel p-5 sm:p-7 lg:p-8 rounded-3xl w-full overflow-hidden">
            {/* Left Profile Details */}
            <div className="lg:col-span-5 flex flex-col items-center text-center border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-purple-400/15 pb-6 lg:pb-0 lg:pr-6 gap-4">
              {!failedImages["avatar"] ? (
                <img
                  src={userData.avatar_url}
                  alt={userData.name || userData.login}
                  className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full border-2 border-indigo-500 dark:border-cyan-400 shadow-xl object-cover shrink-0"
                  onError={() => handleImageError("avatar")}
                />
              ) : (
                <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full border-2 border-indigo-500 dark:border-cyan-400 bg-indigo-500/10 dark:bg-purple-500/20 flex items-center justify-center text-indigo-600 dark:text-cyan-400 text-3xl sm:text-4xl shadow-xl shrink-0">
                  <FaGithub />
                </div>
              )}

              <div className="flex flex-col items-center w-full min-w-0">
                <h3 className="font-display text-slate-900 dark:text-white text-xl sm:text-2xl font-bold truncate max-w-full">
                  {userData.name || userData.login}
                </h3>
                <a
                  href={userData.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="pointer"
                  className="inline-flex items-center gap-1.5 text-indigo-600 dark:text-cyan-400 text-sm hover:underline mt-1 font-mono font-semibold break-all"
                >
                  @{userData.login}
                  <FaExternalLinkAlt className="text-xs shrink-0" />
                </a>
                <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed max-w-md break-words">
                  {userData.bio || "Mathematician & Full-Stack Software Developer"}
                </p>

                <a
                  href={userData.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="pointer"
                  className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:from-indigo-500 hover:via-violet-500 hover:to-cyan-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all w-full sm:w-auto"
                >
                  <FaGithub className="text-base" /> Visit GitHub Profile
                </a>
              </div>
            </div>

            {/* Right Metric Stat Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-2xl p-4 sm:p-5 bg-slate-100/80 dark:bg-[#070b18]/75 border border-slate-200/80 dark:border-white/10 flex flex-col justify-between">
                <div className="text-indigo-600 dark:text-purple-400 text-2xl">
                  <FaFolderOpen />
                </div>
                <div className="mt-4">
                  <div className="font-mono text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">
                    {userData.public_repos}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1">
                    Public Repositories
                  </div>
                </div>
              </div>

              <div className="rounded-2xl p-4 sm:p-5 bg-slate-100/80 dark:bg-[#070b18]/75 border border-slate-200/80 dark:border-white/10 flex flex-col justify-between">
                <div className="text-cyan-600 dark:text-cyan-400 text-2xl">
                  <FaUsers />
                </div>
                <div className="mt-4">
                  <div className="font-mono text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">
                    {userData.followers}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1">
                    Followers
                  </div>
                </div>
              </div>

              <div className="rounded-2xl p-4 sm:p-5 bg-slate-100/80 dark:bg-[#070b18]/75 border border-slate-200/80 dark:border-white/10 flex flex-col justify-between col-span-1 xs:col-span-2 sm:col-span-1">
                <div className="text-amber-500 text-2xl">
                  <FaStar />
                </div>
                <div className="mt-4">
                  <div className="font-mono text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">
                    {repos.reduce(
                      (acc, repo) => acc + repo.stargazers_count,
                      0
                    )}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1">
                    Recent Stars
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : error ? (
          <div className="text-center text-rose-600 dark:text-rose-400 text-sm p-5 glass-panel rounded-2xl">
            {error}
          </div>
        ) : null}

        {/* GitHub Stats Cards */}
        {(!failedImages["readme-stats"] || !failedImages["streak-stats"]) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {!failedImages["readme-stats"] && (
              <div className="glass-panel p-4 sm:p-6 rounded-3xl flex flex-col items-center justify-center overflow-hidden">
                <h4 className="font-mono text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider font-semibold mb-4 text-center">
                  GitHub Readme Stats
                </h4>
                <img
                  src={`https://github-readme-stats.vercel.app/api?username=Ebikemeese&theme=${statsTheme}&hide_border=true&include_all_commits=true`}
                  alt="Ebikeme's GitHub Stats"
                  className="w-full max-w-full h-auto object-contain rounded-xl"
                  loading="lazy"
                  onError={() => handleImageError("readme-stats")}
                />
              </div>
            )}

            {!failedImages["streak-stats"] && (
              <div className="glass-panel p-4 sm:p-6 rounded-3xl flex flex-col items-center justify-center overflow-hidden">
                <h4 className="font-mono text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider font-semibold mb-4 text-center">
                  GitHub Streak Stats
                </h4>
                <img
                  src={`https://github-readme-streak-stats.herokuapp.com/?user=Ebikemeese&theme=${statsTheme}&hide_border=true`}
                  alt="Ebikeme's GitHub Streak"
                  className="w-full max-w-full h-auto object-contain rounded-xl"
                  loading="lazy"
                  onError={() => handleImageError("streak-stats")}
                />
              </div>
            )}
          </div>
        )}

        {/* Top Languages & Activity Graph */}
        {(!failedImages["top-langs"] || !failedImages["activity-graph"]) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {!failedImages["top-langs"] && (
              <div
                className={`glass-panel p-4 sm:p-6 rounded-3xl flex flex-col items-center justify-center overflow-hidden ${
                  failedImages["activity-graph"]
                    ? "lg:col-span-12"
                    : "lg:col-span-5"
                }`}
              >
                <h4 className="font-mono text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider font-semibold mb-4 text-center">
                  Most Used Languages
                </h4>
                <img
                  src={`https://github-readme-stats.vercel.app/api/top-langs/?username=Ebikemeese&theme=${statsTheme}&hide_border=true&layout=compact`}
                  alt="Top Languages"
                  className="w-full max-w-full h-auto object-contain rounded-xl"
                  loading="lazy"
                  onError={() => handleImageError("top-langs")}
                />
              </div>
            )}

            {!failedImages["activity-graph"] && (
              <div
                className={`glass-panel p-4 sm:p-6 rounded-3xl flex flex-col items-center justify-center overflow-hidden ${
                  failedImages["top-langs"] ? "lg:col-span-12" : "lg:col-span-7"
                }`}
              >
                <h4 className="font-mono text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider font-semibold mb-4 text-center">
                  GitHub Contribution Graph
                </h4>
                <img
                  src={`https://github-readme-activity-graph.vercel.app/graph?username=Ebikemeese&theme=${graphTheme}&hide_border=true`}
                  alt="Activity Graph"
                  className="w-full max-w-full h-auto object-contain rounded-xl"
                  loading="lazy"
                  onError={() => handleImageError("activity-graph")}
                />
              </div>
            )}
          </div>
        )}

        {/* Dynamically Pushed Repositories */}
        {repos.length > 0 && (
          <div className="pt-4">
            <div className="flex items-center gap-2.5 mb-6">
              <FaBookOpen className="text-indigo-600 dark:text-cyan-400 text-lg" />
              <h3 className="font-display text-slate-900 dark:text-white text-lg sm:text-xl font-bold">
                Recently Updated Repositories (Live API)
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {repos.map((repo) => (
                <motion.div
                  key={repo.id}
                  whileHover={{ y: -4 }}
                  className="glass-panel p-5 rounded-2xl flex flex-col justify-between hover:border-indigo-500/40 dark:hover:border-cyan-400/40 transition-all"
                >
                  <div>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="pointer"
                      className="text-indigo-600 dark:text-cyan-400 font-display font-bold text-base hover:underline inline-flex items-center gap-1.5"
                    >
                      {repo.name} <FaExternalLinkAlt className="text-xs" />
                    </a>
                    <p className="text-slate-600 dark:text-slate-300 text-xs mt-2 line-clamp-2 leading-relaxed">
                      {repo.description || "No description provided."}
                    </p>
                  </div>

                  <div className="mt-5 flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/80 dark:border-white/10 pt-3">
                    {repo.language ? (
                      <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 dark:bg-purple-500/15 text-indigo-700 dark:text-purple-300 font-mono font-medium">
                        {repo.language}
                      </span>
                    ) : (
                      <span />
                    )}
                    <div className="flex items-center gap-3 font-mono">
                      <span className="flex items-center gap-1">
                        <FaStar className="text-amber-500 text-xs" />{" "}
                        {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaCodeBranch className="text-cyan-600 dark:text-cyan-400 text-xs" />{" "}
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GithubStats;
