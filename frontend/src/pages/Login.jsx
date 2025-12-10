// frontend/src/pages/Login.jsx

import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [formData, setFormData] = useState({ username: '', password: '' }); 
  const navigate = useNavigate();
  // API_URL is correct for Django Simple JWT TokenObtainPairView
  const API_URL = 'http://127.0.0.1:8000/api/users/login';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(API_URL, { username: formData.username, password: formData.password });
      
      // On success → store JWT and redirect
      localStorage.setItem('authToken', response.data.access);
      
      alert('Login successful!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed: Invalid email or password.');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.authCard}>
        <h2>Log In</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input 
            type="email" 
            name="username" 
            placeholder="Email Address" 
            value={formData.username} 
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
            Log In
          </button>
      
        </form>
        <p style={styles.signupText}>
          Don't have an account? <Link to="/signup" style={styles.signupLink}>Sign Up</Link>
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
    signupText: {
        fontSize: '0.9em',
        color: '#6c757d',
    },
    signupLink: {
        color: 'var(--primary-blue)',
        textDecoration: 'none',
        fontWeight: 'bold',
    }
};

export default LoginPage;