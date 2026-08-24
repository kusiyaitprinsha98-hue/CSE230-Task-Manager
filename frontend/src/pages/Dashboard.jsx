import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('Pending');
  const [showModal, setShowModal] = useState(false);

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }
    fetchTasks();
  }, [token, navigate]);

  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) {
        const fetched = Array.isArray(data) ? data : data.tasks || [];
        
        // Auto-assign sample statuses to older tasks if status is missing
        const statuses = ['Pending', 'In Progress', 'Completed'];
        const formatted = fetched.map((task, index) => ({
          ...task,
          status: task.status || statuses[index % 3]
        }));
        
        setTasks(formatted);
      }
    } catch (err) {
      console.error('Failed to fetch tasks', err);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim() || !dueDate) return;

    try {
      const response = await fetch('http://localhost:5000/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title, description, dueDate, status })
      });

      if (response.ok) {
        setTitle('');
        setDescription('');
        setDueDate('');
        setStatus('Pending');
        setShowModal(false);
        fetchTasks();
      }
    } catch (err) {
      console.error('Error adding task', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        setTasks(tasks.filter((task) => task._id !== id));
      }
    } catch (err) {
      console.error('Failed to delete task', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const total = tasks.length;
  const inProgress = tasks.filter(t => t.status === 'In Progress').length;
  const completed = tasks.filter(t => t.status === 'Completed').length;
  const pending = tasks.filter(t => t.status === 'Pending').length;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Inter, sans-serif', backgroundColor: '#f8fafc' }}>
      
      {/* Sidebar */}
      <div style={{ width: '240px', backgroundColor: '#fff', borderRight: '1px solid #e2e8f0', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#1e293b', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ backgroundColor: '#2563eb', color: '#fff', padding: '4px 8px', borderRadius: '6px' }}>✓</span> TaskFlow
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button style={{ textAlign: 'left', padding: '10px 14px', borderRadius: '8px', backgroundColor: '#eff6ff', color: '#2563eb', border: 'none', fontWeight: '600', cursor: 'pointer' }}>Dashboard</button>
            <button style={{ textAlign: 'left', padding: '10px 14px', borderRadius: '8px', backgroundColor: 'transparent', color: '#64748b', border: 'none', cursor: 'pointer' }}>My Tasks</button>
            <button style={{ textAlign: 'left', padding: '10px 14px', borderRadius: '8px', backgroundColor: 'transparent', color: '#64748b', border: 'none', cursor: 'pointer' }}>Completed</button>
          </nav>
        </div>
        <button onClick={handleLogout} style={{ padding: '10px', backgroundColor: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '32px 48px' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', margin: 0, color: '#0f172a' }}>Good morning!</h1>
            <p style={{ color: '#64748b', margin: '4px 0 0 0' }}>Here's what's happening with your tasks today.</p>
          </div>
          <button onClick={() => setShowModal(true)} style={{ backgroundColor: '#2563eb', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>
            + Add Task
          </button>
        </div>

        {/* Analytics Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '32px' }}>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ color: '#64748b', fontSize: '14px', fontWeight: '500' }}>Total Tasks</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', marginTop: '8px', color: '#0f172a' }}>{total}</div>
          </div>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ color: '#64748b', fontSize: '14px', fontWeight: '500' }}>In Progress</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', marginTop: '8px', color: '#2563eb' }}>{inProgress}</div>
          </div>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ color: '#64748b', fontSize: '14px', fontWeight: '500' }}>Completed</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', marginTop: '8px', color: '#16a34a' }}>{completed}</div>
          </div>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ color: '#64748b', fontSize: '14px', fontWeight: '500' }}>Pending</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', marginTop: '8px', color: '#d97706' }}>{pending}</div>
          </div>
        </div>

        {/* Task List */}
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#0f172a', marginBottom: '16px' }}>Recent Tasks</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {tasks.map((task) => (
            <div key={task._id} style={{ background: '#fff', padding: '16px 20px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: '600', color: '#1e293b' }}>{task.title}</div>
                <div style={{ fontSize: '12px', color: task.status === 'Completed' ? '#16a34a' : task.status === 'In Progress' ? '#2563eb' : '#d97706', marginTop: '4px', fontWeight: '500' }}>
                  Status: {task.status}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '12px', color: '#94a3b8' }}>Due</div>
                  <div style={{ fontSize: '13px', fontWeight: '500', color: '#334155' }}>{new Date(task.dueDate).toLocaleDateString()}</div>
                </div>
                <button onClick={() => handleDelete(task._id)} style={{ padding: '6px 12px', backgroundColor: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for adding tasks */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', width: '400px' }}>
            <h3 style={{ marginTop: 0 }}>Add New Task</h3>
            <form onSubmit={handleAddTask} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input type="text" placeholder="Task Title" value={title} onChange={e => setTitle(e.target.value)} required style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }} />
              <input type="text" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }} />
              <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} required style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }} />
              <select value={status} onChange={e => setStatus(e.target.value)} style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '12px' }}>
                <button type="button" onClick={() => setShowModal(false)} style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid #ccc' }}>Cancel</button>
                <button type="submit" style={{ padding: '8px 16px', borderRadius: '6px', backgroundColor: '#2563eb', color: '#fff', border: 'none' }}>Save Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;