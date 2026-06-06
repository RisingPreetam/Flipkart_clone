import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiCheck } from 'react-icons/fi';
import { validateEmail } from '@/utils/validators';
import Button from '@/components/common/Button';

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) { setError(err); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSent(true);
    setLoading(false);
  };

  if (sent) {
    return (
      <div className="w-full max-w-md mx-auto">
        <div className="bg-white rounded-sm shadow-card p-8 text-center animate-fade-in-up">
          <div className="w-16 h-16 bg-flipkart-green rounded-full flex items-center justify-center mx-auto mb-4">
            <FiCheck size={32} className="text-white" />
          </div>
          <h2 className="text-xl font-bold text-flipkart-gray-700 mb-2">Email Sent!</h2>
          <p className="text-sm text-flipkart-gray-400 mb-4">We've sent a password reset link to <strong>{email}</strong></p>
          <Link to="/login" className="btn-primary">Back to Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white rounded-sm shadow-card overflow-hidden">
        <div className="bg-flipkart-blue p-6 md:p-8">
          <h1 className="text-2xl font-bold text-white">Forgot Password</h1>
          <p className="text-sm text-white/70 mt-1">Enter your email to reset your password</p>
        </div>
        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-4">
          <div>
            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-flipkart-gray-400" size={16} />
              <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }}
                placeholder="Enter your email" className="input-field pl-10" />
            </div>
            {error && <p className="text-xs text-flipkart-red mt-1">{error}</p>}
          </div>
          <Button type="submit" variant="primary" className="w-full" loading={loading}>Send Reset Link</Button>
          <p className="text-center text-sm text-flipkart-gray-500">
            Remember your password? <Link to="/login" className="text-flipkart-blue font-semibold hover:underline">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
