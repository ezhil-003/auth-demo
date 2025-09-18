'use client';
import { useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';


export default function SignIn() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await authClient.signIn.email({ email, password, callbackURL:"/" }, {
            onSuccess: (data) => {
                console.log('Sign-in successful:', data);
                router.push('/protected');
            },
            onError: (error) => {
                console.error('Sign-in error:', error);
            }
        });
    };

    return (
        <div style={{ maxWidth: '400px', margin: '0 auto', padding: '1rem' }}>
            <h1>Sign In</h1>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: '100%', padding: '0.5rem' }}
                        className='border border-gray-300 rounded'
                    />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ width: '100%', padding: '0.5rem' }}
                        className='border border-gray-300 rounded'
                    />
                </div>
                <button type="submit" style={{ padding: '0.5rem 1rem' }} className='border border-gray-300 rounded'>
                    Sign In
                </button>
            </form>
        </div>
    );
}