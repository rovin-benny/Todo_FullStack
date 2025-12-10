// frontend/src/components/TaskItem.jsx

import React from 'react';
import api from '../api/api'; 

const TaskItem = ({ task, onEdit, onDelete, onUpdate }) => {

    const getStatusStyle = (status) => {
        switch (status) {
            case 'completed':
                return { backgroundColor: '#4CAF50', color: 'white' }; // Green
            case 'in-progress':
                return { backgroundColor: '#2196F3', color: 'white' }; // Blue
            case 'pending':
            default:
                return { backgroundColor: '#ffc107', color: 'black' }; // Yellow/Orange
        }
    };

    const handleStatusChange = async (e) => {
        const newStatus = e.target.value;
        try {
            await api.patch(`/tasks/${task.id}/`, { status: newStatus }); 
            onUpdate(); 
        } catch (error) {
            console.error('Status update failed:', error);
            alert('Failed to update status.');
        }
    };
    
    const handleDeleteClick = () => {
        onDelete(task.id); 
    };

    return (
        <div style={styles.taskCard}>
            <div style={styles.taskHeader}>
                <strong style={styles.title}>{task.title}</strong>
                
                {/* Status Badge */}
                <span style={{...styles.statusBadge, ...getStatusStyle(task.status)}}>
                    {task.status.charAt(0).toUpperCase() + task.status.slice(1).replace('-', ' ')}
                </span>
            </div>
            
            <p style={styles.description}>{task.description}</p>
            
            <div style={styles.actions}>
                <div style={styles.statusGroup}>
                    {/* Status Dropdown is styled slightly differently here */}
                    <label style={{marginRight: '10px', color: '#6c757d', fontSize: '0.9em'}}>Change Status:</label>
                    <select value={task.status} onChange={handleStatusChange} style={styles.statusSelect}>
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>

                <div style={styles.buttonGroup}>
                    {/* Edit button uses global accent class */}
                    <button onClick={() => onEdit(task)} className="btn-accent" style={styles.actionButton}>
                        Edit
                    </button>
                    {/* Delete button uses global danger class */}
                    <button onClick={handleDeleteClick} className="btn-danger" style={styles.actionButton}>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

const styles = {
    taskCard: { 
        padding: '20px', 
        border: '1px solid var(--border-gray)', 
        borderRadius: '8px', 
        backgroundColor: 'var(--card-white)', 
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    },
    taskHeader: { 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '10px',
        borderBottom: '1px dashed #e9ecef',
        paddingBottom: '10px'
    },
    title: { 
        fontSize: '1.3em', 
        fontWeight: '600',
        color: 'var(--text-dark)'
    },
    statusBadge: {
        padding: '4px 10px',
        borderRadius: '15px',
        fontSize: '0.8em',
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    description: { 
        color: '#495057', 
        marginBottom: '15px' 
    },
    actions: { 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginTop: '10px' 
    },
    statusGroup: {
        display: 'flex',
        alignItems: 'center',
    },
    statusSelect: { 
        padding: '8px', 
        borderRadius: '5px',
        fontSize: '0.9em',
        border: '1px solid #ced4da'
    },
    buttonGroup: {
        display: 'flex',
        gap: '10px',
    },
    actionButton: {
        padding: '8px 14px',
    }
};

export default TaskItem;