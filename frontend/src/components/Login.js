import React, { useState } from 'react';
import axios from 'axios';

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post('https://cit4.onrender.com/api/auth/login', form);
    const token = res.data.token;
    const payload = JSON.parse(atob(token.split('.')[1]));
    setToken(token);
    setRole(payload.role);
  } catch (err) {
    console.error('Login error:', err.message);  // Shows “Network Error” or actual error
    if (err.response) {
      console.error('Backend returned:', err.response.data);
    }
  }
};

function Login({ setToken, setRole }) {
  const [form, setForm] = useState({ username: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post('https://cit4.onrender.com/api/auth/login', form);
    const token = res.data.token;
    const payload = JSON.parse(atob(token.split('.')[1]));
    setToken(token);
    setRole(payload.role);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Username" onChange={e => setForm({ ...form, username: e.target.value })} />
      <input type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
      <button type="submit">Login</button>
    </form>
  );
}

export default Login;

