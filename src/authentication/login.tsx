import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'font-awesome/css/font-awesome.min.css';
import { useAuth } from './AuthProvider';

// Default admin credentials for development
const DEFAULT_ADMIN = {
  email: 'admin@parkingbuddy.com',
  password: 'admin123',
  user_id: '1',
  user_name: 'Admin User',
  user_role: 'admin',
  user_email: 'admin@parkingbuddy.com'
};

type FormData = {
  email: string;
  password: string;
};

const Login: React.FC = () => {
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
  });
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
      // Check against default admin credentials
      if (formData.email === DEFAULT_ADMIN.email && formData.password === DEFAULT_ADMIN.password) {
        // Login successful with admin role
        login(
          DEFAULT_ADMIN.user_id, 
          DEFAULT_ADMIN.user_name, 
          DEFAULT_ADMIN.user_role, 
          DEFAULT_ADMIN.user_email
        );
        navigate('/dashboard');
      } else {
        // Check if it's a valid email format but wrong credentials
        if (formData.email.includes('@') && formData.password.length > 0) {
          setError('Invalid credentials. Try admin@parkingbuddy.com / admin123');
        } else {
          setError('Please enter valid email and password');
        }
      }
    } catch (err) {
      setError('An error occurred while logging in. Please try again later.');
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-fill admin credentials for demo purposes (optional)
  const fillAdminCredentials = () => {
    setFormData({
      email: DEFAULT_ADMIN.email,
      password: DEFAULT_ADMIN.password
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-50 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-2">ParkingBuddy</h1>
          <p className="text-sm text-gray-500">Smart Parking Solutions (Demo Mode)</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 sm:p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-50 rounded-full flex items-center justify-center">
                <i className="fas fa-lock text-xl text-blue-500"></i>
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Demo Login</h2>
              <p className="text-xs text-gray-500 mt-2">
                Use default credentials to login
              </p>
            </div>

            {/* Demo Credentials Card */}
            <div className="mb-4 p-3 bg-blue-50 border border-blue-100 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-blue-700">Demo Credentials:</span>
                <button
                  type="button"
                  onClick={fillAdminCredentials}
                  className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                >
                  <i className="fas fa-copy mr-1"></i>
                  Auto-fill
                </button>
              </div>
              <div className="space-y-1">
                <div className="flex items-center text-xs">
                  <span className="text-blue-600 w-16">Email:</span>
                  <code className="bg-white px-2 py-0.5 rounded text-blue-800">
                    {DEFAULT_ADMIN.email}
                  </code>
                </div>
                <div className="flex items-center text-xs">
                  <span className="text-blue-600 w-16">Password:</span>
                  <code className="bg-white px-2 py-0.5 rounded text-blue-800">
                    {DEFAULT_ADMIN.password}
                  </code>
                </div>
              </div>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-start">
                <i className="fas fa-exclamation-circle mt-0.5 mr-2"></i>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">
                  <i className="fas fa-envelope text-gray-400 mr-2"></i>
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">
                  <i className="fas fa-lock text-gray-400 mr-2"></i>
                  Password
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember" className="ml-2 block text-xs text-gray-700">
                    Remember me
                  </label>
                </div>
                <button
                  type="button"
                  className="text-xs font-medium text-blue-600 hover:text-blue-700"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200 flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In (Demo)
                  </>
                )}
              </button>
            </form>

            {/* Quick login buttons for development */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500 text-center mb-2">
                Quick demo access:
              </p>
              <button
                type="button"
                onClick={fillAdminCredentials}
                className="w-full py-2 px-3 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm rounded-lg transition duration-200"
              >
                <i className="fas fa-rocket mr-2"></i>
                Login with Demo Account
              </button>
            </div>
          </div>
        </div>
        
        {/* Development mode indicator */}
        <p className="text-center mt-4 text-xs text-gray-400">
          🔧 Running in demo mode • No backend required
        </p>
      </div>
    </div>
  );
};

export default Login;
