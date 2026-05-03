"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { clearCompleted } from "@/app/actions";

type Filter = "all" | "active" | "completed";

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "active", label: "진행 중" },
  { value: "completed", label: "완료" },
];

export default function FilterBar({
  total,
  completedCount,
}: {
  total: number;
  completedCount: number;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const current = (searchParams.get("filter") as Filter) ?? "all";

  function setFilter(f: Filter) {
    const params = new URLSearchParams(searchParams.toString());
    if (f === "all") params.delete("filter");
    else params.set("filter", f);
    router.push(`/?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-xs text-gray-500 dark:text-gray-400">
        전체 {total}개 · 완료 {completedCount}개
      </p>
      <div className="flex gap-1">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              current === f.value
                ? "bg-blue-600 text-white"
                : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <form action={clearCompleted}>
          <button
            type="submit"
            className="text-xs text-red-500 hover:text-red-700 transition-colors"
          >
            완료 항목 삭제
          </button>
        </form>
      )}
    </div>
  );
}
