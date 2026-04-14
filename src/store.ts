import { useState, useCallback } from 'react';
import type { TaskMap, TaskStatus } from './types';

const INITIAL: TaskMap = {};

function useHistory(initial: TaskMap) {
  const [history, setHistory] = useState<TaskMap[]>([initial]);
  const [index, setIndex] = useState(0);

  const current = history[index];

  const push = useCallback((next: TaskMap) => {
    setHistory(h => {
      const trimmed = h.slice(0, index + 1);
      return [...trimmed, next];
    });
    setIndex(i => i + 1);
  }, [index]);

  const travel = useCallback((targetIndex: number) => {
    setIndex(targetIndex);
  }, []);

  return { current, history, index, push, travel };
}

export function useTaskStore() {
  const { current: tasks, history, index, push, travel } = useHistory(INITIAL);

  const addTask = useCallback((title: string, parentId: string | null) => {
    const id = crypto.randomUUID();
    push({
      ...tasks,
      [id]: { id, title, status: 'todo', parentId, createdAt: Date.now() },
    });
  }, [tasks, push]);

  const updateStatus = useCallback((id: string, status: TaskStatus) => {
    push({ ...tasks, [id]: { ...tasks[id], status } });
  }, [tasks, push]);

  const deleteTask = useCallback((id: string) => {
    const next = { ...tasks };
    // detach children instead of deleting them
    Object.values(next).forEach(t => {
      if (t.parentId === id) next[t.id] = { ...t, parentId: null };
    });
    delete next[id];
    push(next);
  }, [tasks, push]);

  // When travelling back in time, children whose parent no longer exists get detached
  const safeTravel = useCallback((targetIndex: number) => {
    travel(targetIndex);
  }, [travel]);

  const undo = useCallback(() => {
    if (index > 0) travel(index - 1);
  }, [index, travel]);

  const redo = useCallback(() => {
    if (index < history.length - 1) travel(index + 1);
  }, [index, history.length, travel]);

  // Reconcile: any task whose parentId points to a non-existent task is detached
  const reconciledTasks = Object.fromEntries(
    Object.values(tasks).map(t => [
      t.id,
      t.parentId && !tasks[t.parentId] ? { ...t, parentId: null } : t,
    ])
  );

  return {
    tasks: reconciledTasks,
    history,
    historyIndex: index,
    addTask,
    updateStatus,
    deleteTask,
    undo,
    redo,
    travel: safeTravel,
  };
}
