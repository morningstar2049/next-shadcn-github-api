"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";

interface ErrorProps {
  error?: Error;
  reset?: () => void;
}

const RepoError: React.FC<ErrorProps> = ({ error, reset }) => {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center gap-3 text-center p-4">
      <h1 className="text-red-800">Repository Error</h1>
      <p>
        {error?.message ||
          "An unexpected error occurred while loading the repository."}
      </p>
      {reset && (
        <Button
          variant="default"
          onClick={reset}
          className="w-[100px] cursor-pointer"
        >
          Try Again
        </Button>
      )}
      <Button
        variant="outline"
        className="flex items-center gap-2 cursor-pointer w-[100px]"
        onClick={() => router.back()}
      >
        <ChevronLeftIcon className="w-4 h-4" />
        Back
      </Button>
    </div>
  );
};

export default RepoError;
