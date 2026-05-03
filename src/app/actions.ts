"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import type { Todo, Priority } from "@/types/todo";

const COOKIE_KEY = "todos";

async function readTodos(): Promise<Todo[]> {
  const store = await cookies();
  const raw = store.get(COOKIE_KEY)?.value;
  if (!raw) return [];
  try {
    return JSON.parse(decodeURIComponent(raw)) as Todo[];
  } catch {
    return [];
  }
}

async function writeTodos(todos: Todo[]) {
  const store = await cookies();
  store.set(COOKIE_KEY, encodeURIComponent(JSON.stringify(todos)), {
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function getTodos(): Promise<Todo[]> {
  return readTodos();
}

export async function addTodo(text: string, priority: Priority): Promise<void> {
  const todos = await readTodos();
  const next: Todo = {
    id: crypto.randomUUID(),
    text: text.trim(),
    completed: false,
    priority,
    createdAt: Date.now(),
  };
  await writeTodos([next, ...todos]);
  revalidatePath("/");
}

export async function toggleTodo(id: string): Promise<void> {
  const todos = await readTodos();
  await writeTodos(
    todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
  );
  revalidatePath("/");
}

export async function deleteTodo(id: string): Promise<void> {
  const todos = await readTodos();
  await writeTodos(todos.filter((t) => t.id !== id));
  revalidatePath("/");
}

export async function clearCompleted(): Promise<void> {
  const todos = await readTodos();
  await writeTodos(todos.filter((t) => !t.completed));
  revalidatePath("/");
}
