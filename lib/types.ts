export interface IGitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name?: string;
  company?: string;
  blog?: string;
  location?: string;
  email?: string;
  bio?: string;
  public_repos: number;
  followers: number;
  following: number;
}

export interface IGitHubUsersResponse {
  items: IGitHubUser[];
  total_count: number;
}

// GitHub Repository type
export interface IGitHubRepo {
  id: number;
  name: string;
  full_name: string;
  owner: IGitHubUser;
  html_url: string;
  description?: string;
  fork: boolean;
  stargazers_count: number;
  watchers_count: number;
  forks_count: number;
  open_issues_count: number;
  language: string | null;
  parent?: IGitHubRepo; // For forked repositories
}
