function TaskList({ tasks, onToggleComplete, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h3>No tasks yet</h3>
        <p>Add your first task to get started!</p>
      </div>
    );
  }

  const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task._id} className={`task-item ${task.completed ? 'completed' : ''}`}>
          <input
            type="checkbox"
            className="task-checkbox"
            checked={task.completed}
            onChange={() => onToggleComplete(task)}
          />
          <div className={`task-content ${task.completed ? 'completed' : ''}`}>
            <h3>{task.title}</h3>
            {task.description && <p>{task.description}</p>}
            <div className="task-meta">
              <span className={`task-priority ${task.priority}`}>
                {task.priority}
              </span>
              {task.dueDate && (
                <span className="task-date">Due: {formatDate(task.dueDate)}</span>
              )}
            </div>
          </div>
          <div className="task-actions">
            <button
              className="btn-icon btn-delete"
              onClick={() => onDeleteTask(task._id)}
              title="Delete task"
            >
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
