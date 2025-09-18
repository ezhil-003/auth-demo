'use client';
import React, { useState } from 'react';
import { authClient } from '@/lib/auth-client';


const Signup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await authClient.signUp.email({
                email, password, name
            },
        {
            onSuccess: (data) => {
                console.log('Signup successful:', data);
            },
            onError: (error) => {
                console.error('Signup error:', error);
            }
        });
        } catch (error) {
            console.error('Error during signup:', error);
        }
    };

    return (
        <div className='max-w-md mx-auto p-4'>
            <h1>Signup</h1>
            <form onSubmit={handleSubmit} className='space-y-4'>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className='border border-gray-300 rounded'
                    />
                </div>
                <div>
                    <label htmlFor="name">Name:</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className='border border-gray-300 rounded'
                    />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className='border border-gray-300 rounded'
                    />
                </div>
                <button type="submit" className='border border-gray-300 rounded p-4'>Sign Up</button>
            </form>
        </div>
    );
};

export default Signup;