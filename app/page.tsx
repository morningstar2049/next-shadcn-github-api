"use client";
import GitHubUserRepos from "@/components/GitHubUserRepos";
import { GithubUserSearch } from "@/components/GitHubUserSearch";
import { useState } from "react";

export default function Home() {
  const [username, setUsername] = useState("");

  return (
    <div className="font-sans min-h-screen p-8 sm:p-20">
      <GithubUserSearch setUsername={setUsername} />
      <GitHubUserRepos username={username} />
    </div>
  );
}
