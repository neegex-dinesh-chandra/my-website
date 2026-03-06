'use client'

import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Send plain password to server API
    const res = await fetch('/api/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (res.ok) {
      alert("User Registered! Now login.");
      setName('');
      setEmail('');
      setPassword('');
    } else {
      const data = await res.json();
      alert("Registration failed: " + data.message);
    }
  }

  return (
    <div className="container mt-5">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input 
          className="form-control mb-2" 
          placeholder="Name" 
          value={name} 
          onChange={e => setName(e.target.value)} 
          required
        />
        <input 
          className="form-control mb-2" 
          placeholder="Email" 
          type="email"
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          required
        />
        <input 
          className="form-control mb-2" 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={e => setPassword(e.target.value)} 
          required
        />
        <button className="btn btn-success">Register</button>
      </form>
    </div>
  )
}