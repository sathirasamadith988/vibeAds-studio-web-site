"use client";

import { useState, useEffect } from "react";
import { X, Mail, Lock, User, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "@/lib/firebase";

export default function AuthModal({ initialMode = "signin", onClose, onSuccess }) {
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [status, setStatus] = useState({
    loading: false,
    type: null,
    message: "",
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.type) {
      setStatus({ loading: false, type: null, message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = form.email.trim();
    const password = form.password;
    const name = form.name.trim();

    if (mode === "signup" && name.length < 2) {
      setStatus({
        loading: false,
        type: "error",
        message: "Please enter your full name (at least 2 characters).",
      });
      return;
    }
    if (!email.includes("@") || email.length < 5) {
      setStatus({
        loading: false,
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }
    if (password.length < 6) {
      setStatus({
        loading: false,
        type: "error",
        message: "Password must be at least 6 characters.",
      });
      return;
    }

    setStatus({ loading: true, type: null, message: "" });

    try {
      if (isFirebaseConfigured() && auth) {
        if (mode === "signup") {
          const cred = await createUserWithEmailAndPassword(auth, email, password);
          await updateProfile(cred.user, { displayName: name });
          onSuccess({ name, email: cred.user.email });
        } else {
          const cred = await signInWithEmailAndPassword(auth, email, password);
          onSuccess({
            name: cred.user.displayName || email.split("@")[0],
            email: cred.user.email,
          });
        }
        onClose();
        return;
      }

      // Clean preview-mode fallback when Firebase keys are not configured yet
      const displayName = mode === "signup" ? name : email.split("@")[0];
      setStatus({
        loading: false,
        type: "success",
        message:
          mode === "signup"
            ? `Welcome to VibeAds Studio, ${displayName}! (Preview mode)`
            : `Signed in as ${displayName} (Preview mode).`,
      });
      onSuccess({ name: displayName, email });
      setTimeout(() => {
        onClose();
      }, 700);
    } catch (error) {
      setStatus({
        loading: false,
        type: "error",
        message: error.message || "Authentication failed. Please try again.",
      });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close authentication modal"
          className="absolute right-5 top-5 rounded-full border border-slate-200 p-2 text-slate-500 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Mode Switcher */}
        <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setStatus({ loading: false, type: null, message: "" });
            }}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
              mode === "signin"
                ? "bg-red-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setStatus({ loading: false, type: null, message: "" });
            }}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
              mode === "signup"
                ? "bg-red-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Sign Up
          </button>
        </div>

        <h2
          id="auth-modal-title"
          className="mt-5 font-[family-name:var(--font-jakarta)] text-2xl font-extrabold text-slate-950"
        >
          {mode === "signin" ? "Welcome Back" : "Create Client Account"}
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          {mode === "signin"
            ? "Sign in to access your VibeAds Studio briefs and campaigns."
            : "Join VibeAds Studio to track projects, flyers, and ad campaigns."}
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {mode === "signup" && (
            <div>
              <label
                htmlFor="auth-name"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Full Name
              </label>
              <div className="relative mt-1.5">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="auth-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Kasun Perera"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-red-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-red-600"
                />
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700"
            >
              Email Address
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="auth-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@brand.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-red-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-red-600"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700"
            >
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="auth-password"
                name="password"
                type="password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-red-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-red-600"
              />
            </div>
          </div>

          {status.type && (
            <div
              role="status"
              className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs font-medium ${
                status.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {status.type === "success" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
              )}
              <span>{status.message}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status.loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(220,38,38,0.28)] transition-all hover:scale-[1.01] hover:shadow-[0_12px_28px_rgba(220,38,38,0.4)] disabled:opacity-60 cursor-pointer"
          >
            {status.loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <span>{mode === "signin" ? "Sign In" : "Create Account"}</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
