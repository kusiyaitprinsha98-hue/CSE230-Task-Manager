import React from 'react';

export default function NoteTable({ tasks, onToggleComplete, onDeleteTask }) {
  return (
    <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
      <thead>
        <tr style={{ backgroundColor: '#f2f2f2' }}>
          <th>Title</th>
          <th>Description</th>
          <th>Due Date</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.length === 0 ? (
          <tr>
            <td colSpan="5" style={{ textAlign: 'center' }}>No tasks available.</td>
          </tr>
        ) : (
          tasks.map((task) => (
            <tr key={task._id} style={{ textDecoration: task.isCompleted ? 'line-through' : 'none' }}>
              <td>{task.title}</td>
              <td>{task.description || '-'}</td>
              <td>{new Date(task.dueDate).toLocaleDateString()}</td>
              <td>{task.isCompleted ? 'Completed' : 'Pending'}</td>
              <td>
                <button 
                  onClick={() => onToggleComplete(task._id, !task.isCompleted)}
                  style={{ marginRight: '8px', cursor: 'pointer' }}
                >
                  {task.isCompleted ? 'Mark Pending' : 'Mark Complete'}
                </button>
                <button 
                  onClick={() => onDeleteTask(task._id)}
                  style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}