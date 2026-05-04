import { useState, useEffect } from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import { CheckCircle2 } from 'lucide-react';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('todo-tasks');
    if (savedTasks) {
      try {
        return JSON.parse(savedTasks);
      } catch (e) {
        return [];
      }
    }
    return [];
  });
  
  const [filter, setFilter] = useState('All'); // All, Active, Completed

  useEffect(() => {
    localStorage.setItem('todo-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Active') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  const stats = {
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length
  };

  return (
    <div className="app-container">
      <div className="glass-panel main-panel animate-fade-in">
        <header className="app-header">
          <div className="header-title">
            <CheckCircle2 size={32} className="title-icon" />
            <h1>TaskFlow</h1>
          </div>
          <p className="header-subtitle">Stay focused, organized, and productive.</p>
        </header>

        <TodoInput onAdd={addTask} />
        
        {tasks.length > 0 && (
          <FilterBar 
            currentFilter={filter} 
            setFilter={setFilter} 
            stats={stats}
            onClearCompleted={clearCompleted}
          />
        )}

        <TodoList 
          tasks={filteredTasks} 
          onToggle={toggleTask} 
          onDelete={deleteTask}
          onEdit={editTask}
        />
        
        {tasks.length === 0 && (
          <div className="empty-state animate-slide-down">
            <p>No tasks yet. Add a task above to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
