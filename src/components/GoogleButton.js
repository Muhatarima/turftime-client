'use client';
import { useState } from 'react';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { sendData } from '@/lib/api';
import { goAfterLogin } from '@/lib/goAfterLogin';

export default function GoogleButton() {
  const [error, setError] = useState('');

  // Google gives us a credential, and our server checks if it is real
  async function handleGoogle(response) {
    const res = await sendData('/auth/google', 'POST', { credential: response.credential });
    const data = await res.json();

    if (res.ok) {
      goAfterLogin();
    } else {
      setError(data.message);
    }
  }

  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
      <div className="flex flex-col items-center gap-2 scheme-light">
        <GoogleLogin onSuccess={handleGoogle} onError={() => setError('Google login failed')} />
        {error && <p className="text-red-400">{error}</p>}
      </div>
    </GoogleOAuthProvider>
  );
}
