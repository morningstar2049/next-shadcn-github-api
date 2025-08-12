"use client";
import { useState, useEffect, useCallback } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { Skeleton } from "./ui/skeleton";
import { getUserReposService } from "@/lib/services";
import { IGitHubRepo } from "@/lib/types";

function GitHubUserRepos({ username }: { username: string }) {
  const [repos, setRepos] = useState<IGitHubRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRepos = useCallback(async () => {
    if (!username) return;
    setLoading(true);
    setError("");
    try {
      const data = await getUserReposService(username);
      setRepos(data);
    } catch {
      setError("Failed to fetch repositories. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  if (loading)
    return (
      <div className="flex flex-col sm:flex-row max-sm:items-stretch items-center flex-wrap gap-4 justify-evenly">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div key={idx} className="mt-10 flex flex-col space-y-3">
            <Skeleton className="h-[125px] w-80 rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-80" />
              <Skeleton className="h-4 w-80" />
            </div>
          </div>
        ))}
      </div>
    );
  if (error) return <div>{error}</div>;

  return (
    <div className="mt-4">
      {username && repos.length ? (
        <h2 className="text-lg font-semibold mb-10">
          <span className="font-normal">Repositories for</span> {username}
        </h2>
      ) : null}
      <div className="flex md:flex-row items-center flex-col flex-wrap gap-4 justify-evenly">
        {repos.map((repo) => (
          <Link key={repo.id} href={`/${username}/${repo.name}`}>
            <Card className="w-80 h-auto sm:h-56 shadow-md cursor-pointer flex flex-col justify-between overflow-auto">
              <CardHeader>
                <CardTitle>{repo.name}</CardTitle>
                <CardDescription>
                  {repo.description || "No description provided"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  Stars ⭐ :{" "}
                  <span className="font-bold">{repo.stargazers_count}</span>
                </p>
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    window.open(repo.html_url, "_blank");
                  }}
                  className="hover:underline overflow-hidden text-ellipsis whitespace-nowrap"
                >
                  {repo.html_url}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
        {username && repos.length === 0 && (
          <p className="mt-4 text-center text-red-800">
            <strong>{username}</strong> does not have any repositories
          </p>
        )}
      </div>
    </div>
  );
}

export default GitHubUserRepos;
