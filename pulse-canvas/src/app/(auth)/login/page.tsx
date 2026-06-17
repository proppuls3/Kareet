'use client';

import React, { useState, useRef } from 'react';
import { Mail, ShieldCheck, KeyRound, Smartphone } from 'lucide-react';
import AnimatedLogo from '@/components/AnimatedLogo';
import { createClient } from '@/utils/supabase/client';

type AuthMode = 'email' | 'otp_verify' | 'totp_setup' | 'totp_verify';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [totpCode, setTotpCode] = useState('');
  const [totpQR, setTotpQR] = useState('');
  const [totpSecret, setTotpSecret] = useState('');
  const [mode, setMode] = useState<AuthMode>('email');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const supabase = createClient();

  // -----------------------------------------------------------------------
  // Step 1: Send 6-digit OTP to email
  // -----------------------------------------------------------------------
  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error: otpError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        // This tells Supabase to NOT send a magic link.
        // Instead it sends a 6-digit code the user types in.
        shouldCreateUser: true,
      },
    });

    if (otpError) {
      setError(otpError.message);
      setLoading(false);
      return;
    }

    setMode('otp_verify');
    setLoading(false);
  };

  // -----------------------------------------------------------------------
  // Step 2: Verify the 6-digit OTP code
  // -----------------------------------------------------------------------
  const handleVerifyOTP = async () => {
    setLoading(true);
    setError('');
    const code = otpDigits.join('');

    if (code.length !== 6) {
      setError('Please enter all 6 digits.');
      setLoading(false);
      return;
    }

    const { data, error: verifyError } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: 'email',
    });

    if (verifyError) {
      setError(verifyError.message);
      setLoading(false);
      return;
    }

    // Check if user has TOTP enrolled
    const { data: factors } = await supabase.auth.mfa.listFactors();
    const totpFactor = factors?.totp?.[0];

    if (totpFactor && totpFactor.status === 'verified') {
      // User has authenticator set up, require TOTP verification
      setMode('totp_verify');
      setLoading(false);
      return;
    }

    // No TOTP, session is fully established. Redirect.
    window.location.href = '/dashboard';
  };

  // -----------------------------------------------------------------------
  // TOTP: Enroll authenticator app
  // -----------------------------------------------------------------------
  const handleEnrollTOTP = async () => {
    setLoading(true);
    setError('');

    const { data, error: enrollError } = await supabase.auth.mfa.enroll({
      factorType: 'totp',
      friendlyName: 'Authenticator App',
    });

    if (enrollError) {
      setError(enrollError.message);
      setLoading(false);
      return;
    }

    setTotpQR(data.totp.qr_code);
    setTotpSecret(data.totp.secret);
    setMode('totp_setup');
    setLoading(false);
  };

  // -----------------------------------------------------------------------
  // TOTP: Verify authenticator code
  // -----------------------------------------------------------------------
  const handleVerifyTOTP = async () => {
    setLoading(true);
    setError('');

    const { data: factors } = await supabase.auth.mfa.listFactors();
    const totpFactor = factors?.totp?.[0];

    if (!totpFactor) {
      setError('No authenticator factor found.');
      setLoading(false);
      return;
    }

    const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({
      factorId: totpFactor.id,
    });

    if (challengeError) {
      setError(challengeError.message);
      setLoading(false);
      return;
    }

    const { error: verifyError } = await supabase.auth.mfa.verify({
      factorId: totpFactor.id,
      challengeId: challenge.id,
      code: totpCode,
    });

    if (verifyError) {
      setError(verifyError.message);
      setLoading(false);
      return;
    }

    window.location.href = '/dashboard';
  };

  // -----------------------------------------------------------------------
  // OTP Input Handler (auto-advance between digits)
  // -----------------------------------------------------------------------
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // digits only
    const newDigits = [...otpDigits];
    newDigits[index] = value.slice(-1); // single digit
    setOtpDigits(newDigits);

    // Auto-advance to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all 6 digits filled
    if (index === 5 && value) {
      const code = newDigits.join('');
      if (code.length === 6) {
        handleVerifyOTP();
      }
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newDigits = [...otpDigits];
    for (let i = 0; i < pasted.length; i++) {
      newDigits[i] = pasted[i];
    }
    setOtpDigits(newDigits);
    if (pasted.length === 6) {
      handleVerifyOTP();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="max-w-md w-full bg-zinc-50 p-8 sm:p-10 rounded-2xl border border-zinc-200/60 shadow-sm">
        {/* Logo */}
        <div className="mb-8 w-20 h-20 mx-auto">
          <AnimatedLogo />
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm text-center">
            {error}
          </div>
        )}

        {/* ============================================================= */}
        {/* MODE: Email Entry                                              */}
        {/* ============================================================= */}
        {mode === 'email' && (
          <>
            <h1 className="text-3xl font-semibold text-center text-zinc-800 tracking-tight">
              Welcome back.
            </h1>
            <p className="mt-3 text-center text-zinc-500 text-[15px] leading-relaxed">
              Enter your email and we&apos;ll send you a 6-digit login code.
              <br />
              No password needed.
            </p>

            <div className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-zinc-200/60 bg-white px-4 py-2.5">
              <ShieldCheck className="h-4 w-4 text-indigo-600 shrink-0" />
              <span className="text-xs font-medium text-zinc-600">
                GDPR &amp; PDPL Compliant
              </span>
            </div>

            <form onSubmit={handleSendOTP} className="mt-8 flex flex-col gap-4">
              <label htmlFor="email" className="sr-only">Your email address</label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-zinc-200/60 bg-white px-4 py-3 text-zinc-800 placeholder:text-zinc-400 outline-none transition-all focus:ring-2 focus:ring-indigo-600/30 focus:border-indigo-600"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending code...' : 'Send me a login code'}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-zinc-400 leading-relaxed">
              Your email is never shared. We delete all data after 30 days.
            </p>
          </>
        )}

        {/* ============================================================= */}
        {/* MODE: 6-Digit OTP Verification                                */}
        {/* ============================================================= */}
        {mode === 'otp_verify' && (
          <>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100">
              <Mail className="h-6 w-6 text-indigo-600" />
            </div>
            <h1 className="text-2xl font-semibold text-center text-zinc-800 tracking-tight">
              Check your inbox
            </h1>
            <p className="mt-3 text-center text-zinc-500 text-sm leading-relaxed">
              We sent a 6-digit code to{' '}
              <span className="font-medium text-zinc-700">{email}</span>.
              <br />
              Type the code below to continue.
            </p>

            {/* 6-Digit OTP Input Grid */}
            <div className="mt-8 flex justify-center gap-3" onPaste={handleOtpPaste}>
              {otpDigits.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                  className="w-12 h-14 text-center text-2xl font-bold rounded-xl border border-zinc-300 bg-white focus:ring-2 focus:ring-indigo-600/30 focus:border-indigo-600 outline-none transition-all"
                  autoFocus={i === 0}
                />
              ))}
            </div>

            <button
              onClick={handleVerifyOTP}
              disabled={loading || otpDigits.join('').length < 6}
              className="mt-6 w-full rounded-xl bg-indigo-600 px-4 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Verifying...' : 'Verify Code'}
            </button>

            <div className="mt-4 flex flex-col items-center gap-2">
              <button
                onClick={() => { setOtpDigits(['', '', '', '', '', '']); setMode('email'); setError(''); }}
                className="text-sm text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                Use a different email
              </button>
            </div>
          </>
        )}

        {/* ============================================================= */}
        {/* MODE: TOTP Setup (Authenticator Enrollment)                    */}
        {/* ============================================================= */}
        {mode === 'totp_setup' && (
          <>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
              <Smartphone className="h-6 w-6 text-emerald-600" />
            </div>
            <h1 className="text-2xl font-semibold text-center text-zinc-800 tracking-tight">
              Set up your authenticator
            </h1>
            <p className="mt-3 text-center text-zinc-500 text-sm leading-relaxed">
              Scan this QR code with Google Authenticator, Authy, or 1Password.
            </p>

            {totpQR && (
              <div className="mt-6 flex justify-center">
                <img src={totpQR} alt="TOTP QR Code" className="w-48 h-48 rounded-lg border border-zinc-200" />
              </div>
            )}

            {totpSecret && (
              <div className="mt-4 p-3 bg-zinc-100 rounded-lg border border-zinc-200">
                <p className="text-xs text-zinc-500 text-center mb-1">Manual entry key:</p>
                <p className="text-sm font-mono text-center text-zinc-800 select-all break-all">{totpSecret}</p>
              </div>
            )}

            <div className="mt-6">
              <label className="text-sm font-medium text-zinc-700 block mb-2">Enter the 6-digit code from your app:</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ''))}
                placeholder="000000"
                className="w-full rounded-xl border border-zinc-200/60 bg-white px-4 py-3 text-zinc-800 text-center text-xl font-mono tracking-widest placeholder:text-zinc-300 outline-none transition-all focus:ring-2 focus:ring-indigo-600/30 focus:border-indigo-600"
              />
            </div>

            <button
              onClick={handleVerifyTOTP}
              disabled={loading || totpCode.length < 6}
              className="mt-4 w-full rounded-xl bg-emerald-600 px-4 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Verifying...' : 'Confirm and Activate'}
            </button>
          </>
        )}

        {/* ============================================================= */}
        {/* MODE: TOTP Verification (Returning users with authenticator)   */}
        {/* ============================================================= */}
        {mode === 'totp_verify' && (
          <>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
              <KeyRound className="h-6 w-6 text-amber-600" />
            </div>
            <h1 className="text-2xl font-semibold text-center text-zinc-800 tracking-tight">
              Two-factor authentication
            </h1>
            <p className="mt-3 text-center text-zinc-500 text-sm leading-relaxed">
              Open your authenticator app and enter the 6-digit code.
            </p>

            <div className="mt-6">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ''))}
                placeholder="000000"
                autoFocus
                className="w-full rounded-xl border border-zinc-200/60 bg-white px-4 py-3 text-zinc-800 text-center text-xl font-mono tracking-widest placeholder:text-zinc-300 outline-none transition-all focus:ring-2 focus:ring-indigo-600/30 focus:border-indigo-600"
              />
            </div>

            <button
              onClick={handleVerifyTOTP}
              disabled={loading || totpCode.length < 6}
              className="mt-4 w-full rounded-xl bg-indigo-600 px-4 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Verifying...' : 'Verify and Continue'}
            </button>
          </>
        )}

        {/* ============================================================= */}
        {/* Authenticator Setup Link (shown after first OTP login)         */}
        {/* ============================================================= */}
        {mode === 'otp_verify' && (
          <div className="mt-6 pt-4 border-t border-zinc-200">
            <button
              onClick={handleEnrollTOTP}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 text-sm text-zinc-500 hover:text-indigo-600 transition-colors"
            >
              <Smartphone className="h-4 w-4" />
              Set up authenticator app for extra security
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
