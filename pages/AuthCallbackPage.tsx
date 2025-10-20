import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

const AuthCallbackPage = () => {
  // useSearchParams is a hook to read the URL's query string
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Get the 'token' from the URL (e.g., /auth/callback?token=...)
    const token = searchParams.get('token');

    if (token) {
      // 2. Store the token in localStorage
      localStorage.setItem('authToken', token);
      
      // 3. Redirect the user to the homepage
      navigate('/'); 
    } else {
      // Optional: Handle the case where login failed and there's no token
      console.error("Authentication failed: No token received.");
      navigate('/login-error'); // Redirect to an error page
    }
  }, [searchParams, navigate]);

  return (
    <div>
      <h2>Logging you in...</h2>
      <p>Please wait while we redirect you.</p>
    </div>
  );
};

export default AuthCallbackPage;