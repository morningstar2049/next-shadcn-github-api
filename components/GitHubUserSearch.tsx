"use client";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import debounce from "@/lib/debounce";
import { useState, useEffect, Fragment, Dispatch, SetStateAction } from "react";
import { Skeleton } from "./ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { getUsersByUsernameService } from "@/lib/services";
import { IGitHubUser } from "@/lib/types";

export function GithubUserSearch({
  setUsername,
}: {
  setUsername: Dispatch<SetStateAction<string>>;
}) {
  const [query, setQuery] = useState("");

  const [results, setResults] = useState<IGitHubUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [noUsersFound, setNoUsersFound] = useState(false);

  const fetchUsers = async (searchQuery: string) => {
    if (!searchQuery) {
      setResults([]);
      setLoading(false);
      return;
    }
    setResults([]);
    setLoading(true);
    try {
      const data = await getUsersByUsernameService(searchQuery);
      setResults(data.items || []);
      setNoUsersFound(data.total_count === 0);
    } catch {
      alert("API rate limit exceeded. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const debouncedFetch = debounce(fetchUsers);
    debouncedFetch(query);
    return () => {
      debouncedFetch.clear();
    };
  }, [query]);

  return (
    <Command className="rounded-lg border shadow-md" shouldFilter={false}>
      <CommandInput
        placeholder="Type a GitHub username to search..."
        value={query}
        onValueChange={setQuery}
      />
      <CommandList className="shadow-lg rounded-sm">
        {loading && (
          <>
            {Array.from({ length: 4 }).map((_, idx) => (
              <Fragment key={idx}>
                <div className="p-4">
                  <Skeleton className="h-4" />
                </div>
              </Fragment>
            ))}
          </>
        )}
        {results.length && !loading ? (
          <CommandGroup heading="GitHub Username Suggestions">
            {results.map((user) => (
              <CommandItem
                key={user.id}
                value={user.login}
                onSelect={() => {
                  setUsername(user.login);
                  setResults([]);
                }}
              >
                <Avatar className="h-6 w-6">
                  <AvatarImage src={user.avatar_url} />
                  <AvatarFallback>{user.login.charAt(0)}</AvatarFallback>
                </Avatar>
                {user.login}
              </CommandItem>
            ))}
          </CommandGroup>
        ) : null}
        {query && !loading && noUsersFound && (
          <CommandEmpty>No users found for {query}</CommandEmpty>
        )}
      </CommandList>
    </Command>
  );
}
