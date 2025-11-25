import type { GitHubRepository } from '@/types/GithubProps/GitHubRepository';

export type GitHubSearchResponse = {
  total_count: number;
  incomplete_results: boolean;
  items: GitHubRepository[];
};
