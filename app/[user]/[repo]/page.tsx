import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { getRepoDetailsService } from "@/lib/services";
import { ChevronLeftIcon } from "lucide-react";
import Link from "next/link";

export default async function RepoPage({
  params,
}: {
  params: Promise<{ user: string; repo: string }>;
}) {
  const { user, repo } = await params;

  const data = await getRepoDetailsService(user, repo);

  return (
    <main className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="mb-6">
        <Link href="/">
          <Button
            variant="outline"
            className="flex items-center gap-2 cursor-pointer"
          >
            <ChevronLeftIcon className="w-4 h-4" />
            Back
          </Button>
        </Link>
      </div>
      <Card className="rounded-lg shadow-md p-6 bg-card">
        <CardHeader className="flex flex-col sm:flex-row items-center gap-4 mb-6 p-0">
          <Avatar className="w-16 h-16">
            <AvatarImage src={data.owner.avatar_url} alt={data.owner.login} />
            <AvatarFallback>
              {data.owner.login.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 text-center sm:text-left">
            <CardTitle className="text-2xl font-bold">{data.name}</CardTitle>
            <CardDescription className="text-muted-foreground text-sm">
              by{" "}
              <a
                href={data.owner.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-primary"
              >
                {data.owner.login}
              </a>
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <CardDescription className="mb-4 text-base">
            {data.description ?? "No description provided."}
          </CardDescription>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <span className="block text-xs text-muted-foreground">
                Stars ⭐
              </span>
              <span className="font-semibold">{data.stargazers_count}</span>
            </div>
            <div>
              <span className="block text-xs text-muted-foreground">Forks</span>
              <span className="font-semibold">{data.forks_count}</span>
            </div>
            <div>
              <span className="block text-xs text-muted-foreground">
                Language
              </span>
              <span className="font-semibold">
                {data.language ?? data.parent?.language ?? "N/A"}
              </span>
            </div>
            <div>
              <span className="block text-xs text-muted-foreground">
                Open Issues
              </span>
              <span className="font-semibold">{data.open_issues_count}</span>
            </div>
          </div>
          <Button asChild variant="secondary" className="w-full mt-2">
            <a href={data.html_url} target="_blank" rel="noopener noreferrer">
              View on GitHub
            </a>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
