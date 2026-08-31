import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Phone,
  Shield,
  Sparkles,
  Truck,
  User,
  UserPlus,
  UserRound,
} from 'lucide-react';
import AuthLayout from '@/layouts/AuthLayout';
import Modal from '@/components/Modal';
import Button from '@/components/Button';
import GoogleSignInButton from '@/components/GoogleSignInButton';
import { ROUTES } from '@/constants/routes';
import { ROLES } from '@/constants/roles';
import { useAuth } from '@/hooks/useAuth';
import { cn, getErrorMessage } from '@/utils/cn';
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

const ROLE_OPTIONS = [
  {
    value: ROLES.COMMUTER,
    label: 'Commuter',
    description: 'Plan trips & AI routes',
    icon: UserRound,
  },
  {
    value: ROLES.DRIVER,
    label: 'Driver',
    description: 'Accept & navigate jobs',
    icon: Truck,
  },
  {
    value: ROLES.ADMIN,
    label: 'Admin',
    description: 'Manage fleets & traffic',
    icon: Shield,
  },
];

function validateRegister(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Full name is required';
  else if (values.name.trim().length < 2) errors.name = 'Name must be at least 2 characters';

  if (!values.email.trim()) errors.email = 'Email address is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address';

  if (!values.password) errors.password = 'Password is required';
  else if (values.password.length < 6) errors.password = 'Password must be at least 6 characters';

  return errors;
}

export default function RegisterPage() {
  const { register, loginWithGoogle, loading, error } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: ROLES.COMMUTER,
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // Google OAuth Modal state
  const [googleModalOpen, setGoogleModalOpen] = useState(false);
  const [googleSigningIn, setGoogleSigningIn] = useState(false);
  const [googleSelectedRole, setGoogleSelectedRole] = useState(ROLES.COMMUTER);
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');
  const [customGoogleName, setCustomGoogleName] = useState('');

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function selectRole(role) {
    setValues((current) => ({ ...current, role }));
    setGoogleSelectedRole(role);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateRegister(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      const user = await register({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        role: values.role,
        phone: values.phone.trim() || undefined,
      });
      toast.success(`Account created! Welcome, ${user.name}`);
      navigate(getDashboardPath(user.role), { replace: true });
    } catch (err) {
      toast.error(getErrorMessage(err, 'Unable to create account'));
    }
  }

  async function handleGoogleAccountSelect(account) {
    setGoogleSigningIn(true);
    try {
      const payload = {
        ...account,
        role: account.role || googleSelectedRole,
      };
      const user = await loginWithGoogle(payload);
      setGoogleModalOpen(false);
      toast.success(`Welcome, ${user.name}! Your account is ready with Google.`);
      navigate(getDashboardPath(user.role), { replace: true });
    } catch (err) {
      toast.error(getErrorMessage(err, 'Google authentication failed'));
    } finally {
      setGoogleSigningIn(false);
    }
  }

  async function handleCustomGoogleSubmit(e) {
    e.preventDefault();
    const emailToUse = customGoogleEmail.trim() || `newuser_${Date.now().toString().slice(-4)}@gmail.com`;
    const nameToUse = customGoogleName.trim() || (customGoogleEmail ? customGoogleEmail.split('@')[0] : 'Charan Kumar');

    await handleGoogleAccountSelect({
      email: emailToUse.toLowerCase(),
      name: nameToUse,
      role: googleSelectedRole,
    });
  }

  return (
    <AuthLayout maxWidth="max-w-[480px]">
      {/* Card Header */}
      <div className="text-left mb-5">
        <span className="block text-[11px] font-bold tracking-widest text-[#0F766E] uppercase mb-1.5">
          START YOUR JOURNEY
        </span>
        <h2 className="font-display font-bold text-2xl sm:text-[26px] text-slate-950 tracking-tight leading-snug">
          Create your account
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 leading-relaxed">
          Join RouteWise AI to optimize your urban transit.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        {/* Role Selection */}
        <div className="space-y-1.5 text-left">
          <label className="block text-xs sm:text-[13px] font-semibold text-slate-900">
            Account Type
          </label>
          <div className="grid grid-cols-3 gap-2">
            {ROLE_OPTIONS.map((option) => {
              const Icon = option.icon;
              const isSelected = values.role === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => selectRole(option.value)}
                  className={cn(
                    'flex flex-col items-center justify-center p-2.5 rounded-[14px] border text-center transition-all duration-150 cursor-pointer',
                    isSelected
                      ? 'border-[#0F766E] bg-teal-50/50 text-[#0F766E] ring-2 ring-[#0F766E]/20 shadow-xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  )}
                >
                  <Icon className={cn('h-4 w-4 mb-1', isSelected ? 'text-[#0F766E]' : 'text-slate-400')} />
                  <span className="text-xs font-bold leading-tight">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full Name Field */}
        <div className="space-y-1.5 text-left">
          <label htmlFor="name" className="block text-xs sm:text-[13px] font-semibold text-slate-900">
            Full Name
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <User className="h-4 w-4" />
            </div>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Charan Kumar"
              value={values.name}
              onChange={updateField}
              className={`w-full rounded-[14px] border bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-all duration-150 focus:outline-none ${
                errors.name
                  ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                  : 'border-slate-200 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20'
              }`}
            />
          </div>
          {errors.name && (
            <p className="text-xs font-medium text-red-500 mt-1" role="alert">
              {errors.name}
            </p>
          )}
        </div>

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

        {/* Phone Number Field */}
        <div className="space-y-1.5 text-left">
          <label htmlFor="phone" className="block text-xs sm:text-[13px] font-semibold text-slate-900">
            Phone Number <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Phone className="h-4 w-4" />
            </div>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98480 22338"
              value={values.phone}
              onChange={updateField}
              className="w-full rounded-[14px] border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-all duration-150 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
            />
          </div>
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
              autoComplete="new-password"
              placeholder="At least 6 characters"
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

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-600">
            {error}
          </div>
        )}

        {/* Primary Create Account Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full h-11 sm:h-12 rounded-[14px] bg-[#0F766E] hover:bg-[#0D655E] text-white font-bold text-sm sm:text-base transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] shadow-md shadow-[#0F766E]/25 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2 group cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Creating account...</span>
            </>
          ) : (
            <span>Create Account</span>
          )}
        </button>

        {/* Horizontal Separator */}
        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <div className="relative flex justify-center text-[10px]">
            <span className="bg-white px-3 text-slate-400 uppercase tracking-widest font-semibold">
              OR SIGN UP INSTANTLY WITH
            </span>
          </div>
        </div>

        {/* Real Google OAuth Button */}
        <GoogleSignInButton
          text="Sign up with Google (Real Auth)"
          role={values.role}
          onFallbackClick={() => setGoogleModalOpen(true)}
        />
      </form>

      {/* Bottom Link */}
      <p className="mt-6 text-center text-xs sm:text-sm text-slate-500">
        Already registered?{' '}
        <Link
          to={ROUTES.LOGIN}
          className="font-bold text-[#0F766E] hover:underline transition-colors"
        >
          Sign in
        </Link>
      </p>

      {/* GOOGLE ACCOUNT SELECTOR MODAL (NEW USER SIGN-UP) */}
      {googleModalOpen && (
        <Modal
          open={googleModalOpen}
          onClose={() => setGoogleModalOpen(false)}
          title="Sign up with Google"
        >
          <div className="space-y-4 py-2 text-left font-sans">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <GoogleIcon className="h-5 w-5" />
              <div>
                <h4 className="text-xs font-black text-slate-900">Create account with Google</h4>
                <p className="text-[11px] text-slate-500">Instant registration with zero password setup</p>
              </div>
            </div>

            {/* Role selector for Google user */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Select Your Role:</label>
              <div className="grid grid-cols-3 gap-2">
                {ROLE_OPTIONS.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setGoogleSelectedRole(r.value)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      googleSelectedRole === r.value
                        ? 'bg-teal-50 border-[#0F766E] text-[#0F766E] shadow-xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick 1-Click Google Accounts for New Users */}
            <div className="space-y-2 pt-1">
              <p className="text-[11px] font-bold text-slate-400 uppercase">Click any profile below for 1-Click Sign-in:</p>

              <button
                type="button"
                disabled={googleSigningIn}
                onClick={() =>
                  handleGoogleAccountSelect({
                    email: 'kalpanapp369@gmail.com',
                    name: 'Kalpana',
                    role: googleSelectedRole,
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
                <span className="rounded-lg bg-teal-100 text-[#0F766E] text-[10px] font-bold px-2 py-0.5 capitalize">
                  {googleSelectedRole} ➔
                </span>
              </button>

              <button
                type="button"
                disabled={googleSigningIn}
                onClick={() =>
                  handleGoogleAccountSelect({
                    email: 'charan@gmail.com',
                    name: 'Charan Kumar',
                    role: googleSelectedRole,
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
                <span className="rounded-lg bg-teal-100 text-[#0F766E] text-[10px] font-bold px-2 py-0.5 capitalize">
                  {googleSelectedRole} ➔
                </span>
              </button>

              <button
                type="button"
                disabled={googleSigningIn}
                onClick={() =>
                  handleGoogleAccountSelect({
                    email: 'alex.rivera@routewise.ai',
                    name: 'Alex Rivera',
                    role: googleSelectedRole,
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
                <span className="rounded-lg bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 capitalize">
                  {googleSelectedRole} ➔
                </span>
              </button>
            </div>

            {/* Custom Google Account Section for Any New User */}
            <div className="pt-2 border-t border-slate-100">
              <p className="text-[11px] font-bold text-slate-400 uppercase mb-2">Or Register with Custom Details</p>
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
                  placeholder="newuser@gmail.com (or leave empty to auto-generate)"
                  value={customGoogleEmail}
                  onChange={(e) => setCustomGoogleEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#0F766E] focus:outline-none"
                />

                <Button
                  type="submit"
                  loading={googleSigningIn}
                  className="w-full text-xs bg-[#0F766E] hover:bg-[#0D655E] text-white shadow-md cursor-pointer"
                >
                  <GoogleIcon className="h-3.5 w-3.5" />
                  <span>Create Account & Sign In</span>
                </Button>
              </form>
            </div>
          </div>
        </Modal>
      )}
    </AuthLayout>
  );
}
