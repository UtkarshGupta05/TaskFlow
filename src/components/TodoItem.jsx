import { useState, useRef, useEffect } from 'react';
import { Trash2, Edit2, Check, X } from 'lucide-react';

export default function TodoItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
    }
  }, [isEditing]);

  const handleSubmitEdit = () => {
    if (editText.trim().length > 0) {
      onEdit(task.id, editText.trim());
      setIsEditing(false);
    } else {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmitEdit();
    } else if (e.key === 'Escape') {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <div className={`todo-item animate-slide-down ${task.completed ? 'completed' : ''}`}>
      <div className="checkbox-wrapper">
        <input 
          type="checkbox" 
          checked={task.completed} 
          onChange={() => onToggle(task.id)}
          className="custom-checkbox"
          id={`checkbox-${task.id}`}
        />
        <label htmlFor={`checkbox-${task.id}`} className="checkbox-label"></label>
      </div>

      <div className="task-content">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSubmitEdit}
            onKeyDown={handleKeyDown}
            className="edit-input"
          />
        ) : (
          <span className="task-text" onDoubleClick={() => setIsEditing(true)}>
            {task.text}
          </span>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="action-btn success" onClick={handleSubmitEdit} title="Save">
              <Check size={16} />
            </button>
            <button className="action-btn danger" onClick={() => { setIsEditing(false); setEditText(task.text); }} title="Cancel">
              <X size={16} />
            </button>
          </>
        ) : (
          <>
            <button className="action-btn" onClick={() => setIsEditing(true)} title="Edit">
              <Edit2 size={16} />
            </button>
            <button className="action-btn danger" onClick={() => onDelete(task.id)} title="Delete">
              <Trash2 size={16} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
