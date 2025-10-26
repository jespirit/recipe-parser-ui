
import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import AuthCallbackPage from './pages/AuthCallbackPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import LoginErrorPage from './pages/LoginErrorPage';
import AuthVerifyPage from './pages/AuthVerifyPage';

function App() {
  return (
    <div className="App">
      {/* 
        The <Routes> component is where you define all your possible routes.
        It will only render the first <Route> that matches the current URL.
      */}
      <Routes>
        {/* 
          Route 1: The Homepage
          path="/": This matches the root URL (e.g., http://localhost:3000)
          element={...}: This is the component to render for this path.
        */}
        <Route path="/" element={<HomePage />} />

        {/* 
          Route 2: The Authentication Callback
          This path MUST match the final redirect URL you configured
          in your .NET backend's AuthController.
        */}
        <Route path="/auth/callback" element={<AuthCallbackPage />} />

        <Route path="/login" element={<LoginPage />} />

        {/* 
          Optional: A route to handle login errors
        */}
        <Route path="/login-error" element={<LoginErrorPage />} />

        {/* Add the new route for the verification step */}
        <Route path="/auth/verify" element={<AuthVerifyPage />} />

      </Routes>
    </div>
  );
}
export default App;
