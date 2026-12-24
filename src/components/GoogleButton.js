'use client';
import { useState } from 'react';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';

export default function GoogleButton() {
  const [error, setError] = useState('');

  // Google gives us a credential, and our server checks if it is real
  async function handleGoogle(response) {
    const res = await fetch('/api/auth/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential: response.credential }),
    });
    const data = await res.json();

    if (res.ok) {
      window.location.href = '/';
    } else {
      setError(data.message);
    }
  }

  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
      <div className="flex flex-col items-center gap-2">
        <GoogleLogin onSuccess={handleGoogle} onError={() => setError('Google login failed')} />
        {error && <p className="text-red-600">{error}</p>}
      </div>
    </GoogleOAuthProvider>
  );
}
