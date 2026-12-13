import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { FindMyKolLogo } from './BrandMark';

export type ModalMode = 'login' | 'signup' | 'contact' | null;

interface AuthModalProps {
  mode: ModalMode;
  onClose: () => void;
  onSwitchMode: (mode: Exclude<ModalMode, null>) => void;
}

export function AuthModal({ mode, onClose, onSwitchMode }: AuthModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setError(null);
    setSubmitted(false);
  }, [mode]);

  useEffect(() => {
    if (!mode) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, onClose]);

  if (!mode) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid work or personal email address.');
      return;
    }

    if (mode === 'signup' && fullName.trim().length < 2) {
      setError('Please enter your name or team name.');
      return;
    }

    if (mode !== 'contact' && password.trim().length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'contact' && message.trim().length < 10) {
      setError('Please enter a short message (at least 10 characters).');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#22393C]/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-[#CCCDB9] bg-[#F7F8F2] p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl text-[#46707E] transition-colors hover:bg-[#ECEEE4] hover:text-[#22393C] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <FindMyKolLogo />

        {submitted ? (
          <div className="mt-6 rounded-xl border border-[#AFBB98] bg-white p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#22393C]"
                aria-hidden="true"
              />
              <div>
                <h3
                  id="modal-title"
                  className="font-display text-base font-bold text-[#22393C]"
                >
                  {mode === 'contact'
                    ? 'Message Received'
                    : mode === 'signup'
                      ? 'Workspace Request Ready'
                      : 'Sign-In Verified'}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#46707E]">
                  {mode === 'contact'
                    ? `Thank you for reaching out. Our team will respond to ${email.trim()} shortly.`
                    : `This static landing page preview validated your ${
                        mode === 'signup' ? 'registration' : 'sign-in'
                      } details for ${email.trim()}. Connect this form to your FindMyKOL app authentication route when ready.`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#22393C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2E4B4F] cursor-pointer"
            >
              Return to Landing Page
            </button>
          </div>
        ) : (
          <>
            <h2
              id="modal-title"
              className="mt-5 font-display text-xl font-bold tracking-tight text-[#22393C]"
            >
              {mode === 'login' && 'Welcome back to FindMyKOL'}
              {mode === 'signup' && 'Start finding the right KOL'}
              {mode === 'contact' && 'Contact the FindMyKOL team'}
            </h2>
            <p className="mt-1.5 text-sm text-[#46707E]">
              {mode === 'login' &&
                'Sign in to open your shortlisted creators and campaign boards.'}
              {mode === 'signup' &&
                'Create an account to access full creator profiles and rate cards.'}
              {mode === 'contact' &&
                'Questions about team plans, creator verification, or partnerships?'}
            </p>

            {mode !== 'contact' && (
              <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-[#CCCDB9] bg-white p-1">
                <button
                  type="button"
                  onClick={() => onSwitchMode('login')}
                  className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    mode === 'login'
                      ? 'bg-[#22393C] text-white'
                      : 'text-[#46707E] hover:text-[#22393C]'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchMode('signup')}
                  className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    mode === 'signup'
                      ? 'bg-[#22393C] text-white'
                      : 'text-[#46707E] hover:text-[#22393C]'
                  }`}
                >
                  Get Started
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              {mode === 'signup' && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-xs font-medium text-[#22393C]"
                  >
                    Name or Brand Team
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Maya — Brand Strategy"
                    className="mt-1.5 w-full rounded-xl border border-[#CCCDB9] bg-white px-3.5 py-2.5 text-sm text-[#22393C] placeholder:text-[#6B8B81]/70 focus:border-[#22393C] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-medium text-[#22393C]"
                >
                  Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full rounded-xl border border-[#CCCDB9] bg-white px-3.5 py-2.5 text-sm text-[#22393C] placeholder:text-[#6B8B81]/70 focus:border-[#22393C] focus:outline-none"
                />
              </div>

              {mode !== 'contact' ? (
                <div>
                  <label
                    htmlFor="auth-password"
                    className="block text-xs font-medium text-[#22393C]"
                  >
                    Password
                  </label>
                  <input
                    id="auth-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="mt-1.5 w-full rounded-xl border border-[#CCCDB9] bg-white px-3.5 py-2.5 text-sm text-[#22393C] placeholder:text-[#6B8B81]/70 focus:border-[#22393C] focus:outline-none"
                  />
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#22393C]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your upcoming creator campaign..."
                    className="mt-1.5 w-full rounded-xl border border-[#CCCDB9] bg-white px-3.5 py-2.5 text-sm text-[#22393C] placeholder:text-[#6B8B81]/70 focus:border-[#22393C] focus:outline-none"
                  />
                </div>
              )}

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#22393C] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2E4B4F] cursor-pointer"
              >
                {mode === 'login' && 'Login to FindMyKOL'}
                {mode === 'signup' && 'Create Account'}
                {mode === 'contact' && 'Send Message'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
