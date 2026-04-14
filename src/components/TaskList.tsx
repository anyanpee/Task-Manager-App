import type { Task, TaskStatus } from '../types';

interface Props {
  tasks: Record<string, Task>;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
  parentId?: string | null;
  depth?: number;
}

const STATUS_OPTIONS: TaskStatus[] = ['todo', 'in-progress', 'done'];

export default function TaskList({ tasks, onStatusChange, onDelete, parentId = null, depth = 0 }: Props) {
  const items = Object.values(tasks)
    .filter(t => t.parentId === parentId)
    .sort((a, b) => a.createdAt - b.createdAt);

  if (!items.length) return null;

  return (
    <ul className="task-list" style={{ paddingLeft: depth ? 24 : 0 }}>
      {items.map(task => (
        <li key={task.id} className={`task-item status-${task.status}`}>
          <div className="task-row">
            <span className="task-title">{task.title}</span>
            <select
              value={task.status}
              onChange={e => onStatusChange(task.id, e.target.value as TaskStatus)}
            >
              {STATUS_OPTIONS.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <button className="delete-btn" onClick={() => onDelete(task.id)}>✕</button>
          </div>
          <TaskList
            tasks={tasks}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
            parentId={task.id}
            depth={depth + 1}
          />
        </li>
      ))}
    </ul>
  );
}
