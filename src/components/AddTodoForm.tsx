"use client";

import { useRef, useState } from "react";
import { addTodo } from "@/app/actions";
import type { Priority } from "@/types/todo";

export default function AddTodoForm() {
  const ref = useRef<HTMLInputElement>(null);
  const [priority, setPriority] = useState<Priority>("medium");
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = ref.current?.value.trim();
    if (!text) return;
    setPending(true);
    await addTodo(text, priority);
    if (ref.current) ref.current.value = "";
    setPending(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        ref={ref}
        type="text"
        placeholder="할 일을 입력하세요"
        required
        className="flex-1 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
        className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="low">낮음</option>
        <option value="medium">보통</option>
        <option value="high">높음</option>
      </select>
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 px-4 py-2 text-sm font-medium text-white transition-colors"
      >
        {pending ? "추가 중…" : "추가"}
      </button>
    </form>
  );
}
