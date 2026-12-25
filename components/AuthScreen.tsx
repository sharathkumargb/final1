import { useState, type FormEvent } from 'react';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import { ShieldCheck, ArrowRight, Eye, EyeOff, Languages } from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import type { Language } from '../types';
import { TRANSLATIONS } from '../lib/i18n';

interface AuthScreenProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export function AuthScreen({ language, onLanguageChange }: AuthScreenProps) {
  const t = TRANSLATIONS[language];
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [imageFailed, setImageFailed] = useState(false);

  const mapAuthError = (err: unknown): string => {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code)
        : '';
    switch (code) {
      case 'auth/operation-not-allowed':
        return t.auth.providerDisabledNote;
      case 'auth/weak-password':
        return t.auth.weakPassword;
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return t.auth.invalidCredential;
      case 'auth/email-already-in-use':
        return t.auth.emailInUse;
      case 'auth/invalid-email':
        return t.auth.invalidEmail;
      case 'auth/popup-closed-by-user':
      case 'auth/cancelled-popup-request':
        return t.auth.popupClosed;
      default:
        return t.auth.genericError;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setBusy(true);
    try {
      if (mode === 'register') {
        const trimmedName = fullName.trim();
        if (!trimmedName) {
          setErrorMsg(t.auth.fullNamePlaceholder);
          setBusy(false);
          return;
        }
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(credential.user, { displayName: trimmedName });
        try {
          await sendEmailVerification(credential.user);
        } catch {
          // Non-blocking: banner allows resending
        }
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    setBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7fa] flex flex-col lg:flex-row">
      {/* Left Visual Brand Column */}
      <div className="relative lg:w-[52%] xl:w-[54%] min-h-[280px] lg:min-h-screen flex flex-col justify-between overflow-hidden bg-[#0b3a60]">
        {!imageFailed ? (
          <img
            src="/src/assets/images/auth_hero_healthcare_1798166816374.jpg"
            alt="Calm modern healthcare medicine tray with frosted teal bottle and eucalyptus"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b5cab] via-[#0b4f78] to-[#0d9488]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#08243d]/92 via-[#093252]/65 to-[#0b3a60]/35"
        />

        <div className="relative z-10 flex items-center justify-between p-6 sm:p-10">
          <div className="flex items-center gap-2.5 text-white">
            <ShieldCheck className="h-7 w-7 text-teal-300" />
            <span className="font-display text-xl font-bold tracking-tight whitespace-nowrap">
              {t.brandName}
            </span>
          </div>
          <div className="inline-flex items-center gap-1 rounded-lg bg-white/15 backdrop-blur-sm p-1 border border-white/20">
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                language === 'en'
                  ? 'bg-white text-[#08243d]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('kn')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                language === 'kn'
                  ? 'bg-white text-[#08243d]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>
        </div>

        <div className="relative z-10 p-6 sm:p-10 lg:p-12 max-w-xl">
          <p className="text-sm font-medium text-teal-200 tracking-wide">{t.brandTagline}</p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.15] text-white">
            {t.auth.heroTitle}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-sky-50/90">
            {t.auth.heroSubtitle}
          </p>
          <ul className="mt-8 space-y-2.5 text-sm text-white/90">
            {t.auth.heroPoints.map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-300 shrink-0" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right Authentication Form Column */}
      <div className="flex-1 flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-16 bg-white lg:bg-[#f4f7fa]">
        <div className="mx-auto w-full max-w-[420px] rounded-xl lg:border lg:border-[#e0e8f0] lg:bg-white lg:p-9">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-[#0f2238]">
              {mode === 'login' ? t.auth.signInTitle : t.auth.registerTitle}
            </h2>
            <button
              type="button"
              onClick={() => onLanguageChange(language === 'en' ? 'kn' : 'en')}
              className="lg:hidden inline-flex items-center gap-1.5 text-xs font-medium text-[#0b5cab] cursor-pointer"
            >
              <Languages className="h-4 w-4" />
              {language === 'en' ? 'ಕನ್ನಡ' : 'English'}
            </button>
          </div>
          <p className="mt-2 text-sm text-[#4a6078]">
            {mode === 'login' ? t.auth.signInSubtitle : t.auth.registerSubtitle}
          </p>

          {/* Primary Google Sign-In */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={busy}
            className="mt-7 w-full inline-flex items-center justify-center gap-3 rounded-lg border border-[#d6e2ed] bg-white px-4 py-2.5 text-sm font-medium text-[#0f2238] hover:bg-[#f4f7fa] transition-colors cursor-pointer disabled:opacity-60"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>{t.auth.googleBtn}</span>
          </button>

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-[#e0e8f0]" aria-hidden="true" />
            <span className="text-xs text-[#647b93] whitespace-nowrap">{t.auth.orDivider}</span>
            <span className="h-px flex-1 bg-[#e0e8f0]" aria-hidden="true" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label htmlFor="auth-name" className="block text-sm font-medium text-[#1f364d] mb-1.5">
                  {t.auth.fullName}
                </label>
                <input
                  id="auth-name"
                  type="text"
                  required
                  maxLength={100}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t.auth.fullNamePlaceholder}
                  className="w-full rounded-lg border border-[#d6e2ed] bg-white px-3.5 py-2.5 text-sm text-[#0f2238] placeholder:text-[#8ea3b8] focus:border-[#0b5cab] focus:outline-none focus:ring-2 focus:ring-[#0b5cab]/15"
                />
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-sm font-medium text-[#1f364d] mb-1.5">
                {t.auth.email}
              </label>
              <input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.auth.emailPlaceholder}
                className="w-full rounded-lg border border-[#d6e2ed] bg-white px-3.5 py-2.5 text-sm text-[#0f2238] placeholder:text-[#8ea3b8] focus:border-[#0b5cab] focus:outline-none focus:ring-2 focus:ring-[#0b5cab]/15"
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-sm font-medium text-[#1f364d] mb-1.5">
                {t.auth.password}
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.auth.passwordPlaceholder}
                  className="w-full rounded-lg border border-[#d6e2ed] bg-white px-3.5 py-2.5 pr-10 text-sm text-[#0f2238] placeholder:text-[#8ea3b8] focus:border-[#0b5cab] focus:outline-none focus:ring-2 focus:ring-[#0b5cab]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#647b93] hover:text-[#0f2238] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs leading-relaxed text-red-800"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0b5cab] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#084480] transition-colors cursor-pointer disabled:opacity-60"
            >
              <span>
                {busy
                  ? mode === 'login'
                    ? t.auth.signingIn
                    : t.auth.creatingAccount
                  : mode === 'login'
                    ? t.auth.signInBtn
                    : t.auth.registerBtn}
              </span>
              {!busy && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#4a6078]">
            {mode === 'login' ? t.auth.switchToRegister : t.auth.switchToSignIn}{' '}
            <button
              type="button"
              onClick={() => {
                setErrorMsg('');
                setMode(mode === 'login' ? 'register' : 'login');
              }}
              className="font-semibold text-[#0b5cab] hover:text-[#084480] hover:underline cursor-pointer"
            >
              {mode === 'login' ? t.auth.switchToRegisterAction : t.auth.switchToSignInAction}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
