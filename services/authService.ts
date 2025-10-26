import recipeApi from './recipeApi'; // Import our pre-configured axios instance

interface AuthResponse {
  accessToken: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  provider: string;
}

/**
 * Sends a request to the backend to log the user out.
 * This will invalidate the server-side session/cookie.
 */
export const logout = async (): Promise<void> => {
  try {
    // We use our 'api' instance. Since the auth cookie is sent automatically
    // by the browser with `withCredentials: true` (which Axios can be configured for),
    // this call will be authenticated.
    await recipeApi.post('/auth/logout');
  } catch (error) {
    console.error('Error logging out:', error);
    // We can choose to re-throw or handle it silently.
    // For logout, it's often fine to proceed with client-side cleanup anyway.
    throw error;
  }
};

/**
 * Calls the backend to exchange the temporary session cookie
 * for a permanent API access token and refresh token cookie.
 */
export const exchangeTokenForAuth = async (): Promise<AuthResponse> => {
  // The 'api' instance automatically sends the session cookie
  // because we configured it with `withCredentials: true`.
  const response = await recipeApi.post<AuthResponse>('/auth/exchange-token');
  return response.data;
};

export const getMe = async (): Promise<User> => {
  const response = await recipeApi.get<User>('/auth/me');
  return response.data;
};