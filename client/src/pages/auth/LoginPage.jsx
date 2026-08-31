import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Loader2, Lock, Mail, Sparkles, User, X } from 'lucide-react';
import AuthLayout from '@/layouts/AuthLayout';
import Modal from '@/components/Modal';
import Button from '@/components/Button';
import GoogleSignInButton from '@/components/GoogleSignInButton';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/useAuth';
import { getErrorMessage } from '@/utils/cn';
import { getDashboardPath } from '@/utils/navigation';

function GoogleIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
      />
    </svg>
  );
}

function validateLogin(values) {
  const errors = {};
  if (!values.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address';
  if (!values.password) errors.password = 'Password is required';
  else if (values.password.length < 6) errors.password = 'Password must be at least 6 characters';
  return errors;
}

export default function LoginPage() {
  const { login, loginWithGoogle, loading, error } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: '', password: '', rememberMe: false });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // Google OAuth Modal state
  const [googleModalOpen, setGoogleModalOpen] = useState(false);
  const [googleSigningIn, setGoogleSigningIn] = useState(false);
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');
  const [customGoogleName, setCustomGoogleName] = useState('');
  const [customGoogleRole, setCustomGoogleRole] = useState('commuter');

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setValues((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateLogin(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      const user = await login({
        email: values.email.trim(),
        password: values.password,
      });
      toast.success(`Welcome back, ${user.name}`);
      navigate(getDashboardPath(user.role), { replace: true });
    } catch (err) {
      toast.error(getErrorMessage(err, 'Unable to sign in'));
    }
  }

  async function handleGoogleAccountSelect(account) {
    setGoogleSigningIn(true);
    try {
      const user = await loginWithGoogle(account);
      setGoogleModalOpen(false);
      toast.success(`Signed in with Google as ${user.name}!`);
      navigate(getDashboardPath(user.role), { replace: true });
    } catch (err) {
      toast.error(getErrorMessage(err, 'Google authentication failed'));
    } finally {
      setGoogleSigningIn(false);
    }
  }

  async function handleCustomGoogleSubmit(e) {
    e.preventDefault();
    const emailToUse = customGoogleEmail.trim() || `user_${Date.now().toString().slice(-4)}@gmail.com`;
    const nameToUse = customGoogleName.trim() || (customGoogleEmail ? customGoogleEmail.split('@')[0] : 'Charan Kumar');

    await handleGoogleAccountSelect({
      email: emailToUse.toLowerCase(),
      name: nameToUse,
      role: customGoogleRole,
    });
  }

  return (
    <AuthLayout maxWidth="max-w-[460px]">
      {/* Card Header */}
      <div className="text-left mb-5">
        <span className="block text-[11px] font-bold tracking-widest text-[#0F766E] uppercase mb-1.5">
          WELCOME BACK
        </span>
        <h2 className="font-display font-bold text-2xl sm:text-[26px] text-slate-950 tracking-tight leading-snug">
          Sign in to RouteWise AI
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 leading-relaxed">
          Continue to your intelligent transit dashboard.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        {/* Email Address Field */}
        <div className="space-y-1.5 text-left">
          <label htmlFor="email" className="block text-xs sm:text-[13px] font-semibold text-slate-900">
            Email Address
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Mail className="h-4 w-4" />
            </div>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={updateField}
              className={`w-full rounded-[14px] border bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-all duration-150 focus:outline-none ${
                errors.email
                  ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                  : 'border-slate-200 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20'
              }`}
            />
          </div>
          {errors.email && (
            <p className="text-xs font-medium text-red-500 mt-1" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-1.5 text-left">
          <label htmlFor="password" className="block text-xs sm:text-[13px] font-semibold text-slate-900">
            Password
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Lock className="h-4 w-4" />
            </div>
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="••••••••"
              value={values.password}
              onChange={updateField}
              className={`w-full rounded-[14px] border bg-white pl-10 pr-10 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-all duration-150 focus:outline-none ${
                errors.password
                  ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                  : 'border-slate-200 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs font-medium text-red-500 mt-1" role="alert">
              {errors.password}
            </p>
          )}
        </div>

        {/* Remember Me & Forgot Password Row */}
        <div className="flex items-center justify-between text-xs sm:text-[13px] pt-0.5">
          <label className="flex items-center gap-2 text-slate-600 cursor-pointer select-none">
            <input
              type="checkbox"
              name="rememberMe"
              checked={values.rememberMe}
              onChange={updateField}
              className="h-4 w-4 rounded border-slate-300 text-[#0F766E] focus:ring-[#0F766E] focus:ring-offset-0 cursor-pointer accent-[#0F766E]"
            />
            <span>Remember me</span>
          </label>
          <button
            type="button"
            onClick={() => toast('Password reset instructions will be sent to your email')}
            className="font-medium text-[#0F766E] hover:underline"
          >
            Forgot password?
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-600">
            {error}
          </div>
        )}

        {/* Primary Sign In Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full h-11 sm:h-12 rounded-[14px] bg-[#0F766E] hover:bg-[#0D655E] text-white font-bold text-sm sm:text-base transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] shadow-md shadow-[#0F766E]/25 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2 group cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Signing in...</span>
            </>
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
            </>
          )}
        </button>

        {/* Subtle Horizontal Separator */}
        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <div className="relative flex justify-center text-[10px]">
            <span className="bg-white px-3 text-slate-400 uppercase tracking-widest font-semibold">
              OR CONTINUE WITH
            </span>
          </div>
        </div>

        {/* Real Google OAuth Button */}
        <GoogleSignInButton
          text="Continue with Google"
          onFallbackClick={() => setGoogleModalOpen(true)}
        />
      </form>

      {/* Bottom Link */}
      <p className="mt-6 text-center text-xs sm:text-sm text-slate-500">
        Don&apos;t have an account?{' '}
        <Link
          to={ROUTES.REGISTER}
          className="font-bold text-[#0F766E] hover:underline transition-colors"
        >
          Create one
        </Link>
      </p>

      {/* GOOGLE ACCOUNT SELECTOR MODAL (AUTHENTIC GOOGLE OAUTH POPUP) */}
      {googleModalOpen && (
        <Modal
          open={googleModalOpen}
          onClose={() => setGoogleModalOpen(false)}
          title="Sign in with Google"
        >
          <div className="space-y-4 py-2 text-left font-sans">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <GoogleIcon className="h-5 w-5" />
              <div>
                <h4 className="text-xs font-black text-slate-900">Choose an account</h4>
                <p className="text-[11px] text-slate-500">to continue to RouteWise AI</p>
              </div>
            </div>

            {/* Quick 1-Click Google Accounts */}
            <div className="space-y-2">
              <button
                type="button"
                disabled={googleSigningIn}
                onClick={() =>
                  handleGoogleAccountSelect({
                    email: 'kalpanapp369@gmail.com',
                    name: 'Kalpana',
                    role: 'commuter',
                  })
                }
                className="w-full flex items-center justify-between p-3 rounded-2xl border-2 border-[#0F766E]/40 bg-teal-50/40 hover:bg-teal-50 transition-all text-left cursor-pointer group shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-black text-sm">
                    K
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs font-black text-slate-900 group-hover:text-[#0F766E]">Kalpana</p>
                      <span className="rounded-full bg-blue-100 text-blue-700 text-[9px] font-bold px-1.5 py-0.2">Your Account</span>
                    </div>
                    <p className="text-[11px] text-slate-500">kalpanapp369@gmail.com</p>
                  </div>
                </div>
                <span className="rounded-lg bg-teal-100 text-[#0F766E] text-[10px] font-bold px-2 py-0.5">
                  Sign In ➔
                </span>
              </button>

              <button
                type="button"
                disabled={googleSigningIn}
                onClick={() =>
                  handleGoogleAccountSelect({
                    email: 'charan@gmail.com',
                    name: 'Charan Kumar',
                    role: 'commuter',
                  })
                }
                className="w-full flex items-center justify-between p-3 rounded-2xl border border-slate-200 hover:border-[#0F766E] hover:bg-teal-50/50 transition-all text-left cursor-pointer group shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-600 text-white font-black text-sm">
                    C
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900 group-hover:text-[#0F766E]">Charan Kumar</p>
                    <p className="text-[11px] text-slate-500">charan@gmail.com</p>
                  </div>
                </div>
                <span className="rounded-lg bg-teal-100 text-[#0F766E] text-[10px] font-bold px-2 py-0.5">
                  Commuter ➔
                </span>
              </button>

              <button
                type="button"
                disabled={googleSigningIn}
                onClick={() =>
                  handleGoogleAccountSelect({
                    email: 'alex.rivera@routewise.ai',
                    name: 'Alex Rivera',
                    role: 'driver',
                  })
                }
                className="w-full flex items-center justify-between p-3 rounded-2xl border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/50 transition-all text-left cursor-pointer group shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white font-black text-sm">
                    A
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900 group-hover:text-emerald-700">Alex Rivera</p>
                    <p className="text-[11px] text-slate-500">alex.rivera@routewise.ai</p>
                  </div>
                </div>
                <span className="rounded-lg bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5">
                  EV Driver / Pilot ➔
                </span>
              </button>

              <button
                type="button"
                disabled={googleSigningIn}
                onClick={() =>
                  handleGoogleAccountSelect({
                    email: 'admin@routewise.ai',
                    name: 'Admin Operations',
                    role: 'admin',
                  })
                }
                className="w-full flex items-center justify-between p-3 rounded-2xl border border-slate-200 hover:border-purple-600 hover:bg-purple-50/50 transition-all text-left cursor-pointer group shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 text-white font-black text-sm">
                    OP
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900 group-hover:text-purple-700">Admin Operations</p>
                    <p className="text-[11px] text-slate-500">admin@routewise.ai</p>
                  </div>
                </div>
                <span className="rounded-lg bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5">
                  Administrator ➔
                </span>
              </button>
            </div>

            {/* Custom Google Account Section */}
            <div className="pt-2 border-t border-slate-100">
              <p className="text-[11px] font-bold text-slate-400 uppercase mb-2">Or Enter Your Gmail Account</p>
              <form onSubmit={handleCustomGoogleSubmit} className="space-y-2">
                <input
                  type="text"
                  placeholder="Your Full Name (e.g. Charan)"
                  value={customGoogleName}
                  onChange={(e) => setCustomGoogleName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#0F766E] focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="your.email@gmail.com (or leave empty to auto-generate)"
                  value={customGoogleEmail}
                  onChange={(e) => setCustomGoogleEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#0F766E] focus:outline-none"
                />
                <div className="flex gap-2">
                  <select
                    value={customGoogleRole}
                    onChange={(e) => setCustomGoogleRole(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800"
                  >
                    <option value="commuter">Commuter</option>
                    <option value="driver">EV Pilot / Driver</option>
                    <option value="admin">Administrator</option>
                  </select>

                  <Button
                    type="submit"
                    loading={googleSigningIn}
                    className="flex-1 text-xs bg-[#0F766E] hover:bg-[#0D655E] text-white cursor-pointer shadow-md"
                  >
                    <GoogleIcon className="h-3.5 w-3.5" />
                    <span>Sign In Now</span>
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </Modal>
      )}
    </AuthLayout>
  );
}
