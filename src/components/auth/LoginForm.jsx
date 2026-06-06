import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';
import { validateEmail, validatePassword } from '@/utils/validators';
import Button from '@/components/common/Button';

export default function LoginForm() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: '' }));
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    errs.email = validateEmail(form.email);
    errs.password = validatePassword(form.password);
    const filtered = Object.fromEntries(Object.entries(errs).filter(([_, v]) => v));
    setErrors(filtered);
    if (Object.keys(filtered).length > 0) return;

    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setApiError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white rounded-sm shadow-card overflow-hidden">
        <div className="bg-flipkart-blue p-6 md:p-8">
          <h1 className="text-2xl font-bold text-white">Login</h1>
          <p className="text-sm text-white/70 mt-1">Get access to your Orders, Wishlist and Recommendations</p>
        </div>
        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-4">
          {apiError && (
            <div className="bg-red-50 text-flipkart-red text-sm p-3 rounded">{apiError}</div>
          )}
          <p className="text-xs text-flipkart-gray-400 mb-2">Demo: preet@example.com / password123</p>
          <div>
            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-flipkart-gray-400" size={16} />
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email"
                className="input-field pl-10" />
            </div>
            {errors.email && <p className="text-xs text-flipkart-red mt-1">{errors.email}</p>}
          </div>
          <div>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-flipkart-gray-400" size={16} />
              <input name="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={handleChange}
                placeholder="Password" className="input-field pl-10 pr-10" />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-flipkart-gray-400 hover:text-flipkart-gray-600">
                {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-flipkart-red mt-1">{errors.password}</p>}
          </div>
          <div className="text-right">
            <Link to="/forgot-password" className="text-xs text-flipkart-blue hover:underline">Forgot Password?</Link>
          </div>
          <Button type="submit" variant="primary" className="w-full" loading={loading}>Login</Button>
          <p className="text-center text-sm text-flipkart-gray-500">
            New to Flipkart? <Link to="/signup" className="text-flipkart-blue font-semibold hover:underline">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
