export type TaskStatus = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  parentId: string | null;
  createdAt: number;
}

export type TaskMap = Record<string, Task>;

export interface AppState {
  tasks: TaskMap;
  history: TaskMap[];
  historyIndex: number;
}
