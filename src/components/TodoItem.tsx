"use client";

import { useState } from "react";
import { toggleTodo, deleteTodo } from "@/app/actions";
import type { Todo } from "@/types/todo";

const priorityLabel: Record<Todo["priority"], string> = {
  low: "낮음",
  medium: "보통",
  high: "높음",
};

const priorityColor: Record<Todo["priority"], string> = {
  low: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
  high: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
};

export default function TodoItem({ todo }: { todo: Todo }) {
  const [pending, setPending] = useState(false);

  async function handleToggle() {
    setPending(true);
    await toggleTodo(todo.id);
    setPending(false);
  }

  async function handleDelete() {
    setPending(true);
    await deleteTodo(todo.id);
  }

  return (
    <li
      className={`flex items-center gap-3 rounded-lg border px-4 py-3 transition-opacity ${
        pending ? "opacity-50" : ""
      } border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        disabled={pending}
        className="h-4 w-4 accent-blue-600 cursor-pointer"
      />
      <span
        className={`flex-1 text-sm ${
          todo.completed
            ? "line-through text-gray-400 dark:text-gray-500"
            : "text-gray-800 dark:text-gray-100"
        }`}
      >
        {todo.text}
      </span>
      <span
        className={`rounded-full px-2 py-0.5 text-xs font-medium ${priorityColor[todo.priority]}`}
      >
        {priorityLabel[todo.priority]}
      </span>
      <button
        onClick={handleDelete}
        disabled={pending}
        aria-label="삭제"
        className="text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50 text-lg leading-none"
      >
        ×
      </button>
    </li>
  );
}
