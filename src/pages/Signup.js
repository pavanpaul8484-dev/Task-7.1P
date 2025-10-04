// src/pages/Signup.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';

export default function Signup() {
  const [firstName,setFirstName]=useState('');
  const [lastName,setLastName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;
      // create a user profile document in Firestore (id = uid)
      await setDoc(doc(db, 'users', uid), {
        uid,
        firstName,
        lastName,
        email,
        createdAt: serverTimestamp(),
      });
      // optionally send email verification: userCredential.user.sendEmailVerification();
      alert('Registered — please log in.');
      navigate('/login');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Sign up failed');
    }
  };

  return (
    <div className="card">
      <h2>Sign up</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input placeholder="First name" value={firstName} onChange={e=>setFirstName(e.target.value)} required />
        <input placeholder="Last name" value={lastName} onChange={e=>setLastName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit">Sign up</button>
      </form>
    </div>
  );
}
