import { Suspense } from "react";
import { getTodos } from "./actions";
import AddTodoForm from "@/components/AddTodoForm";
import TodoItem from "@/components/TodoItem";
import FilterBar from "@/components/FilterBar";

type Filter = "all" | "active" | "completed";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;
  const todos = await getTodos();

  const activeFilter = (filter as Filter) ?? "all";

  const filtered = todos.filter((t) => {
    if (activeFilter === "active") return !t.completed;
    if (activeFilter === "completed") return t.completed;
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="mx-auto max-w-lg space-y-6">
        <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-white">
          TODO 리스트
        </h1>

        <div className="rounded-2xl bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 p-6 space-y-5">
          <AddTodoForm />

          <Suspense>
            <FilterBar total={todos.length} completedCount={completedCount} />
          </Suspense>

          {filtered.length === 0 ? (
            <p className="text-center text-sm text-gray-400 dark:text-gray-500 py-8">
              {activeFilter === "all"
                ? "할 일을 추가해 보세요."
                : activeFilter === "active"
                ? "진행 중인 항목이 없습니다."
                : "완료된 항목이 없습니다."}
            </p>
          ) : (
            <ul className="space-y-2">
              {filtered.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}
