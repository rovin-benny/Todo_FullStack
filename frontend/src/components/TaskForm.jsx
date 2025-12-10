// frontend/src/components/TaskForm.jsx (Updated for better UI layout)

import React, { useState, useEffect } from 'react';
import api from '../api/api'; 

const TaskForm = ({ task, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'pending'
    });
    const isEditing = !!task;

    useEffect(() => {
        if (isEditing) {
            setFormData({
                title: task.title,
                description: task.description,
                status: task.status
            });
        }
    }, [task, isEditing]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.patch(`/tasks/${task.id}/`, formData); 
            } else {
                await api.post('/tasks/', formData); 
            }
            onSave(); 
        } catch (error) {
            console.error('Save error:', error);
            alert('Failed to save task.');
        }
    };

    return (
        <div style={styles.overlay}>
            <div style={styles.modal}>
                <h3 style={{ borderBottom: 'none', marginBottom: '20px' }}>{isEditing ? 'Edit Task' : 'Add New Task'}</h3>
                <form onSubmit={handleSubmit}>
                    <input type="text" name="title" placeholder="Title" value={formData.title} onChange={handleChange} required /><br />
                    <textarea name="description" placeholder="Description (Optional)" value={formData.description} onChange={handleChange} rows="3" /><br />
                    
                    {isEditing && (
                        <select name="status" value={formData.status} onChange={handleChange}>
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>
                    )}
                    
                    <div style={styles.buttonGroup}>
                        <button type="submit" className="btn-primary">
                            {isEditing ? 'Update Task' : 'Create Task'}
                        </button>
                        <button type="button" onClick={onClose} className="btn-neutral">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const styles = {
    overlay: { 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0, 
        backgroundColor: 'rgba(0,0,0,0.4)', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        zIndex: 1000 
    },
    modal: { 
        backgroundColor: 'var(--card-white)', 
        padding: '30px', 
        borderRadius: '8px', 
        minWidth: '400px', 
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)', 
        zIndex: 1001 
    },
    buttonGroup: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '10px',
        marginTop: '15px'
    }
};

export default TaskForm;