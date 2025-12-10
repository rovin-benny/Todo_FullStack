// frontend/src/pages/Dashboard.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api'; 
import TaskItem from '../components/TaskItem.jsx'; 
import TaskForm from '../components/TaskForm.jsx'; 

const DashboardPage = () => {
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const navigate = useNavigate();

  const fetchTasks = async () => {
    try {
      const response = await api.get('/tasks/');
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken'); 
    navigate('/login'); 
  };

  const handleSaveTask = () => {
    setIsModalOpen(false);
    setEditingTask(null);
    fetchTasks(); 
  };
  
  const handleEdit = (task) => {
      setEditingTask(task);
      setIsModalOpen(true);
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
        try {
            // DELETE /api/tasks/:id/
            await api.delete(`/tasks/${id}/`); 
            
            // Optimistic update (faster) or fetch (more reliable):
            fetchTasks(); 
        } catch (error) {
            console.error('Error deleting task:', error);
            alert('Failed to delete task.'); 
        }
    }
  };

  return (
    <div style={styles.dashboardContainer}>
      <div style={styles.header}>
        <h2 style={{ margin: 0 }}>Dashboard</h2>
        <button onClick={handleLogout} className="btn-neutral">
          Logout
        </button>
      </div>

      <button onClick={() => { setIsModalOpen(true); setEditingTask(null); }} className="btn-primary" style={styles.addTaskButton}>
        + Add New Task
      </button>

      {/* Task List Section */}
      <h3>My To-Do Items</h3>
      {tasks.length === 0 ? (
          <div style={styles.emptyState}>
            <p>You have no tasks. Click 'Add New Task' to get started!</p>
          </div>
      ) : (
          <div style={styles.taskList}>
              {tasks.map(task => (
                  <TaskItem 
                      key={task.id} 
                      task={task} 
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      onUpdate={fetchTasks}
                  />
              ))}
          </div>
      )}
      
      {/* Task Form Modal */}
      {isModalOpen && (
          <TaskForm 
              task={editingTask}
              onClose={() => { setIsModalOpen(false); setEditingTask(null); }}
              onSave={handleSaveTask}
          />
      )}
    </div>
  );
};

const styles = {
    dashboardContainer: {
        width: '100%', 
        maxWidth: '750px', // Wider container for professional look
    },
    header: {
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        paddingBottom: '15px',
        borderBottom: '1px solid var(--border-gray)',
        marginBottom: '30px',
    },
    addTaskButton: {
        marginBottom: '30px',
    },
    taskList: {
        display: 'grid', 
        gap: '15px', 
    },
    emptyState: {
        textAlign: 'center',
        padding: '40px',
        backgroundColor: 'var(--card-white)',
        borderRadius: '8px',
        border: '1px dashed var(--border-gray)',
        color: '#6c757d',
    }
};

export default DashboardPage;