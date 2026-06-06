import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiPhone, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';
import { validateName, validateEmail, validatePhone, validatePassword, validateConfirmPassword } from '@/utils/validators';
import Button from '@/components/common/Button';

export default function SignupForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: '' }));
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    errs.name = validateName(form.name);
    errs.email = validateEmail(form.email);
    errs.phone = validatePhone(form.phone);
    errs.password = validatePassword(form.password);
    errs.confirmPassword = validateConfirmPassword(form.password, form.confirmPassword);
    const filtered = Object.fromEntries(Object.entries(errs).filter(([_, v]) => v));
    setErrors(filtered);
    if (Object.keys(filtered).length > 0) return;

    setLoading(true);
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setApiError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'name', type: 'text', icon: FiUser, placeholder: 'Full Name' },
    { name: 'email', type: 'email', icon: FiMail, placeholder: 'Email' },
    { name: 'phone', type: 'tel', icon: FiPhone, placeholder: 'Phone Number' },
  ];

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white rounded-sm shadow-card overflow-hidden">
        <div className="bg-flipkart-blue p-6 md:p-8">
          <h1 className="text-2xl font-bold text-white">Create Account</h1>
          <p className="text-sm text-white/70 mt-1">Sign up to get started</p>
        </div>
        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-4">
          {apiError && <div className="bg-red-50 text-flipkart-red text-sm p-3 rounded">{apiError}</div>}
          {fields.map(({ name, type, icon: Icon, placeholder }) => (
            <div key={name}>
              <div className="relative">
                <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-flipkart-gray-400" size={16} />
                <input name={name} type={type} value={form[name]} onChange={handleChange} placeholder={placeholder} className="input-field pl-10" />
              </div>
              {errors[name] && <p className="text-xs text-flipkart-red mt-1">{errors[name]}</p>}
            </div>
          ))}
          <div>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-flipkart-gray-400" size={16} />
              <input name="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={handleChange}
                placeholder="Password" className="input-field pl-10 pr-10" />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-flipkart-gray-400">
                {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-flipkart-red mt-1">{errors.password}</p>}
          </div>
          <div>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-flipkart-gray-400" size={16} />
              <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange}
                placeholder="Confirm Password" className="input-field pl-10" />
            </div>
            {errors.confirmPassword && <p className="text-xs text-flipkart-red mt-1">{errors.confirmPassword}</p>}
          </div>
          <Button type="submit" variant="primary" className="w-full" loading={loading}>Create Account</Button>
          <p className="text-center text-sm text-flipkart-gray-500">
            Already have an account? <Link to="/login" className="text-flipkart-blue font-semibold hover:underline">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
