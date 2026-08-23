import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import FormInput from '../components/FormInput';
import PasswordInput from '../components/PasswordInput';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Login() {
  useDocumentTitle('Log in - BlogApp');
  const navigate = useNavigate();
  const { user, login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const validate = () => {
    const errs = {};
    if (!form.email) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = 'Email is invalid';
    }
    if (!form.password) {
      errs.password = 'Password is required';
    } else if (form.password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
    }
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setErrors({});
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setErrors({ general: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <div className="relative hidden h-screen overflow-hidden md:flex md:w-1/2 lg:w-[55%]">
        <img
          src="https://picsum.photos/seed/writer-desk-cozy/640/720"
          alt="A cozy writer's workspace"
          className="ken-burns h-full w-full object-cover"
          decoding="async"
          width={640}
          height={720}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-0 left-0 p-8 lg:p-12">
          <Link to="/" className="text-[22px] font-semibold tracking-[-0.01em] text-white">
            BlogApp
          </Link>
          <p className="mt-2 max-w-[320px] text-[16px] leading-[26px] text-white/80">
            A place to write, read, and share stories that matter to you.
          </p>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center px-6 py-12 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-full max-w-[380px]"
        >
          <Link to="/" className="mb-10 inline-block text-[20px] font-semibold tracking-[-0.01em] text-[var(--color-black-primary)] md:hidden">
            BlogApp
          </Link>

          <h1 className="font-display text-[30px] font-semibold leading-[36px] tracking-[-0.01em] text-[var(--color-black-primary)]">
            Welcome back
          </h1>
          <p className="mt-2 text-[16px] leading-[24px] text-[var(--color-gray-medium)]">
            Sign in to your account to continue.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <FormInput
              label="Email"
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
            />

            <PasswordInput
              label="Password"
              id="password"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
            />

            {errors.general && (
              <p className="text-[14px] leading-[18px] text-red-500">{errors.general}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-shine flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[8px] bg-[var(--color-black-primary)] px-[15px] py-2.5 text-[15px] font-medium leading-[20px] text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-[0_8px_22px_rgba(29,29,31,0.2)] active:translate-y-0 active:opacity-80 disabled:cursor-not-allowed disabled:opacity-[0.36] disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              {loading && (
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              )}
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

            <p className="text-center text-[14px] leading-[18px] text-[var(--color-gray-medium)]">
              Don&apos;t have an account?{' '}
              <Link to="/register" className="inline-flex min-h-[44px] items-center font-medium text-[var(--color-apple-blue)] transition-colors duration-200 hover:text-[var(--color-apple-blue-hover)]">
                Sign up
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
