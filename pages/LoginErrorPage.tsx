import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation

const LoginErrorPage = () => {
  return (
    // Main container: full screen height, dark gray background, centers content
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      
      {/* Card container: white background, rounded corners, shadow, padding */}
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
        
        <div className="text-center">
          {/* Error Icon (SVG) */}
          <svg
            className="w-16 h-16 mx-auto text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>

          {/* Heading */}
          <h1 className="mt-4 text-3xl font-extrabold text-gray-900 dark:text-white">
            Authentication Failed
          </h1>

          {/* Informative Message */}
          <p className="mt-2 text-md text-gray-600 dark:text-gray-400">
            Something went wrong during the login process. We couldn't sign you in. Please try again.
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-4">
          <Link
            to="/"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            Go Back to Homepage
          </Link>
        </div>

      </div>
    </div>
  );
};

export default LoginErrorPage;