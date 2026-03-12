import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      await login(form);
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.detail || error.response?.data?.message || "Login failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell flex min-h-screen items-center justify-center px-4 py-10">
      <div className="glass-panel grid w-full max-w-5xl overflow-hidden rounded-[2rem] lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hidden bg-slate-950 p-10 text-white lg:block">
          <p className="text-xs uppercase tracking-[0.3em] text-brand-400">ArogyaMitra</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight">Train smarter with an AI fitness copilot.</h1>
          <p className="mt-4 text-slate-300">
            Workouts, meals, recovery, and progress tracking in a single adaptive dashboard.
          </p>
        </div>

        <div className="p-6 sm:p-10">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-brand-500">Welcome back</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">Login</h2>
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-900/80"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-900/80"
              required
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-2xl bg-brand-500 px-4 py-3 font-semibold text-white transition hover:bg-brand-600 disabled:opacity-70"
            >
              {submitting ? "Signing in..." : "Sign in"}
            </button>
          </form>
          <p className="mt-5 text-sm text-slate-600 dark:text-slate-300">
            Demo mode works in development if the backend is unavailable.
          </p>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            Need an account?{" "}
            <Link to="/register" className="font-semibold text-brand-600 dark:text-brand-300">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
