import { useState, FormEvent, useEffect } from 'react';
import { DESIGN_IMAGES } from '../data/initialData';
import { ResilientImage } from './ResilientImage';

const LAST_EMAIL_KEY = 'routinesync_last_email';

interface SignInPageProps {
  onSignIn: (email: string, password: string) => Promise<void>;
  onSignUp: (name: string, email: string, password: string) => Promise<void>;
  onDemoSignIn: (email: string) => Promise<void>;
  members: Array<{ id: string; name: string; email?: string; avatarUrl?: string; relation: string }>;
}

function authErrorMessage(err: unknown, fallback: string): string {
  const raw = err instanceof Error ? err.message : '';
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.detail) return String(parsed.detail);
  } catch {
    // Not a JSON API error — fall through to the fallback/generic message.
  }
  if (raw.includes('Failed to fetch') || raw.includes('NetworkError')) {
    return 'Could not reach the server. If it is waking up, try again in a moment.';
  }
  if (raw.includes('502') || raw.includes('503') || raw.includes('Bad Gateway') || raw.includes('<html')) {
    return 'The server is waking up (free tier). Wait a few seconds and try again.';
  }
  return fallback;
}

export function SignInPage({ onSignIn, onSignUp, onDemoSignIn, members }: SignInPageProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const isSignUp = mode === 'signup';
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [email, setEmail] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(LAST_EMAIL_KEY) || 'alex@routinesync.app';
    }
    return 'alex@routinesync.app';
  });
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  useEffect(() => {
    if (rememberMe && email) {
      localStorage.setItem(LAST_EMAIL_KEY, email);
    }
  }, [email, rememberMe]);

  const switchMode = (next: 'signin' | 'signup') => {
    setMode(next);
    setError('');
    setPassword('');
    setConfirmPassword('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Enter a valid email address');
      return;
    }
    if (!password.trim()) {
      setError('Enter your password');
      return;
    }
    if (isSignUp) {
      if (!name.trim()) {
        setError('Enter your full name');
        return;
      }
      if (password.length < 6) {
        setError('Use a password with at least 6 characters');
        return;
      }
      if (confirmPassword !== password) {
        setError('Passwords do not match');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (isSignUp) {
        await onSignUp(name.trim(), trimmedEmail, password);
      } else {
        await onSignIn(trimmedEmail, password);
      }
    } catch (err) {
      setError(
        authErrorMessage(
          err,
          isSignUp ? 'Could not create your account. Please try again.' : 'Invalid email or password.'
        )
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoSignIn = async (memberEmail: string) => {
    setEmail(memberEmail);
    setPassword('demo');
    setError('');
    try {
      await onDemoSignIn(memberEmail);
    } catch (err) {
      setError(authErrorMessage(err, 'Could not sign in to the demo account. Please try again.'));
    }
  };

  const handleForgotPassword = () => {
    setError('Password reset is not available yet. Demo accounts use the password "demo".');
  };

  return (
    <div className="min-h-screen bg-background px-4 py-6 flex flex-col justify-center">
      <div className="max-w-[390px] mx-auto w-full">
        {/* Brand & Editorial Hero */}
        <header className="flex flex-col gap-5 mb-8">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-primary text-on-primary">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  sync_saved_locally
                </span>
              </span>
              <span className="font-title text-[16px] leading-[22px] font-semibold tracking-[-0.1px] text-ink">
                RoutineSync
              </span>
            </div>
            <span className="font-label text-[12px] leading-4 font-semibold px-3 py-1 rounded-full bg-surface border border-line text-ink-2">
              Family &amp; Self
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <ResilientImage
              src={DESIGN_IMAGES.authHero}
              alt="Sunlit home desk with daily planner and coffee mug"
              variant="banner"
              fallbackText="RoutineSync · Sunlit Daily Planner"
              className="w-full h-36 object-cover"
            />
          </div>

          <div className="flex flex-col gap-1">
            <h1 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.4px] text-ink text-balance">
              {isSignUp ? 'Create your account' : 'Welcome to RoutineSync'}
            </h1>
            <p className="font-body text-[14px] leading-5 text-ink-2 text-pretty">
              {isSignUp
                ? 'Enroll in RoutineSync to manage shared household routines'
                : 'Sign in to manage shared household routines'}
            </p>
          </div>
        </header>

        {/* Auth Form Card */}
        <section aria-label={isSignUp ? 'Create account' : 'Sign in'}>
          <article className="bg-surface text-on-surface border border-line rounded-2xl p-4 shadow-sm flex flex-col gap-4">
            <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
              {/* Full Name Input (create account only) */}
              {isSignUp && (
                <label className="w-full flex flex-col gap-1">
                  <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                    Full name
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[20px] text-ink-2 absolute left-3 pointer-events-none"
                    >
                      person
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setError('');
                      }}
                      placeholder="Your name"
                      autoComplete="name"
                      required
                      className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-lg bg-surface-2 text-ink placeholder:text-ink-2 border border-line text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
                    />
                  </div>
                </label>
              )}

              {/* Email Input */}
              <label className="w-full flex flex-col gap-1">
                <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                  Email address
                </span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[20px] text-ink-2 absolute left-3 pointer-events-none"
                  >
                    mail
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    placeholder="you@example.com"
                    inputMode="email"
                    autoComplete="email"
                    required
                    className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-lg bg-surface-2 text-ink placeholder:text-ink-2 border border-line text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
                  />
                </div>
              </label>

              {/* Password Input */}
              <label className="w-full flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                    Password
                  </span>
                  {!isSignUp && (
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="font-label text-[12px] leading-4 font-medium text-ink-2 hover:text-primary underline-offset-2 hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[20px] text-ink-2 absolute left-3 pointer-events-none"
                  >
                    lock
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError('');
                    }}
                    placeholder={isSignUp ? 'At least 6 characters' : undefined}
                    autoComplete={isSignUp ? 'new-password' : 'current-password'}
                    required
                    className="w-full min-h-[44px] pl-10 pr-11 py-2 rounded-lg bg-surface-2 text-ink placeholder:text-ink-2 border border-line text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                    className="absolute right-1.5 inline-flex items-center justify-center w-9 h-9 rounded-full text-ink-2 hover:text-ink cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </label>

              {/* Confirm Password Input (create account only) */}
              {isSignUp && (
                <label className="w-full flex flex-col gap-1">
                  <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                    Confirm password
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[20px] text-ink-2 absolute left-3 pointer-events-none"
                    >
                      lock
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setError('');
                      }}
                      placeholder="Repeat your password"
                      autoComplete="new-password"
                      required
                      className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-lg bg-surface-2 text-ink placeholder:text-ink-2 border border-line text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
                    />
                  </div>
                </label>
              )}

              {/* Remember Me */}
              {!isSignUp && (
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded-sm border-line text-primary focus:ring-primary cursor-pointer accent-primary"
                />
                <span className="font-label text-[12px] leading-4 font-medium text-ink">
                  Remember me
                </span>
              </label>
              )}

              {error && (
                <p className="font-label text-[12px] text-danger bg-danger/10 border border-danger/20 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              {/* Primary Sign In */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-primary text-on-primary transition-all duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                <span className="font-label text-[14px] leading-5 font-semibold">
                  {submitting
                    ? isSignUp
                      ? 'Creating account…'
                      : 'Signing in…'
                    : isSignUp
                      ? 'Create Account'
                      : 'Sign In'}
                </span>
              </button>

              <p className="text-center font-label text-[12px] leading-4 text-ink-2">
                {isSignUp ? (
                  <>
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('signin')}
                      className="font-semibold text-primary hover:underline underline-offset-2 cursor-pointer"
                    >
                      Sign in
                    </button>
                  </>
                ) : (
                  <>
                    New to RoutineSync?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('signup')}
                      className="font-semibold text-primary hover:underline underline-offset-2 cursor-pointer"
                    >
                      Create account
                    </button>
                  </>
                )}
              </p>
            </form>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-line" />
              <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
                or continue with
              </span>
              <div className="h-px flex-1 bg-line" />
            </div>

            <button
              type="button"
              onClick={() => handleDemoSignIn('alex@routinesync.app')}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-surface-2 text-ink border border-line transition-colors duration-150 hover:bg-primary-soft cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                passkey
              </span>
              <span className="font-label text-[14px] leading-5 font-semibold">
                Continue with Passkey
              </span>
            </button>

            {/* Quick Demo Account Switcher */}
            {!isSignUp && (
            <div className="pt-2 border-t border-line">
              <p className="font-label text-[12px] leading-4 font-medium text-ink-2 text-center mb-3">
                Quick demo accounts (click to sign in)
              </p>
              <div className="grid grid-cols-3 gap-2">
                {members.map((member) => (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => handleDemoSignIn(member.email || `${member.name.toLowerCase()}@routinesync.app`)}
                    className="p-2 rounded-xl border bg-surface-2 border-line text-ink hover:bg-primary-soft/50 transition-colors cursor-pointer flex flex-col items-center gap-1"
                  >
                    <ResilientImage
                      src={member.avatarUrl}
                      alt={member.name}
                      fallbackText={member.name}
                      className="w-8 h-8 rounded-full object-cover border border-surface text-[11px]"
                    />
                    <span className="font-label text-[11px] font-medium truncate">
                      {member.name}
                    </span>
                    <span className="font-label text-[10px] text-ink-2">
                      {member.relation}
                    </span>
                  </button>
                ))}
              </div>
              <p className="font-label text-[10px] leading-4 text-ink-2 text-center mt-2">
                Demo accounts use the password &ldquo;demo&rdquo;
              </p>
            </div>
            )}
          </article>
        </section>
      </div>
    </div>
  );
}