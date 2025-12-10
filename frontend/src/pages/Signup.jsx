// frontend/src/pages/Signup.jsx

import React, { useState } from 'react';
import api from '../api/api'; 
import { Link, useNavigate } from 'react-router-dom';

const SignupPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // POST /api/users/signup/ is handled by UserSignupView
            const response = await api.post('/users/signup', formData);

            alert(response.data.message || 'Signup successful! Please log in.');
            navigate('/login');
        } catch (error) {
            console.error('Signup error:', error);
            const errorMsg = error.response?.data?.email?.[0] || 'Signup failed. Please try again.';
            alert(errorMsg);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.authCard}>
                <h2>Sign Up</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <input 
                        type="text" 
                        name="name" 
                        placeholder="Full Name" 
                        value={formData.name} 
                        onChange={handleChange} 
                        required 
                    /><br />
                    <input 
                        type="email" 
                        name="email" 
                        placeholder="Email Address" 
                        value={formData.email} 
                        onChange={handleChange} 
                        required 
                    /><br />
                    <input 
                        type="password" 
                        name="password" 
                        placeholder="Password" 
                        value={formData.password} 
                        onChange={handleChange} 
                        required 
                    /><br />
                    <button type="submit" className="btn-primary" style={styles.button}>
                        Sign Up
                    </button>
                </form>
                <p style={styles.loginText}>
                    Already have an account? <Link to="/login" style={styles.loginLink}>Log In</Link>
                </p>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    authCard: {
        backgroundColor: 'var(--card-white)',
        padding: '40px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '380px', // Max width for a clean look
        textAlign: 'center',
    },
    form: {
        marginTop: '20px',
        marginBottom: '15px',
    },
    button: {
        width: '100%',
        marginTop: '15px',
    },
    loginText: {
        fontSize: '0.9em',
        color: '#6c757d',
    },
    loginLink: {
        color: 'var(--primary-blue)',
        textDecoration: 'none',
        fontWeight: 'bold',
    }
};

export default SignupPage;