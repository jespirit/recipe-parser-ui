


function LoginPage() {
  const googleLoginUrl = `${import.meta.env.VITE_API_BASE_URL}/auth/google-login`; // Your backend URL

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">Login to Your Recipe App</h2>
          <a href={googleLoginUrl}>
            <button className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors cursor-pointer">
              Login with Google
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;