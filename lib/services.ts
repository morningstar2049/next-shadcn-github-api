import { BASE_URL } from "./constants";
import { IGitHubRepo, IGitHubUsersResponse } from "./types";

export async function getUsersByUsernameService(
  username: string,
  size = 15
): Promise<IGitHubUsersResponse> {
  const response = await fetch(
    `${BASE_URL}/search/users?q=${username}&per_page=${size}`
  );
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await response.json();
  return data || [];
}

export async function getUserReposService(
  username: string
): Promise<IGitHubRepo[]> {
  const response = await fetch(`${BASE_URL}/users/${username}/repos`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await response.json();
  return data || [];
}

export async function getRepoDetailsService(
  username: string,
  repoName: string
): Promise<IGitHubRepo> {
  const response = await fetch(`${BASE_URL}/repos/${username}/${repoName}`, {
    next: { revalidate: 3600 }, // Revalidate every hour
  });
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await response.json();
  return data || {};
}
