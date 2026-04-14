import { useState } from 'react';
import type { Task } from '../types';

interface Props {
  tasks: Record<string, Task>;
  onAdd: (title: string, parentId: string | null) => void;
}

export default function TaskForm({ tasks, onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [parentId, setParentId] = useState<string>('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim(), parentId || null);
    setTitle('');
    setParentId('');
  };

  const rootTasks = Object.values(tasks).filter(t => t.parentId === null);

  return (
    <form className="task-form" onSubmit={submit}>
      <input
        placeholder="Task title..."
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <select value={parentId} onChange={e => setParentId(e.target.value)}>
        <option value="">No parent</option>
        {rootTasks.map(t => (
          <option key={t.id} value={t.id}>{t.title}</option>
        ))}
      </select>
      <button type="submit">Add Task</button>
    </form>
  );
}
