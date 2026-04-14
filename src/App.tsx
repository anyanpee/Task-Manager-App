import { useTaskStore } from './store';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TimeTravelSlider from './components/TimeTravelSlider';
import './App.css';

export default function App() {
  const { tasks, history, historyIndex, addTask, updateStatus, deleteTask, undo, redo, travel } = useTaskStore();

  const taskCount = Object.keys(tasks).length;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <span className="task-count">{taskCount} task{taskCount !== 1 ? 's' : ''}</span>
      </header>

      <TimeTravelSlider
        history={history}
        historyIndex={historyIndex}
        onTravel={travel}
        onUndo={undo}
        onRedo={redo}
      />

      <TaskForm tasks={tasks} onAdd={addTask} />

      {taskCount === 0
        ? <p className="empty">No tasks yet. Add one above.</p>
        : <TaskList tasks={tasks} onStatusChange={updateStatus} onDelete={deleteTask} />
      }
    </div>
  );
}
