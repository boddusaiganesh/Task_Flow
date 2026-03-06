import { Trash2, Edit3, Calendar, Flag, Clock } from 'lucide-react';

const priorityColors = {
  low: '#10b981',
  medium: '#f59e0b',
  high: '#ef4444',
};

const statusLabels = {
  pending: 'Pending',
  'in-progress': 'In Progress',
  completed: 'Completed',
};

const TaskCard = ({ task, onEdit, onDelete }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className={`task-card task-card--${task.status}`}>
      <div className="task-card-header">
        <h3 className="task-card-title">{task.title}</h3>
        <div className="task-card-actions">
          <button
            className="icon-btn icon-btn--edit"
            onClick={() => onEdit(task)}
            title="Edit task"
          >
            <Edit3 size={16} />
          </button>
          <button
            className="icon-btn icon-btn--delete"
            onClick={() => onDelete(task._id)}
            title="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {task.description && (
        <p className="task-card-description">{task.description}</p>
      )}

      <div className="task-card-meta">
        <span
          className="task-badge"
          style={{ backgroundColor: priorityColors[task.priority] + '20', color: priorityColors[task.priority] }}
        >
          <Flag size={12} />
          {task.priority}
        </span>
        <span className={`task-badge task-badge--status task-badge--${task.status}`}>
          <Clock size={12} />
          {statusLabels[task.status]}
        </span>
        {task.dueDate && (
          <span className="task-badge task-badge--date">
            <Calendar size={12} />
            {formatDate(task.dueDate)}
          </span>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
