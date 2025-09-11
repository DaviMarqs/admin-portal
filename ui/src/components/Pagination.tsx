import clsx from "clsx";
import { Button } from "./ui/button";

interface PaginationProps {
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  page,
  limit,
  total,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / limit));

  const windowSize = 5;
  const pages: number[] = [];
  const start = Math.max(
    1,
    Math.min(page - Math.floor(windowSize / 2), totalPages - windowSize + 1)
  );
  const end = Math.min(totalPages, start + windowSize - 1);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <nav
      className="flex items-center justify-center mt-4"
      aria-label="Pagination"
    >
      <Button
        className="mx-1 px-2 py-1 text-sm border rounded-md disabled:opacity-50"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        Anterior
      </Button>
      {pages.map((p) => (
        <Button
          key={p}
          className={clsx(
            "mx-1 px-3 py-1 text-sm border rounded-md",
            p === page
              ? "bg-primary text-white border-primary"
              : "border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
          )}
          onClick={() => onPageChange(p)}
        >
          {p}
        </Button>
      ))}
      <Button
        className="mx-1 px-2 py-1 text-sm border rounded-md disabled:opacity-50"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Próximo
      </Button>
    </nav>
  );
}
