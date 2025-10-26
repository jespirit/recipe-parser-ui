import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { exchangeTokenForAuth, getMe } from '../services/authService';
import { setAccessToken } from '../services/recipeApi';
import { useAuth } from '@/context/AuthContext';

const AuthVerifyPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth(); // 2. Get the login function from our context
  const hasExchangeCalled = React.useRef(false);

  useEffect(() => {
    const verifyAndLogin = async () => {
      if (hasExchangeCalled.current) {
        return; // Prevent multiple calls
      }

      hasExchangeCalled.current = true;

      try {
        // Call the new backend endpoint
        const { accessToken } = await exchangeTokenForAuth();

        // Temporarily set the token in our API service so the next call is authenticated
        setAccessToken(accessToken);

        const userData = await getMe();

        login(accessToken, userData);

        // Redirect to the main dashboard or homepage
        navigate('/');

      } catch (error) {
        console.error('Failed to exchange token:', error);
        // If the exchange fails, redirect to an error page
        navigate('/login-error');
      }
    };

    // Run the verification process once when the component mounts
    verifyAndLogin();
  }, [navigate, login]); // useEffect dependency array

  return (
    <div>
      <h2>Verifying your login...</h2>
      {/* You can add a spinner or loading animation here */}
    </div>
  );
};

export default AuthVerifyPage;